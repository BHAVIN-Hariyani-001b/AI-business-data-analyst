from app.core.config import settings
from clerk_backend_api import Clerk


def fetch_clerk_users(clerk_user_ids: list[str]) -> dict:
    result = {}

    with Clerk(bearer_auth=settings.CLERK_SECRET_KEY) as clerk:
        for i in range(0, len(clerk_user_ids), 100):
            batch = clerk_user_ids[i:i + 100]
            users = clerk.users.list(request={"user_id": batch, "limit": 100})
            result.update({u.id: u for u in users})

    return result


def delete_clerk_user(users: dict):
    with Clerk(bearer_auth=settings.CLERK_SECRET_KEY) as clerk:
        clerk.users.delete(user_id=users.clerk_user_id)


def update_clerk_user(clerk_id: str, data: dict):
    with Clerk(bearer_auth=settings.CLERK_SECRET_KEY) as clerk:
        if "username" in data:
            print(data['username'])
            first, _, last = data["username"].partition(" ")
            print(first,last)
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