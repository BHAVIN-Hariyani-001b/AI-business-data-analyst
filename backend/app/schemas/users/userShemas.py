from pydantic import BaseModel
from typing import Literal


class UserUpdate(BaseModel):
    model_config = {"json_schema_extra": {"example": {"username": "abc","email":"abc@gmail.com","role" : "user"}}}

    username: str | None = None
    email: str | None = None
    role: Literal["admin", "user"] | None = None

