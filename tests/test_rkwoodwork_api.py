"""Backend API tests for R.K. Woodwork landing page.

Covers:
- Health: GET /api/
- Lead capture: POST /api/leads (valid, invalid email)
- Admin list: GET /api/leads (missing/wrong/correct password, no _id)
- AI Design Ideas: POST /api/ai/design-ideas (schema + lead persistence)
"""
import os
import time
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")
if not BASE_URL:
    # Read from frontend/.env directly as fallback
    from pathlib import Path
    env_path = Path("/app/frontend/.env")
    if env_path.exists():
        for line in env_path.read_text().splitlines():
            if line.startswith("REACT_APP_BACKEND_URL="):
                BASE_URL = line.split("=", 1)[1].strip().strip('"').rstrip("/")
                break

ADMIN_PASSWORD = "rkwoodwork2025"
API = f"{BASE_URL}/api"


@pytest.fixture(scope="session")
def http():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ----- Health -----
def test_root_ok(http):
    r = http.get(f"{API}/", timeout=15)
    assert r.status_code == 200
    body = r.json()
    assert body.get("status") == "ok"


# ----- Lead creation -----
def test_create_lead_valid(http):
    payload = {
        "name": f"TEST_User_{uuid.uuid4().hex[:6]}",
        "phone": "+61400000111",
        "email": f"test_{uuid.uuid4().hex[:6]}@example.com",
        "source": "hero",
        "project_type": "Kitchen",
        "message": "Test lead from pytest"
    }
    r = http.post(f"{API}/leads", json=payload, timeout=20)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["name"] == payload["name"]
    assert data["email"] == payload["email"]
    assert data["phone"] == payload["phone"]
    assert data["source"] == "hero"
    assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
    assert "created_at" in data
    assert "_id" not in data


def test_create_lead_invalid_email(http):
    payload = {
        "name": "TEST_Invalid",
        "phone": "+61400000222",
        "email": "not-an-email",
        "source": "hero"
    }
    r = http.post(f"{API}/leads", json=payload, timeout=15)
    assert r.status_code == 422


# ----- Admin list -----
def test_list_leads_no_password(http):
    r = requests.get(f"{API}/leads", timeout=15)
    assert r.status_code == 401


def test_list_leads_wrong_password(http):
    r = requests.get(f"{API}/leads", headers={"x-admin-password": "wrong"}, timeout=15)
    assert r.status_code == 401


def test_list_leads_correct_password_and_no_objectid(http):
    # Ensure at least one lead exists
    http.post(f"{API}/leads", json={
        "name": "TEST_AdminCheck",
        "phone": "+61400000333",
        "email": f"adm_{uuid.uuid4().hex[:6]}@example.com",
        "source": "final-cta"
    }, timeout=20)

    r = requests.get(f"{API}/leads", headers={"x-admin-password": ADMIN_PASSWORD}, timeout=20)
    assert r.status_code == 200
    rows = r.json()
    assert isinstance(rows, list)
    assert len(rows) >= 1
    # No mongodb _id should leak
    for row in rows:
        assert "_id" not in row
        assert "id" in row
        assert "email" in row
        assert "created_at" in row
    # Sorted newest-first
    timestamps = [row["created_at"] for row in rows]
    assert timestamps == sorted(timestamps, reverse=True)


# ----- AI Design Ideas -----
def test_ai_design_ideas_schema_and_lead_creation(http):
    name = f"TEST_AI_{uuid.uuid4().hex[:6]}"
    email = f"ai_{uuid.uuid4().hex[:6]}@example.com"
    payload = {
        "description": "Walnut U-shape kitchen with brass inlays, integrated appliances, butler's pantry.",
        "project_type": "Kitchen",
        "name": name,
        "phone": "+61400000444",
        "email": email
    }
    r = http.post(f"{API}/ai/design-ideas", json=payload, timeout=120)
    assert r.status_code == 200, f"AI endpoint failed: {r.status_code} {r.text[:400]}"
    data = r.json()
    assert "styles" in data and isinstance(data["styles"], list) and len(data["styles"]) >= 1
    assert "materials" in data and isinstance(data["materials"], list)
    assert "finishes" in data and isinstance(data["finishes"], list)
    assert "estimate_aud" in data and isinstance(data["estimate_aud"], dict)
    for k in ("low", "high", "notes"):
        assert k in data["estimate_aud"]
    assert "next_steps" in data and isinstance(data["next_steps"], str)

    # Lead should have been recorded with source=ai-studio
    # Give DB a moment
    time.sleep(0.5)
    rr = requests.get(f"{API}/leads", headers={"x-admin-password": ADMIN_PASSWORD}, timeout=20)
    assert rr.status_code == 200
    leads = rr.json()
    match = [lead for lead in leads if lead.get("email") == email]
    assert match, "AI Studio did not persist lead"
    assert match[0]["source"] == "ai-studio"
    assert match[0]["name"] == name
