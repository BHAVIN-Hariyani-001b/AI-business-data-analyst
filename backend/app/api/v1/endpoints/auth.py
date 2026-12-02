from fastapi import APIRouter, Depends, HTTPException, status, Response
from app.models.user import User
from sqlalchemy.orm import Session
from app.core.config import settings
from app.api.deps import get_db
from typing import Annotated
from sqlalchemy import select
from app.schemas.auth.auth import Register, Login, RegisterResponse, LoginResponse
from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    create_refresh_token,
    get_current_user,
)

router = APIRouter()


@router.post("/login", status_code=status.HTTP_200_OK)
def login(
    login_data: Login, response: Response, db: Annotated[Session, Depends(get_db)]
):
    existing_user = db.scalar(select(User).where(User.email == login_data.email))

    if not existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User does not exist, Please register first",
        )

    if not verify_password(login_data.password, existing_user.password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Incorrect password",
        )

    response.set_cookie(
        key="access_token",
        value=create_access_token(user_id=existing_user.id),
        httponly=True,
        max_age=settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        samesite="lax",
        secure=False,
        path="/",
    )

    response.set_cookie(
        key="refresh_token",
        value=create_access_token(user_id=existing_user.id),
        httponly=True,
        max_age=settings.REFRESH_TOKEN_EXPIRE_DAYS * 24 * 60 * 60,
        samesite="lax",
        secure=False,
        path="/refresh",
    )

    return LoginResponse(
        message="Login successful",
        user={"username": existing_user.username, "email": existing_user.email},
    )


@router.post("/register", status_code=status.HTTP_201_CREATED)
def register(userdata: Register, db: Annotated[Session, Depends(get_db)]):
    existing_user = db.scalar(select(User).where(User.email == userdata.email))

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User already exists, Please login instead",
        )

    user = User(
        username=userdata.username,
        email=userdata.email,
        password=hash_password(userdata.password),
    )
    try:
        db.add(user)
        db.commit()
        db.refresh(user)
    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Error occurred while registering user",
        )

    return RegisterResponse(
        message="User registered successfully",
        user={"username": user.username, "email": user.email},
    )


@router.get("/me", status_code=status.HTTP_200_OK)
def me(current_user: Annotated[User, Depends(get_current_user)]):
    return {
        "id": current_user.id,
        "username": current_user.username,
        "email": current_user.email,
    }


@router.post("/logout", status_code=status.HTTP_200_OK)
def logout(response: Response):
    response.delete_cookie(key="access_token")
    response.delete_cookie(key="refresh_token")
    return {"message": "Logout successful"}
