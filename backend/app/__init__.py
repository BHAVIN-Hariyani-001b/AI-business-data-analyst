from fastapi import FastAPI
from app.db.base import Base
from app.db.session import engine
from sqlalchemy import text
from contextlib import asynccontextmanager
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1.router import api_router
from app.core.config import settings

from app.models.user import User


@asynccontextmanager
async def lifespan(app: FastAPI):
    try:
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
            print("Database connected successfully")

        Base.metadata.create_all(bind=engine)  # add this
        print("Tables:", list(Base.metadata.tables))

        yield

    finally:
        engine.dispose()


def create_app():
    app = FastAPI(lifespan=lifespan)

    app.add_middleware(
        CORSMiddleware,
        allow_origins=[
            origin.strip()
            for origin in settings.BACKEND_CORS_ORIGINS.split(",")
            if origin.strip()
        ],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.get("/health", tags=["Health"])
    def health_check():
        return {"status": "ok"}

    app.include_router(api_router, prefix=settings.API_V1_STR)

    return app
