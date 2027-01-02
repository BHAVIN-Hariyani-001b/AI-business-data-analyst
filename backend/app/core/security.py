## this file write the jwt and password hashing functions
from dotenv import load_dotenv
import jwt
from app.core.config import settings
from typing import Annotated
from fastapi import Depends
from app.api.deps import get_db
from sqlalchemy import select
from app.models.user import User
from sqlalchemy.orm import Session
from fastapi import status, HTTPException, Request
from sqlalchemy.exc import IntegrityError

load_dotenv()

# this is use for clerk

def get_or_create(db: Session, clerk_id: str, email: str | None = None) -> User:
    query = select(User).where(User.clerk_user_id == clerk_id)
    user = db.scalar(query)
    if user:
        return user

    user = User(
        clerk_user_id=clerk_id,
        email=email or f"{clerk_id}@placeholder.local",
    )
    db.add(user)

    try:
        db.commit()
    except IntegrityError as e:
        db.rollback()
        print("get_or_create IntegrityError:", e.orig)  # temporary debug
        user = db.scalar(query)
        if user is None:
            raise  # not a race: show the real error
        return user

    db.refresh(user)
    return user


jwks = jwt.PyJWKClient(f"{settings.ISSUER}/.well-known/jwks.json")


def current_user(request: Request, db: Annotated[Session, Depends(get_db)]) -> User:
    token = request.cookies.get("__session")
    print(token)
    if not token:
        raise HTTPException(401, "Not signed in")

    # CSRF protection: requests that change data must come from your frontend
    # if request.method not in ("GET", "HEAD", "OPTIONS"):
    #     if request.headers.get("origin") != settings.FRONTEND:
    #         raise HTTPException(403, "Invalid origin")

    try:
        key = jwks.get_signing_key_from_jwt(token)
        claims = jwt.decode(
            token,
            key.key,
            algorithms=["RS256"],
            issuer=settings.ISSUER,
            options={"require": ["exp", "sub", "iss"]},
        )
    except jwt.PyJWTError:
        raise HTTPException(401, "Invalid token")
    if claims.get("azp") not in (None, settings.FRONTEND):
        raise HTTPException(401, "Invalid origin")

    user = get_or_create(db, claims["sub"], claims.get("email"))
    if user.deleted_at:
        raise HTTPException(401, "Account deleted")
    return user


def require_role(*roles: str):
    print(roles) ## print role of user
    def checker(user: Annotated[User, Depends(current_user)]):
        if user.role not in roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You don't have permission.",
            )
        return user

    return checker
