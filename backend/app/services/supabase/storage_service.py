# services/supabase/storage_service.py
import boto3
from botocore.config import Config

from app.core.config import settings

_s3 = boto3.client(
    "s3",
    endpoint_url=settings.SUPABASE_URL,
    region_name=settings.SUPABASE_S3_REGION,
    aws_access_key_id=settings.SUPABASE_ACCESS,
    aws_secret_access_key=settings.SUPABASE_SECRET,
    config=Config(signature_version="s3v4", s3={"addressing_style": "path"}),
)

CONTENT_TYPES = {
    ".csv": "text/csv",
    ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
}


def upload_bytes(path: str, content: bytes, ext: str) -> None:
    _s3.put_object(
        Bucket=settings.SUPABASE_BUCKET,
        Key=path,
        Body=content,
        ContentType=CONTENT_TYPES[ext],
    )


def download_bytes(path: str) -> bytes:
    obj = _s3.get_object(Bucket=settings.SUPABASE_BUCKET, Key=path)
    return obj["Body"].read()


def delete_file(path: str) -> None:
    _s3.delete_object(Bucket=settings.SUPABASE_BUCKET, Key=path)