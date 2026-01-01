"""CSV export of orders for the finance team."""
import csv
import io
import sqlite3
from datetime import date


def export_orders(conn: sqlite3.Connection, since: date) -> str:
    """Return a CSV document with every order created on or after `since`."""
    orders = conn.execute(
        "SELECT id, customer_id, total_cents, created_at FROM orders "
        "WHERE created_at >= ? ORDER BY created_at",
        (since.isoformat(),),
    ).fetchall()
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(["order_id", "customer_id", "customer", "total", "created_at"])
    for order_id, customer_id, total_cents, created_at in orders:
        customer = conn.execute(
            "SELECT name FROM customers WHERE id = ?", (customer_id,)
        ).fetchone()
        name = customer[0] if customer else ""
        writer.writerow(
            [order_id, customer_id, name, f"{total_cents / 100:.2f}", created_at]
        )
    return buf.getvalue()
