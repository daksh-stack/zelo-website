"""add enquiries table (public website contact form)

Revision ID: a7c3e91b2d40
Revises: 5c97ebd826f0
Create Date: 2026-12-18
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

revision: str = "a7c3e91b2d40"
down_revision: Union[str, Sequence[str], None] = "5c97ebd826f0"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "enquiries",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("name", sa.String(length=120), nullable=False),
        sa.Column("email", sa.String(length=254), nullable=False),
        sa.Column("company", sa.String(length=160), nullable=True),
        sa.Column("service", sa.String(length=40), nullable=False),
        sa.Column("budget", sa.String(length=40), nullable=True),
        sa.Column("message", sa.Text(), nullable=False),
        sa.Column("status", sa.String(length=20), nullable=False, server_default="new"),
        sa.Column("dedupe_hash", sa.String(length=64), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=True),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index(op.f("ix_enquiries_email"), "enquiries", ["email"], unique=False)
    op.create_index("ix_enquiries_email_created", "enquiries", ["email", "created_at"], unique=False)
    op.create_index("ix_enquiries_dedupe_hash", "enquiries", ["dedupe_hash"], unique=False)


def downgrade() -> None:
    op.drop_index("ix_enquiries_dedupe_hash", table_name="enquiries")
    op.drop_index("ix_enquiries_email_created", table_name="enquiries")
    op.drop_index(op.f("ix_enquiries_email"), table_name="enquiries")
    op.drop_table("enquiries")
