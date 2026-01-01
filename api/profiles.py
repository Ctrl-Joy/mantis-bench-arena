"""Profile endpoints."""
import httpx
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
