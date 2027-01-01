from typing import Literal

from pydantic import BaseModel


class UserUpdate(BaseModel):
    model_config = {
        "json_schema_extra": {
            "example": {"username": "abc", "email": "abc@gmail.com", "role": "user"}
        }
    }

    username: str | None = None
    email: str | None = None
    role: Literal["admin", "user"] | None = None
