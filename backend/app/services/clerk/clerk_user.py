from app.core.config import settings
from clerk_backend_api import Clerk
from fastapi import HTTPException, status


def delete_clerk_user(users: dict):
    with Clerk(bearer_auth=settings.CLERK_SECRET_KEY) as clerk:
        clerk.users.delete(user_id=users.clerk_user_id)


def update_clerk_user(clerk_id: str, data: dict):
    with Clerk(bearer_auth=settings.CLERK_SECRET_KEY) as clerk:
        # name
        if "username" in data:
            first, _, last = data["username"].partition(" ")
            clerk.users.update(user_id=clerk_id, first_name=first, last_name=last)

        # role
        if "role" in data:
            clerk.users.update_metadata(
                user_id=clerk_id, public_metadata={"role": data["role"]}
            )

        # email: add the new one as primary, then remove the old one
        if "email" in data:
            old_id = clerk.users.get(user_id=clerk_id).primary_email_address_id
            clerk.email_addresses.create(
                request={
                    "user_id": clerk_id,
                    "email_address": data["email"],
                    "verified": True,
                    "primary": True,
                }
            )
            if old_id:
                clerk.email_addresses.delete(email_address_id=old_id)
