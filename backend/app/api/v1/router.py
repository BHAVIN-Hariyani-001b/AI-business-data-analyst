from sys import prefix

from fastapi import APIRouter,Depends
from app.api.v1.endpoints import files
from app.api.v1.endpoints import clerk
from app.api.v1.endpoints import user
from app.api.v1.endpoints import projects
from app.core.security import require_role

api_router = APIRouter()

api_router.include_router(files.router,prefix="/file",tags=["UploadFile"])
api_router.include_router(clerk.router,prefix="/auth",tags=["ClerkAuth"])
api_router.include_router(user.router,prefix='/user',tags=["User"], dependencies=[Depends(require_role("admin"))])
api_router.include_router(projects.router,prefix="/project",tags=["Projects"])
