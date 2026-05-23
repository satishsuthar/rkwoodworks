from fastapi import FastAPI, APIRouter, HTTPException, Header, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import json
import logging
import uuid
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="RK Woodwork API")
api_router = APIRouter(prefix="/api")

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

EMERGENT_LLM_KEY = os.environ.get("EMERGENT_LLM_KEY", "")
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "rkwoodwork2025")


# ---------- Models ----------
class LeadCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    phone: str = Field(..., min_length=4, max_length=40)
    email: EmailStr
    project_type: Optional[str] = None
    message: Optional[str] = None
    source: Optional[str] = "website"  # hero | floating | ai-studio | final-cta


class Lead(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: EmailStr
    project_type: Optional[str] = None
    message: Optional[str] = None
    source: Optional[str] = "website"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = "new"


class DesignIdeaRequest(BaseModel):
    description: str = Field(..., min_length=5, max_length=2000)
    project_type: Optional[str] = None
    # optional lead info captured before generation
    name: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[EmailStr] = None


class DesignIdeaResponse(BaseModel):
    styles: list
    materials: list
    finishes: list
    estimate_aud: dict  # {low, high, notes}
    next_steps: str


# ---------- Helpers ----------
async def notify_business(lead: dict):
    """Stub notifier. If RESEND_API_KEY / TWILIO creds exist, will dispatch.
    Otherwise silently logs. Keeps DB the source of truth."""
    notify_email = os.environ.get("NOTIFY_EMAIL", "")
    resend_key = os.environ.get("RESEND_API_KEY", "")
    twilio_sid = os.environ.get("TWILIO_ACCOUNT_SID", "")
    twilio_token = os.environ.get("TWILIO_AUTH_TOKEN", "")
    twilio_from = os.environ.get("TWILIO_FROM_NUMBER", "")
    notify_phone = os.environ.get("NOTIFY_PHONE", "")

    # Email via Resend (only if key present)
    if resend_key and notify_email:
        try:
            import requests
            requests.post(
                "https://api.resend.com/emails",
                headers={"Authorization": f"Bearer {resend_key}", "Content-Type": "application/json"},
                json={
                    "from": "RK Woodwork <leads@rkwoodwork.com.au>",
                    "to": [notify_email],
                    "subject": f"New lead: {lead.get('name')} ({lead.get('source')})",
                    "text": json.dumps({k: v for k, v in lead.items() if k != "_id"}, default=str, indent=2),
                },
                timeout=10,
            )
        except Exception as e:
            logger.warning(f"Resend notify failed: {e}")

    # SMS via Twilio
    if twilio_sid and twilio_token and twilio_from and notify_phone:
        try:
            import requests
            requests.post(
                f"https://api.twilio.com/2010-04-01/Accounts/{twilio_sid}/Messages.json",
                data={
                    "From": twilio_from,
                    "To": notify_phone,
                    "Body": f"New RK Woodwork lead: {lead.get('name')} | {lead.get('phone')} | {lead.get('email')} | src:{lead.get('source')}",
                },
                auth=(twilio_sid, twilio_token),
                timeout=10,
            )
        except Exception as e:
            logger.warning(f"Twilio notify failed: {e}")


def verify_admin(x_admin_password: Optional[str] = Header(default=None)):
    if not x_admin_password or x_admin_password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Unauthorized")
    return True


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "RK Woodwork API", "status": "ok"}


@api_router.post("/leads", response_model=Lead)
async def create_lead(payload: LeadCreate):
    lead = Lead(**payload.model_dump())
    doc = lead.model_dump()
    doc["created_at"] = doc["created_at"].isoformat()
    await db.leads.insert_one(doc)
    # fire-and-forget notify (sync, fast). Errors are swallowed inside.
    await notify_business(doc)
    return lead


@api_router.get("/leads", dependencies=[Depends(verify_admin)])
async def list_leads():
    rows = await db.leads.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return rows


@api_router.post("/ai/design-ideas", response_model=DesignIdeaResponse)
async def ai_design_ideas(req: DesignIdeaRequest):
    if not EMERGENT_LLM_KEY:
        raise HTTPException(500, "AI key not configured")

    # If lead info present, capture it
    if req.email and req.phone and req.name:
        lead_doc = Lead(
            name=req.name,
            phone=req.phone,
            email=req.email,
            project_type=req.project_type,
            message=f"AI Studio brief: {req.description}",
            source="ai-studio",
        ).model_dump()
        lead_doc["created_at"] = lead_doc["created_at"].isoformat()
        try:
            await db.leads.insert_one(lead_doc)
            await notify_business(lead_doc)
        except Exception as e:
            logger.warning(f"AI lead save failed: {e}")

    from emergentintegrations.llm.chat import LlmChat, UserMessage

    system = (
        "You are the senior design consultant at R.K. Woodwork Co., a premium custom "
        "cabinetry and bespoke furniture atelier in Keysborough, Victoria, Australia. "
        "Given a client's brief, respond with ONLY a valid JSON object (no markdown, no prose) "
        "with this exact schema: "
        "{\"styles\":[{\"name\":string,\"description\":string}], "
        "\"materials\":[string], \"finishes\":[string], "
        "\"estimate_aud\":{\"low\":number,\"high\":number,\"notes\":string}, "
        "\"next_steps\":string}. "
        "Provide 3 distinct style directions. Estimates should be realistic AUD price bands "
        "for Australian premium bespoke joinery (e.g. kitchens 28000-95000, wardrobes 6000-22000, "
        "dining tables 3500-12000, vanities 2800-9000, antique restoration 800-6500). "
        "Always end notes with: 'Final quote provided after in-home consult.'"
    )

    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=f"design-{uuid.uuid4().hex[:12]}",
        system_message=system,
    ).with_model("anthropic", "claude-sonnet-4-5-20250929")

    user_text = f"Project type: {req.project_type or 'Not specified'}\nBrief: {req.description}"
    reply = None
    last_err = None
    for attempt in range(2):
        try:
            reply = await chat.send_message(UserMessage(text=user_text))
            break
        except Exception as e:
            last_err = e
            logger.warning(f"LLM attempt {attempt + 1} failed: {e}")
    if reply is None:
        logger.error(f"LLM call failed after retry: {last_err}")
        raise HTTPException(502, "AI service temporarily unavailable")

    # Extract JSON from reply
    text = reply.strip()
    if text.startswith("```"):
        text = text.strip("`")
        if text.lower().startswith("json"):
            text = text[4:]
    # find first { and last }
    start = text.find("{")
    end = text.rfind("}")
    if start == -1 or end == -1:
        raise HTTPException(502, "AI returned malformed response")
    try:
        data = json.loads(text[start:end + 1])
    except json.JSONDecodeError as e:
        logger.error(f"JSON parse failed: {e} | raw: {text[:500]}")
        raise HTTPException(502, "AI returned malformed JSON")

    # Defensive defaults
    data.setdefault("styles", [])
    data.setdefault("materials", [])
    data.setdefault("finishes", [])
    data.setdefault("estimate_aud", {"low": 0, "high": 0, "notes": ""})
    data.setdefault("next_steps", "Book a free consult to refine your design.")
    return DesignIdeaResponse(**data)


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
