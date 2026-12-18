import re
from enum import Enum
from pydantic import BaseModel, Field, field_validator


class ServiceInterest(str, Enum):
    ai_automation = "ai-automation"
    websites_apps = "websites-apps"
    meta_ads = "meta-ads"
    other = "other"


class BudgetRange(str, Enum):
    under_50k = "under-50k"
    range_50k_1l = "50k-1l"
    range_1l_3l = "1l-3l"
    over_3l = "over-3l"
    not_sure = "not-sure"


_EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def _clean(value: str) -> str:
    # Strip control characters; stored as plain text, never rendered as HTML.
    return "".join(ch for ch in value.strip() if ch == "\n" or ch == "\t" or ord(ch) >= 32)


class EnquiryCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: str = Field(max_length=254)
    company: str | None = Field(default=None, max_length=160)
    service: ServiceInterest
    budget: BudgetRange | None = None
    message: str = Field(min_length=10, max_length=4000)
    consent: bool
    # Honeypot: real users never fill this hidden field.
    website: str | None = Field(default=None, max_length=200)

    @field_validator("name", "message", mode="before")
    @classmethod
    def clean_required(cls, v):
        return _clean(v) if isinstance(v, str) else v

    @field_validator("company", mode="before")
    @classmethod
    def clean_company(cls, v):
        if isinstance(v, str):
            v = _clean(v)
            return v or None
        return v

    @field_validator("email", mode="before")
    @classmethod
    def validate_email(cls, v):
        if not isinstance(v, str):
            raise ValueError("A valid email address is required.")
        v = v.strip().lower()
        if not _EMAIL_RE.match(v):
            raise ValueError("A valid email address is required.")
        return v

    @field_validator("consent")
    @classmethod
    def consent_required(cls, v):
        if v is not True:
            raise ValueError("Consent is required so we can reply to your enquiry.")
        return v


class EnquiryOut(BaseModel):
    id: str
    status: str
    message: str = "Thank you. Your enquiry has been received."
