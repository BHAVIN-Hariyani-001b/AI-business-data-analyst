import os
from dotenv import load_dotenv
from sqlalchemy import URL
from pydantic_settings import BaseSettings, SettingsConfigDict

load_dotenv()


class Settings(BaseSettings):
    ##
    model_config = SettingsConfigDict(
        env_file=".env", env_file_encoding="utf-8", case_sensitive=True, extra="ignore"
    )

    # -- APP ---
    PROJECT_NAME: str = "AI Business Data Analyst"
    API_V1_STR: str = "/api/v1"
    VERSION: str = "1.0.0"
    ENVIRONMENT: str = os.getenv("ENVIRONMENT", "development")

    ## -- DATABASE ---
    DATABASE_URL: str = os.getenv("DATABASE_URL", "")
    DB_SCHEMA: str = os.getenv("DB_SCHEMA", "public")

    ### -- JWT ---
    SECRET_KEY: str = os.getenv("SECRET_KEY", "ai_business_data_analyst")
    REFRESH_SECRET_KEY: str = os.getenv(
        "REFRESH_SECRET_KEY", os.getenv("SECRET_KEY", "ai_business_data_analyst")
    )
    ALGORITHM: str = os.getenv("ALGORITHM", "HS256")
    ACCESS_TOKEN_EXPIRE_MINUTES: int = int(
        os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "30")
    )
    REFRESH_TOKEN_EXPIRE_DAYS: int = int(os.getenv("REFRESH_TOKEN_EXPIRE_DAYS", "7"))

    ### -- CORS ---
    BACKEND_CORS_ORIGINS: str = os.getenv("BACKEND_CORS_ORIGINS", "")

    #### -- MAIL --
    SMTP_HOST: str = os.getenv("SMTP_HOST", "smtp.gmail.com")
    SMTP_USER: str = os.getenv("SMTP_USER")
    SMTP_PASSWORD: str = os.getenv("SMTP_PASSWORD")
    SMTP_PORT: str = os.getenv("SMTP_PORT", "587")
    OTP_EXP: int = os.getenv("OTP_EXP")

    ## OTP
    OTP_MAX_ATTEMPTS: int = os.getenv("OTP_MAX_ATTEMPTS", 3)

    ## upload file

    ALLOWED_EXTENSIONS: str = os.getenv("ALLOWED_EXTENSIONS")
    MAX_UPLOAD_SIZE_MB: int = os.getenv("MAX_UPLOAD_SIZE_MB")
    UPLOAD_DIR: str = os.getenv("UPLOAD_DIR")

    ## supabase
    SUPABASE_URL: str = os.getenv("SUPABASE_URL")
    SUPABASE_SERVICE_KEY: str = os.getenv("SUPABASE_SERVICE_KEY")
    SUPABASE_BUCKET: str = os.getenv("SUPABASE_BUCKET")
    SUPABASE_S3_REGION: str = os.getenv("SUPABASE_REGION")
    SUPABASE_ACCESS: str = os.getenv("SUPABASE_ACCESS")
    SUPABASE_SECRET:str = os.getenv("SUPABASE_SECRET")

    ## clerk
    ISSUER : str = os.getenv("CLERK_ISSUER")
    FRONTEND : str = os.getenv("BACKEND_CORS_ORIGINS","http://localhost:5173")
    CLERK_WEBHOOK_SECRET : str = os.getenv("CLERK_WEBHOOK_SECRET")
    CLERK_SECRET_KEY : str = os.getenv("CLERK_SECRET_KEY")
    
    @property
    def allowed_extensions_set(self) -> set[str]:
        return {
            e.strip().lower() for e in self.ALLOWED_EXTENSIONS.split(",") if e.strip()
        }


settings = Settings()
