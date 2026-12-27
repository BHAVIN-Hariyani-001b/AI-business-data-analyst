from app.core.config import settings
from clerk_backend_api import Clerk


def delete_clerk_user(users: dict):
    with Clerk(bearer_auth=settings.CLERK_SECRET_KEY) as clerk:
        clerk.users.delete(user_id=users.clerk_user_id)


def update_clerk_user(clerk_id: str, data: dict):
    with Clerk(bearer_auth=settings.CLERK_SECRET_KEY) as clerk:
        if "username" in data:
            first, _, last = data["username"].partition(" ")
            clerk.users.update(user_id=clerk_id, first_name=first, last_name=last)

        if "role" in data:
            clerk.users.update_metadata(
                user_id=clerk_id, public_metadata={"role": data["role"]}
            )

        if "email" in data:
            user = clerk.users.get(user_id=clerk_id)
            old_id = user.primary_email_address_id

            existing = next(
                (e for e in user.email_addresses
                 if e.email_address.lower() == data["email"].lower()),
                None,
            )

            if existing:  # already added, just make it primary
                clerk.email_addresses.update(
                    email_address_id=existing.id, verified=True, primary=True
                )
            else:
                clerk.email_addresses.create(request={
                    "user_id": clerk_id,
                    "email_address": data["email"],
                    "verified": True,
                    "primary": True,
                })

            old = next((e for e in user.email_addresses if e.id == old_id), None)
            new_is_old = existing is not None and existing.id == old_id

            if old and not new_is_old and not old.linked_to:
                clerk.email_addresses.delete(email_address_id=old.id)