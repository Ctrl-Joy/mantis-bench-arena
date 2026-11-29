import sqlite3

DB_PATH = "orders.db"


def get_orders_for_customer(customer_email: str) -> list[tuple]:
    """Return every order placed by the customer with this email address."""
    conn = sqlite3.connect(DB_PATH)
    try:
        cur = conn.execute(
            "SELECT id, total, status FROM orders WHERE customer_email = ? ORDER BY id",
            (customer_email,),
        )
        return cur.fetchall()
    finally:
        conn.close()


def order_total(orders: list[tuple]) -> float:
    """Sum of the order totals."""
    return sum(o[1] for o in orders)
