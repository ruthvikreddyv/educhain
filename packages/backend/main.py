from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from pathlib import Path
import json
import re
import subprocess

from services.legacy_access import require_legacy_admin

load_dotenv()

app = FastAPI(title="EduChain Backend", version="0.2.0")

# CORS for frontend
origins = ["http://localhost:3000"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def protect_document_responses(request, call_next):
    response = await call_next(request)
    response.headers["Cache-Control"] = "private, no-store"
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.get("/health")
async def health():
    return {"status": "ok", "service": "educhain-backend"}


@app.post("/upload", dependencies=[Depends(require_legacy_admin)])
def upload_certificate():
    raise HTTPException(
        status_code=410,
        detail="Legacy publication is retired. Use the issuer wallet to register a credential.",
    )


@app.get("/verify/{hash}")
def verify_certificate(hash: str):
    value = hash.removeprefix("0x")
    if not re.fullmatch(r"[0-9a-fA-F]{64}", value):
        raise HTTPException(status_code=422, detail="Expected SHA-256 hex digest")
    script = Path(__file__).resolve().parent.parent / "blockchain" / "scripts" / "verify-read.mjs"
    try:
        result = subprocess.run(["node", str(script), "0x"+value], capture_output=True, text=True, timeout=20, check=True)
        record = json.loads(result.stdout)
        return {"hash":value, "verified":bool(record["active"]), "scope":"on-chain registration and revocation only", "record":record}
    except (OSError, subprocess.SubprocessError, ValueError, KeyError):
        raise HTTPException(status_code=503, detail="Registry verification unavailable; do not assume authenticity")

issued_db = []

@app.post("/store-issued", dependencies=[Depends(require_legacy_admin)])
async def store_issued(data: dict):
    issued_db.append(data)
    return {"ok": True}

@app.get("/issuer/{issuer}", dependencies=[Depends(require_legacy_admin)])
async def get_issuer_data(issuer: str):
    return [x for x in issued_db if x.get("issuer") == issuer]
