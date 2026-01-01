"""Order history queries."""
import sqlite3


def list_orders(conn: sqlite3.Connection, customer_id: int, limit: int = 50) -> list[tuple]:
    """Return a customer's orders, newest first."""
    return conn.execute(
        "SELECT id, status, total_cents, created_at FROM orders "
        "WHERE customer_id = ? ORDER BY created_at DESC LIMIT ?",
        (customer_id, limit),
    ).fetchall()
