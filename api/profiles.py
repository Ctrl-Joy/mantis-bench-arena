"""Profile endpoints."""
import hashlib

import httpx
import requests
from fastapi import APIRouter, HTTPException

from api.deps import get_user_or_404

router = APIRouter(prefix="/users")
http = httpx.AsyncClient(timeout=5.0)


@router.get("/{user_id}/github")
async def github_profile(user_id: int) -> dict:
    """Return the public GitHub profile linked to the user, if any."""
    user = await get_user_or_404(user_id)
    if not user.github_login:
        raise HTTPException(status_code=404, detail="no linked GitHub account")
    resp = await http.get(f"https://api.github.com/users/{user.github_login}")
    resp.raise_for_status()
    data = resp.json()
    return {"name": data.get("name"), "avatar": data.get("avatar_url")}


@router.get("/{user_id}/gravatar")
async def gravatar_profile(user_id: int) -> dict:
    """Return the public Gravatar profile for the user's email address."""
    user = await get_user_or_404(user_id)
    email_hash = hashlib.sha256(user.email.strip().lower().encode()).hexdigest()
    resp = requests.get(f"https://en.gravatar.com/{email_hash}.json", timeout=5)
    if resp.status_code == 404:
        raise HTTPException(status_code=404, detail="no Gravatar profile")
    resp.raise_for_status()
    entries = resp.json().get("entry") or []
    if not entries:
        raise HTTPException(status_code=404, detail="no Gravatar profile")
    entry = entries[0]
    return {"name": entry.get("displayName"), "avatar": entry.get("thumbnailUrl")}
