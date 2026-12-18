import hashlib
from datetime import datetime, timedelta, timezone

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.enquiry import Enquiry
from app.schemas.enquiry import EnquiryCreate

DEDUPE_WINDOW = timedelta(minutes=10)


def dedupe_hash(payload: EnquiryCreate) -> str:
    raw = f"{payload.email}\n{payload.service.value}\n{payload.message.strip().lower()}"
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()


async def find_recent_duplicate(db: AsyncSession, digest: str) -> Enquiry | None:
    since = datetime.now(timezone.utc) - DEDUPE_WINDOW
    result = await db.execute(
        select(Enquiry)
        .where(Enquiry.dedupe_hash == digest, Enquiry.created_at >= since)
        .order_by(Enquiry.created_at.desc())
        .limit(1)
    )
    return result.scalars().first()


async def create_enquiry(db: AsyncSession, payload: EnquiryCreate) -> Enquiry:
    enquiry = Enquiry(
        name=payload.name,
        email=payload.email,
        company=payload.company,
        service=payload.service.value,
        budget=payload.budget.value if payload.budget else None,
        message=payload.message,
        status="new",
        dedupe_hash=dedupe_hash(payload),
    )
    db.add(enquiry)
    await db.flush()
    await db.refresh(enquiry)
    return enquiry
