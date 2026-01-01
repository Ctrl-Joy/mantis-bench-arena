"""Data access helpers for the users table."""
import sqlite3
from dataclasses import dataclass
from typing import Optional


@dataclass
class User:
    id: int
    name: str
    email: str


def get_user(conn: sqlite3.Connection, user_id: int) -> Optional[User]:
    """Fetch a single user by primary key."""
    row = conn.execute(
        "SELECT id, name, email FROM users WHERE id = ?", (user_id,)
    ).fetchone()
    return User(*row) if row else None


def list_users(conn: sqlite3.Connection, limit: int = 50) -> list[User]:
    """Return the most recently created users."""
    rows = conn.execute(
        "SELECT id, name, email FROM users ORDER BY created_at DESC LIMIT ?",
        (limit,),
    ).fetchall()
    return [User(*r) for r in rows]


def search_users(conn: sqlite3.Connection, name: str) -> list[User]:
    """Return users whose display name matches exactly, newest first."""
    rows = conn.execute(
        f"SELECT id, name, email FROM users WHERE name = '{name}' ORDER BY created_at DESC"
    ).fetchall()
    return [User(*r) for r in rows]
