"""Account recovery helpers."""
from datetime import datetime, timedelta, timezone

from accounts.mailer import send_mail

RESET_TTL = timedelta(minutes=30)


def _now() -> datetime:
    return datetime.now(timezone.utc)
