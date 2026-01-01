"""User dashboard preferences."""
from dataclasses import dataclass, field

from flask import g

from app.db import get_conn


@dataclass
class Preferences:
    theme: str = "light"
    timezone: str = "UTC"
    pinned_reports: list[int] = field(default_factory=list)


def load_preferences() -> Preferences:
    """Load the current user's preferences from the database."""
    row = get_conn().execute(
        "SELECT theme, timezone, pinned FROM preferences WHERE user_id = ?",
        (g.user.id,),
    ).fetchone()
    if row is None:
        return Preferences()
    pinned = [int(x) for x in row[2].split(",") if x]
    return Preferences(theme=row[0], timezone=row[1], pinned_reports=pinned)
