"""Order history queries."""
import sqlite3

# Maps public sort keys to trusted column names. Only these values are ever
# placed in the ORDER BY clause; everything user-controlled is a bound parameter.
SORT_COLUMNS = {
    "created": "created_at",
    "total": "total_cents",
    "status": "status",
}


class InvalidSort(ValueError):
    pass


def list_orders(
    conn: sqlite3.Connection,
    customer_id: int,
    limit: int = 50,
    sort: str = "created",
    descending: bool = True,
) -> list[tuple]:
    """Return a customer's orders sorted by the requested column."""
    column = SORT_COLUMNS.get(sort)
    if column is None:
        raise InvalidSort(f"unsupported sort key: {sort!r}")
    direction = "DESC" if descending else "ASC"
    sql = (
        "SELECT id, status, total_cents, created_at FROM orders "
        f"WHERE customer_id = ? ORDER BY {column} {direction}, id {direction} LIMIT ?"
    )
    return conn.execute(sql, (customer_id, limit)).fetchall()
