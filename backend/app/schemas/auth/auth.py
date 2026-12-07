from pydantic import BaseModel, EmailStr, Field, StringConstraints
from typing import Annotated, Dict


class Register(BaseModel):
    username: Annotated[
        str,
        Field(
            ...,
            min_length=2,
            max_length=100,
            pattern=r"^[A-Za-z0-9_]+$",
            description="Username must be alphanumeric and can include underscores",
        ),
    ]
    email: Annotated[
        EmailStr,
        Field(
            ...,
            min_length=5,
            max_length=100,
            description="Email must be a valid email address",
        ),
    ]
    password: Annotated[
        str,
        Field(
            ...,
            min_length=8,
            max_length=100,
            description="Password must be at least 8 characters long",
        ),
    ]


class RegisterResponse(BaseModel):
    message: str
    user: Dict[
        str, str
    ]  # Assuming user is represented as a dictionary with string keys and values


class Login(BaseModel):
    email: Annotated[
        EmailStr,
        Field(
            ...,
            min_length=5,
            max_length=100,
            description="Email must be a valid email address",
        ),
    ]
    password: Annotated[
        str,
        Field(
            ...,
            min_length=8,
            max_length=100,
            description="Password must be at least 8 characters long",
        ),
    ]


class LoginResponse(BaseModel):
    message: str
    user: Dict[
        str, str
    ]  # Assuming user is represented as a dictionary with string keys and values


class ForgotPasswordResponse(BaseModel):
    message: str


class ForgotPasswordRequest(BaseModel):
    email: Annotated[
        EmailStr,
        Field(
            ...,
            min_length=5,
            max_length=100,
            description="Email must be a valid email address",
        ),
    ]


class OtpVerifyRequest(BaseModel):
    email: Annotated[
        EmailStr,
        Field(...,max_length=100, description="Email must be a valid email address"),
    ]
    otp: Annotated[
        str,
        StringConstraints(pattern=r"^\d{6}$"),
        Field(...,description="6-digit OTP sent to the email"),
    ]


class OtpVerifyResponse(BaseModel):
    message: str
    reset_token: str | None = None


class ResetPasswordRequest(BaseModel):
    email: Annotated[
        EmailStr,
        Field(
            ...,
            min_length=5,
            max_length=100,
            description="Email must be a valid email address",
        ),
    ]

    password: Annotated[
        str,
        Field(
            ...,
            min_length=8,
            max_length=100,
            description="Password must be at least 8 characters long",
        ),
    ]


class ResetPasswordResponse(BaseModel):
    message: str