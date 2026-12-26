import io
import uuid
from pathlib import Path
import pandas as pd
from app.core.config import settings
from typing import Tuple

from fastapi import HTTPException, UploadFile, status

from pathlib import Path
from sqlalchemy.orm import Session
from app.models.upload_file import UploadFile
from app.services.supabase import storage_service


async def read_upload(file: UploadFile) -> Tuple[pd.DataFrame, bytes, str]:
    ext = Path(file.filename or "").suffix.lower()

    if ext not in settings.ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Only .csv and .xlsx files are allowed.",
        )

    content = await file.read()

    if not content:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="The uploaded file is empty.",
        )

    if len(content) > settings.MAX_UPLOAD_SIZE_MB * 1024 * 1024:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"File is too large. Maximum size is {settings.MAX_UPLOAD_SIZE_MB} MB.",
        )

    df = read_file_content(content, ext)

    return df, content, ext


def read_file_content(content: bytes, ext: str) -> pd.DataFrame:
    if ext not in settings.ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Only .csv and .xlsx files are allowed.",
        )

    try:
        if ext == ".csv":
            df = pd.read_csv(io.BytesIO(content))
        else:
            df = pd.read_excel(io.BytesIO(content), engine="openpyxl")
    except Exception as error:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Could not read the file. Make sure it is a valid CSV or Excel file.",
        ) from error

    if df.empty or len(df.columns) == 0:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
            detail="The file has no data.",
        )

    return df


def save_file(content: bytes, ext: str,user_id) -> str:
    stored_name = f"{user_id}/{uuid.uuid4()}{ext}"
    storage_service.upload_bytes(stored_name, content, ext)
    return stored_name


def create_file_record(
    db: Session,
    *,
    user_id: uuid.UUID,
    original_name: str,
    stored_name: str,
    ext: str,
    size_bytes: int,
    df: pd.DataFrame,
) -> UploadFile:
    record = UploadFile(
        user_id=user_id,
        original_name=Path(original_name).name[:255],
        stored_name=stored_name,
        extension=ext,
        size_bytes=size_bytes,
        row_count=len(df),
        column_count=len(df.columns),
    )

    db.add(record)
    db.commit()
    db.refresh(record)
    return record


def file_remove(path : str) -> bool:
    if not path:
        return False
    
    storage_service.delete_file(path)

    return True
