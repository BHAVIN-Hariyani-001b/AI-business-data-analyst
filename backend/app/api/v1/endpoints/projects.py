from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.core.security import current_user
from app.models.projects import Project
from app.models.user import User
from app.schemas.project.project import ProjectRequest

router = APIRouter()


@router.get("/all", status_code=status.HTTP_200_OK)
def project_get(
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(current_user)],
):
    if current_user.role == "admin":
        projects = db.scalars(select(Project).order_by(Project.created_at.desc())).all()
    else:
        projects = db.scalars(
            select(Project)
            .where(Project.user_id == current_user.id)
            .order_by(Project.created_at.desc())
        ).all()

    return [
        {"id": p.id, "project_name": p.project_name, "project_desc": p.description}
        for p in projects
    ]


@router.post("/create", status_code=status.HTTP_201_CREATED)
def project_create(
    project_body: ProjectRequest,
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(current_user)],
):

    project = Project(
        user_id=current_user.id,
        project_name=project_body.project_name,
        description=project_body.project_desc,
    )

    try:
        db.add(project)
        db.commit()
        db.refresh(project)
    except SQLAlchemyError:
        db.rollback()
        raise HTTPException(
            detail="Could not create project.",
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        )

    return {
        "id": project.id,
        "project_name": project.project_name,
        "description": project.description,
    }
