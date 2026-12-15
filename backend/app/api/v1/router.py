from fastapi import APIRouter
from app.api.v1.endpoints import files
from app.api.v1.endpoints import clerk

api_router = APIRouter()

api_router.include_router(files.router,prefix="/file",tags=["UploadFile"])
api_router.include_router(clerk.router,prefix="/file",tags=["ClerkAuth"])
