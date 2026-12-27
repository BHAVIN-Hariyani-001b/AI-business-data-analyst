import os
from app.core.config import settings
from fastapi import APIRouter, Request, Depends, HTTPException, status
from typing import Annotated
import json
from app.api.deps import get_db
from sqlalchemy.orm import Session
from svix.webhooks import Webhook, WebhookVerificationError
from app.core.security import get_or_create
from datetime import datetime, timezone
from app.models.user import User
from app.core.security import current_user
from sqlalchemy.exc import IntegrityError

router = APIRouter()

@router.post("/webhooks/clerk")
async def clerk_webhook(request: Request, db: Annotated[Session, Depends(get_db)]):
    payload = await request.body()
    try:
        Webhook(settings.CLERK_WEBHOOK_SECRET).verify(payload, dict(request.headers))
    except WebhookVerificationError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid signature"
        )

    event = json.loads(payload)
    kind, data = event["type"], event["data"]
    print(event)

    if kind in ("user.created", "user.updated"):
        email = next(
            (
                e["email_address"]
                for e in data.get("email_addresses", [])
                if e["id"] == data.get("primary_email_address_id")
            ),
            None,
        )
        user = get_or_create(db=db, clerk_id=data["id"], email=email)
        if email:
            user.email = email
        user.username = " ".join(
            filter(None, [data.get("first_name"), data.get("last_name")])
        )
    elif kind == "user.deleted":
        user = get_or_create(db=db, clerk_id=data["id"], email=email)
        user.deleted_at = datetime.now(timezone.utc)
        user.email = user.username = None  # remove personal data, keep the relations

    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email conflict")

    return {"ok": True}


@router.get("/profile")
def me(user: Annotated[User, Depends(current_user)]):
    return {
        "id": user.id,
        "name": user.username,
        "email": user.email,
        "role": user.role,
    }
