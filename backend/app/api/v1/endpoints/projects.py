from doctest import REPORT_UDIFF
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

    exists = db.scalar(
        select(Project.id).where(
            Project.user_id == current_user.id,
            Project.project_name == project_body.project_name,
        )
    )

    if exists:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="You already have a project with this name.",
        )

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
        raise HTTPException(detail="Could not create project.", status_code=status.HTTP)

    return {
        "id": project.id,
        "project_name": project.project_name,
        "description": project.description,
    }


@router.delete("/remove/{project_id}",status_code=status.HTTP_204_NO_CONTENT)
def project_remove(
    project_id: str,
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(current_user)],
):
    pro = db.scalar(
        select(Project).where(
            Project.id == str(project_id),
            Project.user_id == str(current_user.id),
        )
    )

    print(pro)
    print(current_user.id)

    if not pro:
        raise HTTPException(
            detail="Project Not Found!",
            status_code=status.HTTP_400_BAD_REQUEST,
        )

    try:
        db.delete(pro)
        db.commit()
    except SQLAlchemyError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Could not delete project.",
        )


@router.put("/{project_id}",status_code=status.HTTP_200_OK)
def project_update(
    project_id: str,
    project_body: ProjectRequest,
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(current_user)],
):
    pro = db.scalar(
        select(Project).where(
            Project.id == project_id, Project.user_id == current_user.id
        )
    )

    if not pro:
        raise HTTPException(
            detail="Project Not Found!",
            status_code=status.HTTP_400_BAD_REQUEST,
        )

    exists = db.scalar(
        select(Project.id).where(
            Project.user_id == current_user.id,
            Project.project_name == project_body.project_name,
            Project.id != project_id,
        )
    )

    if exists:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="You already have a project with this name.",
        )

    pro.project_name = project_body.project_name
    pro.description = project_body.project_desc

    try:
        db.commit()
        db.refresh(pro)
    except SQLAlchemyError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Could not update project.",
        )

    return {
        "id": pro.id,
        "project_name": pro.project_name,
        "description": pro.description,
    }
