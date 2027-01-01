from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.core.security import require_role
from app.models.user import User
from app.schemas.users.userShemas import UserUpdate
from app.services.clerk import clerk_user

router = APIRouter()


@router.get("/all")
def all_user(
    db: Annotated[Session, Depends(get_db)],
    admin: Annotated[User, Depends(require_role("admin"))],
):
    users = db.scalars(select(User).order_by(User.create_at.desc())).all()

    try:
        clerk_users = clerk_user.fetch_clerk_users(
            [u.clerk_user_id for u in users if u.clerk_user_id]
        )
    except Exception:
        clerk_users = {}

    result = []
    for u in users:
        c = clerk_users.get(u.clerk_user_id)
        result.append(
            {
                "id": u.id,
                "email": u.email,
                "role": u.role,
                "first_name": c.first_name if c else None,
                "last_name": c.last_name if c else None,
                "image_url": c.image_url if c else None,
                "created_at": u.create_at,
            }
        )

    return result


@router.delete("/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_user(
    user_id: str,
    db: Annotated[Session, Depends(get_db)],
    user: Annotated[User, Depends(require_role("admin"))],
):
    users = db.scalar(select(User).where(User.id == user_id))

    if not users:
        raise HTTPException(
            detail="User not found", status_code=status.HTTP_404_NOT_FOUND
        )

    if user_id == user.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="You can't delete yourself."
        )

    try:
        db.delete(users)
        db.flush()
        clerk_user.delete_clerk_user(users)
        db.commit()
    except SQLAlchemyError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Could not delete user.",
        )
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Could not delete user from Clerk.",
        )


@router.put("/{user_id}", status_code=status.HTTP_201_CREATED)
def update_user(
    user_id: str,
    body: UserUpdate,
    db: Annotated[Session, Depends(get_db)],
    admin: Annotated[User, Depends(require_role("admin"))],
):
    users = db.scalar(select(User).where(User.id == user_id))

    if not users:
        raise HTTPException(
            detail="User Not Found", status_code=status.HTTP_404_NOT_FOUND
        )

    data = body.model_dump(exclude_unset=True, exclude_none=True)

    if user_id == admin.id and data.get("role", admin.role) != admin.role:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="You can't change your own role.",
        )

    # use this it is check which data are update in db by getattr
    changes = {k: v for k, v in data.items() if getattr(users, k) != v}

    ## setattr is use to update data assing value in main obj ref use
    for key, value in changes.items():
        setattr(users, key, value)

    try:
        db.flush()
        clerk_user.update_clerk_user(users.clerk_user_id, data)
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email or username already exists.",
        )
    except Exception as e:
        db.rollback()
        print(e)
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY, detail="Could not update user."
        )

    return {"message": "User updated successfully"}
