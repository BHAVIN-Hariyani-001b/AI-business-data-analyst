from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    status,
    Response,
    Request,
    BackgroundTasks,
)
from app.models.user import User
from app.models.ForgotPassword import ForgotPassword
from sqlalchemy.orm import Session
from app.core.config import settings
import jwt
import uuid
from app.api.deps import get_db
from typing import Annotated
from secrets import randbelow,compare_digest
from datetime import datetime, timedelta, timezone
from app.schemas.auth.auth import (
    Register,
    Login,
    RegisterResponse,
    LoginResponse,
    ForgotPasswordRequest,
    ForgotPasswordResponse,
    OtpVerifyRequest,
    OtpVerifyResponse,
    ResetPasswordRequest,
    ResetPasswordResponse
)
from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    create_refresh_token,
    get_current_user,
)
from sqlalchemy import select
from app.services.mail.send_mail import send_otp_email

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
        value=create_refresh_token(user_id=existing_user.id),
        httponly=True,
        max_age=settings.REFRESH_TOKEN_EXPIRE_DAYS * 24 * 60 * 60,
        samesite="lax",
        secure=False,
        path="/",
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
    except Exception as e:
        db.rollback()
        print(e)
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
    response.delete_cookie(key="access_token", path="/")
    response.delete_cookie(key="refresh_token", path="/")
    return {"message": "Logout successful"}


@router.post("/refresh", status_code=status.HTTP_200_OK)
def refresh(
    request: Request, response: Response, db: Annotated[Session, Depends(get_db)]
):
    token = request.cookies.get("refresh_token")

    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Not Authenticated"
        )

    try:
        payload = jwt.decode(
            token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM]
        )
        if payload.get("type") != "refresh":
            raise jwt.InvalidTokenError
        user_id = uuid.UUID(payload["sub"])
    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Session expired, please login again",
        )
    except (jwt.InvalidTokenError, KeyError, ValueError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token"
        )

    user = db.scalar(select(User).where(User.id == user_id))
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found"
        )

    response.set_cookie(
        key="access_token",
        value=create_access_token(user_id=user.id),
        httponly=True,
        max_age=settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        samesite="lax",
        secure=False,
        path="/",
    )

    return {"message": "Token refreshed"}


@router.post("/forgot-password", status_code=status.HTTP_200_OK)
def forgot_password(
    userdata: ForgotPasswordRequest,
    db: Annotated[Session, Depends(get_db)],
    background_task: BackgroundTasks,
):

    email = userdata.email.strip().lower()

    user = db.scalar(select(User).where(User.email == email))

    if user:
        record = db.scalar(
            select(ForgotPassword).where(ForgotPassword.user_id == user.id)
        )

        if not record:
            record = ForgotPassword(user_id=user.id)
            db.add(record)

    otp = f"{randbelow(1_000_000):06d}"
    otp_expiry = datetime.now(timezone.utc) + timedelta(minutes=2)

    record.otp = otp
    record.otp_expire = otp_expiry
    record.otp_attempts = 0
    record.otp_verified = False

    db.commit()

    try:
        background_task.add_task(send_otp_email, user.email, otp, settings.OTP_EXP)
    except Exception:
        raise HTTPException(
            detail="Failed to send OTP email",
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        )

    return ForgotPasswordResponse(message="If this email exists, OTP has been sent")


@router.post("/verify-otp", status_code=status.HTTP_200_OK)
def verify_otp(data: OtpVerifyRequest, db: Annotated[Session,Depends(get_db)]):
    user = db.scalar(select(User).where(User.email == data.email))

    if not user:
        raise HTTPException(detail="User Not Found",status_code=status.HTTP_404_NOT_FOUND)

    record = db.scalar(select(ForgotPassword).where(ForgotPassword.user_id == user.id))
    
    if not record or not record.otp or not record.otp_expire:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No OTP request found for this email. Please request a new OTP.",
        )

    if record.otp_expire < datetime.now(timezone.utc):
        raise HTTPException(detail="Your OTP has expired. Please request a new one.",status_code=status.HTTP_400_BAD_REQUEST)

    if record.otp_attempts >= settings.OTP_MAX_ATTEMPTS:
        record.otp = None
        record.otp_expire = None
        db.commit()
        raise HTTPException(detail="Too many incorrect attempts. Please request a new OTP.",status_code=status.HTTP_400_BAD_REQUEST)

    if not compare_digest(record.otp, data.otp):
        record.otp_attempts += 1
        db.commit()
        raise HTTPException(detail="Invalid OTP",status_code=status.HTTP_400_BAD_REQUEST)

    record.otp = None
    record.otp_attempts = 1
    record.otp_verified = True

    db.commit()

    return OtpVerifyResponse(message="OTP verified successfully. You can now reset your password.")


@router.post("/reset-password",status_code=status.HTTP_201_CREATED)
def reset_password(data : ResetPasswordRequest,db: Annotated[Session,Depends(get_db)]):
    user = db.scalar(select(User).where(User.email == data.email))
    if not user:
        raise HTTPException(detail="User Not Found",status_code=status.HTTP_404_NOT_FOUND)

    record = db.scalar(select(ForgotPassword).where(ForgotPassword.user_id == user.id))

    if not record.otp_verified:
        raise HTTPException(detail="OTP verification required before resetting password",status_code=status.HTTP_400_BAD_REQUEST)

    print("Helllo")
    
    try:
        user.password = hash_password(data.password)

        record.otp_verified = False
        record.otp_attempts = 0
        record.otp_expire = None
        record.otp = None

        db.commit()
    except Exception:
        raise HTTPException(detail="Faild To reset Password")

    return ResetPasswordResponse(message="Password reset successfully")




    

