import os
from dotenv import load_dotenv
from sqlalchemy import URL
from pydantic_settings import BaseSettings, SettingsConfigDict

load_dotenv()


class Settings(BaseSettings):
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
    OTP_EXP : int = os.getenv("OTP_EXP")


    ## OTP
    OTP_MAX_ATTEMPTS : int = os.getenv("OTP_MAX_ATTEMPTS",3)


    model_config = SettingsConfigDict(
        env_file=".env", env_file_encoding="utf-8", case_sensitive=True, extra="ignore"
    )

settings = Settings()
