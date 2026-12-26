from app.db.base import Base
from sqlalchemy.orm import Mapped, mapped_column
from uuid6 import uuid7
from sqlalchemy import String


class Project(Base):
    __tablename__ = "projects"

    id: Mapped[str] = mapped_column(
        String(36), primary_key=True, default=lambda: str(uuid7())
    )
