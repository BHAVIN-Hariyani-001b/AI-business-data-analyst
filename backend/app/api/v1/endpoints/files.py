from fastapi import APIRouter, Depends, UploadFile, status
from typing import Annotated
from app.models.user import User
from app.core.security import get_current_user, get_db
from app.services.upload.file_service import read_upload, save_file, create_file_record
from sqlalchemy.orm import Session
from pathlib import Path
from app.core.config import settings
from sqlalchemy import select

router = APIRouter()


@router.post("/upload_file", status_code=status.HTTP_201_CREATED)
async def upload_file(
    db: Annotated[Session, Depends(get_db)],
    file: UploadFile,
    current_user: Annotated[User, Depends(get_current_user)],
):
    df, content, ext = await read_upload(file=file)

    stored_name = save_file(content=content, ext=ext,user_id=current_user.id)

    print("user name is : ->>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>",current_user)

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
    except Exception as e:
        print("errror rrrrrrrrrr",str(e))
        (Path(settings.UPLOAD_DIR) / stored_name).unlink(
            missing_ok=True
        )  # no orphan file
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
    current_user: Annotated[User, Depends(get_current_user)],
):
    files = db.scalars(
        select(UploadFile)
        .where(UploadFile.user_id == current_user.id)
        .order_by(UploadFile.created_at.desc())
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
