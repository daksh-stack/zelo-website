"""Enquiry endpoint tests. DB is mocked — no live PostgreSQL required.

Run from backend/ with test env vars set, e.g.:
  SECRET_KEY=test DATABASE_URL=postgresql+asyncpg://u:p@localhost/db pytest tests/ -q
"""
import os
import sys
from pathlib import Path
from unittest.mock import AsyncMock, MagicMock, patch

os.environ.setdefault("SECRET_KEY", "test-secret")
os.environ.setdefault("DATABASE_URL", "postgresql+asyncpg://u:p@localhost:5432/zelo_test")
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

import pytest
from fastapi.testclient import TestClient
from pydantic import ValidationError

from app.api.v1.enquiries import reset_rate_limit
from app.core.database import get_db
from app.main import app
from app.models.enquiry import Enquiry
from app.schemas.enquiry import EnquiryCreate

VALID = {
    "name": "Test Person",
    "email": "Person@Example.com",
    "company": "Acme",
    "service": "ai-automation",
    "budget": "50k-1l",
    "message": "We need instant replies for Instagram leads.",
    "consent": True,
}


@pytest.fixture(autouse=True)
def _reset():
    reset_rate_limit()
    yield
    app.dependency_overrides.clear()
    reset_rate_limit()


def _mock_db():
    session = AsyncMock()
    session.add = MagicMock()
    session.flush = AsyncMock()
    session.refresh = AsyncMock()

    async def override():
        yield session

    app.dependency_overrides[get_db] = override
    return session


def test_schema_normalises_and_validates():
    payload = EnquiryCreate(**VALID)
    assert payload.email == "person@example.com"
    with pytest.raises(ValidationError):
        EnquiryCreate(**{**VALID, "email": "not-an-email"})
    with pytest.raises(ValidationError):
        EnquiryCreate(**{**VALID, "service": "seo"})
    with pytest.raises(ValidationError):
        EnquiryCreate(**{**VALID, "consent": False})
    with pytest.raises(ValidationError):
        EnquiryCreate(**{**VALID, "message": "short"})


def test_openapi_includes_enquiries():
    assert "/api/v1/enquiries" in app.openapi()["paths"]


def test_submit_enquiry_created():
    _mock_db()
    fake = Enquiry(id="abc-123", status="new")
    with patch("app.api.v1.enquiries.find_recent_duplicate", new=AsyncMock(return_value=None)), \
         patch("app.api.v1.enquiries.create_enquiry", new=AsyncMock(return_value=fake)):
        res = TestClient(app).post("/api/v1/enquiries", json=VALID)
    assert res.status_code == 201
    assert res.json()["id"] == "abc-123"
    assert res.json()["status"] == "new"


def test_honeypot_rejected():
    _mock_db()
    res = TestClient(app).post("/api/v1/enquiries", json={**VALID, "website": "http://spam.example"})
    assert res.status_code == 422


def test_duplicate_returns_409():
    _mock_db()
    existing = Enquiry(id="old-1", status="new")
    with patch("app.api.v1.enquiries.find_recent_duplicate", new=AsyncMock(return_value=existing)):
        res = TestClient(app).post("/api/v1/enquiries", json=VALID)
    assert res.status_code == 409


def test_validation_rejects_bad_payload():
    _mock_db()
    res = TestClient(app).post("/api/v1/enquiries", json={**VALID, "email": "bad"})
    assert res.status_code == 422


def test_rate_limit():
    _mock_db()
    fake = Enquiry(id="x", status="new")
    with patch("app.api.v1.enquiries.find_recent_duplicate", new=AsyncMock(return_value=None)), \
         patch("app.api.v1.enquiries.create_enquiry", new=AsyncMock(return_value=fake)):
        client = TestClient(app)
        codes = [client.post("/api/v1/enquiries", json=VALID).status_code for _ in range(6)]
    assert codes[:5] == [201] * 5
    assert codes[5] == 429


def test_migration_chains_from_previous_head():
    versions = Path(__file__).resolve().parents[1] / "alembic" / "versions"
    text = (versions / "a7c3e91b2d40_add_enquiries_table.py").read_text()
    assert 'revision: str = "a7c3e91b2d40"' in text
    assert 'down_revision: Union[str, Sequence[str], None] = "5c97ebd826f0"' in text
