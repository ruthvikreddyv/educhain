"""Server-only access to the legacy certificate publication endpoints."""
import os
from secrets import compare_digest

from fastapi import Header, HTTPException


def require_legacy_admin(authorization: str = Header(default="")) -> None:
    token = os.getenv("EDUCHAIN_LEGACY_ADMIN_TOKEN", "")
    if len(token) < 32:
        raise HTTPException(503, "Legacy publication is disabled")
    if not compare_digest(authorization.encode(), f"Bearer {token}".encode()):
        raise HTTPException(401, "Authorization required", headers={"WWW-Authenticate": "Bearer"})
