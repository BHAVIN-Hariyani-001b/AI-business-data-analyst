from pathlib import Path
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query, UploadFile, status
from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.core.config import settings
from app.core.security import current_user
from app.models.upload_file import UploadFile as fileupload
from app.models.user import User
from app.services.supabase import storage_service
from app.services.upload.file_service import (
    create_file_record,
    file_remove,
    read_file_content,
    read_upload,
    save_file,
)

router = APIRouter()


@router.post("/upload_file", status_code=status.HTTP_201_CREATED)
async def upload_file(
    db: Annotated[Session, Depends(get_db)],
    file: UploadFile,
    current_user: Annotated[User, Depends(current_user)],
):
    df, content, ext = await read_upload(file=file)

    stored_name = save_file(content=content, ext=ext, user_id=current_user.id)

    try:
        record = create_file_record(
            db,
            user_id=current_user.id,
            original_name=file.filename or "unnamed",
            stored_name=stored_name,
            ext=ext,
            size_bytes=len(content),
            df=df,
        )
    except Exception:
        (Path(settings.UPLOAD_DIR) / stored_name).unlink(missing_ok=True)
        raise

    return {
        "message": "File uploaded successfully.",
        "file_id": record.id,
        "file_name": record.original_name,
        "rows": record.row_count,
        "columns": list(df.columns),
        "preview": df.head(5).fillna("").to_dict(orient="records"),
    }


@router.get("/")
def list_files(
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(current_user)],
):

    if current_user.role == "admin":
        files = db.scalars(
            select(fileupload).order_by(fileupload.created_at.desc())
        ).all()
    else:
        files = db.scalars(
            select(fileupload)
            .where(fileupload.user_id == current_user.id)
            .order_by(fileupload.created_at.desc())
        ).all()

    return [
        {
            "id": f.id,
            "file_name": f.original_name,
            "rows": f.row_count,
            "size_bytes": f.size_bytes,
            "uploaded_at": f.created_at,
        }
        for f in files
    ]


@router.get("/{file_id}/data")
def read_file(
    file_id: str,
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(current_user)],
    skip: Annotated[int, Query(ge=0)] = 0,
    limit: Annotated[int, Query(ge=1, le=500)] = 100,
):
    record = db.scalar(
        select(fileupload).where(
            fileupload.id == file_id,
            fileupload.user_id == current_user.id,
        )
    )
    if record is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="File not found.",
        )

    content = storage_service.download_bytes(record.stored_name)
    df = read_file_content(content, record.extension)

    return {
        "file_id": record.id,
        "file_name": record.original_name,
        "rows": len(df),
        "columns": list(df.columns),
        "skip": skip,
        "limit": limit,
        "preview": (df.iloc[skip : skip + limit].fillna("").to_dict(orient="records")),
    }


@router.delete("/{file_id}", status_code=status.HTTP_204_NO_CONTENT)
def remove_file(
    file_id: str,
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(current_user)],
):
    record = db.scalar(
        select(fileupload).where(
            fileupload.id == file_id,
            fileupload.user_id == current_user.id,
        )
    )

    if record is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="File not found.",
        )

    if not file_remove(record.stored_name):
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Could not delete file.",
        )
    try:
        db.delete(record)
        db.commit()
    except SQLAlchemyError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Could not delete file.",
        )
