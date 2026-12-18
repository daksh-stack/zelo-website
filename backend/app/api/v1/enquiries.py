"""Public website enquiries.

Spam/abuse controls:
- Honeypot field (`website`): filled => silently rejected as invalid.
- Duplicate guard: same email+service+message within 10 minutes => 409.
- Simple in-memory per-IP rate limit (5/hour). NOTE: this is per-process and
  resets on restart / does not share state across instances. For multi-instance
  production, replace with a shared store (e.g. Redis) or edge rate limiting.
"""
import time
from collections import defaultdict, deque

from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.schemas.enquiry import EnquiryCreate, EnquiryOut
from app.services.enquiry_service import create_enquiry, dedupe_hash, find_recent_duplicate

router = APIRouter(prefix="/enquiries", tags=["Enquiries"])

_RATE_LIMIT = 5
_RATE_WINDOW_SECONDS = 3600
_hits: dict[str, deque] = defaultdict(deque)


def _rate_limited(ip: str) -> bool:
    now = time.monotonic()
    bucket = _hits[ip]
    while bucket and now - bucket[0] > _RATE_WINDOW_SECONDS:
        bucket.popleft()
    if len(bucket) >= _RATE_LIMIT:
        return True
    bucket.append(now)
    return False


def reset_rate_limit() -> None:
    """Test helper."""
    _hits.clear()


@router.post("", response_model=EnquiryOut, status_code=status.HTTP_201_CREATED)
async def submit_enquiry(
    payload: EnquiryCreate,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    if payload.website:  # honeypot tripped
        raise HTTPException(status_code=422, detail="Invalid submission.")

    client_ip = request.client.host if request.client else "unknown"
    if _rate_limited(client_ip):
        raise HTTPException(
            status_code=429,
            detail="Too many enquiries from this connection. Please try again later.",
        )

    try:
        existing = await find_recent_duplicate(db, dedupe_hash(payload))
        if existing is not None:
            raise HTTPException(
                status_code=409,
                detail="This enquiry was already received. We will reply to your email.",
            )
        enquiry = await create_enquiry(db, payload)
    except HTTPException:
        raise
    except Exception:
        # Never leak internal/database errors to the public form.
        raise HTTPException(
            status_code=503,
            detail="We could not record your enquiry right now. Please try again shortly.",
        )

    return EnquiryOut(id=enquiry.id, status=enquiry.status)
