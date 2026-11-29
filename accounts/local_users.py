"""Storage for users of the built-in login."""
import sqlite3
from typing import Optional

from accounts.passwords import hash_password, verify_password


def create_user(conn: sqlite3.Connection, email: str, password: str) -> int:
    """Create a local user and return its id."""
    cur = conn.execute(
        "INSERT INTO local_users (email, password_hash) VALUES (?, ?)",
        (email.strip().lower(), hash_password(password)),
    )
    conn.commit()
    return cur.lastrowid


def authenticate(conn: sqlite3.Connection, email: str, password: str) -> Optional[int]:
    """Return the user id when the credentials are valid, otherwise None."""
    row = conn.execute(
        "SELECT id, password_hash FROM local_users WHERE email = ?",
        (email.strip().lower(),),
    ).fetchone()
    if row is None or not verify_password(password, row[1]):
        return None
    return row[0]
