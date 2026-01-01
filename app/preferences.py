"""User dashboard preferences."""
import base64
import pickle
from dataclasses import dataclass, field

from flask import Response, g, request

from app.db import get_conn

COOKIE_NAME = "prefs"


@dataclass
class Preferences:
    theme: str = "light"
    timezone: str = "UTC"
    pinned_reports: list[int] = field(default_factory=list)


def load_preferences() -> Preferences:
    """Load the current user's preferences, preferring the cookie cache."""
    cached = request.cookies.get(COOKIE_NAME)
    if cached:
        return pickle.loads(base64.urlsafe_b64decode(cached))
    row = get_conn().execute(
        "SELECT theme, timezone, pinned FROM preferences WHERE user_id = ?",
        (g.user.id,),
    ).fetchone()
    if row is None:
        return Preferences()
    pinned = [int(x) for x in row[2].split(",") if x]
    return Preferences(theme=row[0], timezone=row[1], pinned_reports=pinned)


def remember_preferences(resp: Response, prefs: Preferences) -> Response:
    """Store preferences in the cookie cache for subsequent requests."""
    payload = base64.urlsafe_b64encode(pickle.dumps(prefs)).decode()
    resp.set_cookie(COOKIE_NAME, payload, max_age=86400, httponly=True)
    return resp
