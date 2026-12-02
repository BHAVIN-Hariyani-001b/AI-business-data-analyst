from logging.config import fileConfig

from alembic import context
from sqlalchemy import engine_from_config, pool

from app import models  # noqa: F401  (registers all tables on Base.metadata)
from app.core.config import settings
from app.db.base import Base

config = context.config

if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# "%" must be doubled because Alembic's config parser treats it as special
config.set_main_option("sqlalchemy.url", settings.DATABASE_URL.replace("%", "%%"))

target_metadata = Base.metadata

DB_SCHEMA = settings.DB_SCHEMA or None


def include_name(name, type_, parent_names):
    """Only look inside our own schema (never auth/storage/realtime/vault/public)."""
    if type_ == "schema":
        return name == DB_SCHEMA
    return True


def include_object(obj, name, type_, reflected, compare_to):
    """Never generate DROPs for things that exist in the DB but not in our models."""
    if reflected and compare_to is None:
        return False
    return True


def run_migrations_offline() -> None:
    context.configure(
        url=config.get_main_option("sqlalchemy.url"),
        target_metadata=target_metadata,
        literal_binds=True,
        include_schemas=bool(DB_SCHEMA),
        include_name=include_name,
        include_object=include_object,
        version_table_schema=DB_SCHEMA,
    )
    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    connectable = engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )
    with connectable.connect() as connection:
        context.configure(
            connection=connection,
            target_metadata=target_metadata,
            include_schemas=bool(DB_SCHEMA),
            include_name=include_name,
            include_object=include_object,
            version_table_schema=DB_SCHEMA,
        )
        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
