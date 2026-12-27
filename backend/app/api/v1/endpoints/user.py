from fastapi import APIRouter, status, Depends, HTTPException
from typing import Annotated
from app.core.security import require_role
from app.models.user import User
from sqlalchemy.orm import Session
from app.api.deps import get_db
from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError,IntegrityError
from app.schemas.users.userShemas import UserUpdate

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


@router.delete("/{user_id}",status_code=status.HTTP_204_NO_CONTENT)
def delete_user(
    user_id: str,
    db: Annotated[Session, Depends(get_db)],
    user: Annotated[User, Depends(require_role("admin"))],
):
    users = db.scalar(select(User).where(User.id == user_id))

    if not users:
        raise HTTPException(
            detail="User not found",
            status_code=status.HTTP_404_NOT_FOUND
        )

    if user_id == user.id:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="You can't delete yourself.")

    try:
        db.delete(users)
        db.commit()
    except SQLAlchemyError: 
        db.rollback()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Could not delete user.")


@router.put("/{user_id}",status_code=status.HTTP_201_CREATED)
def update_user(
    user_id: str,
    body: UserUpdate,
    db: Annotated[Session, Depends(get_db)],
    admin: Annotated[User, Depends(require_role("admin"))],
):  
    users = db.scalar(select(User).where(User.id == user_id))  

    if not users:
        raise HTTPException(
            detail="User Not Found",
            status_code=status.HTTP_404_NOT_FOUND
        )

    data = body.model_dump(exclude_unset=True, exclude_none=True)
    print(data)
    
    if user_id == admin.id and data.get("role",admin.role) != admin.role:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="You can't change your own role.")

    for key, value in data.items():
        setattr(users, key, value)

    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email or username already exists.")

    return {"message": "User updated successfully"}