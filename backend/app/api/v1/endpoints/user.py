from fastapi import APIRouter, status, Depends, HTTPException
from typing import Annotated
from app.core.security import require_role
from app.models.user import User
from sqlalchemy.orm import Session
from app.api.deps import get_db
from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError

router = APIRouter()


@router.get("/all", status_code=status.HTTP_200_OK)
def all_user(
    db: Annotated[Session, Depends(get_db)],
):

    users = db.scalars(select(User).order_by(User.create_at.desc())).all()

    return [
        {
            "id": u.id,
            "name": u.username if u.username else None,
            "email": u.email,
            "role": u.role,
            "created_at": str(u.create_at),
        }
        for u in users
    ]

