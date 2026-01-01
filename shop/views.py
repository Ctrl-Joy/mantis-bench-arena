"""Customer-facing order endpoints."""
from flask import Blueprint, abort, g, jsonify, request

from shop.db import get_conn
from shop.orders import InvalidSort, list_orders

bp = Blueprint("orders", __name__)


@bp.get("/orders")
def orders():
    limit = max(1, min(request.args.get("limit", 50, type=int), 200))
    sort = request.args.get("sort", "created")
    order = request.args.get("order", "desc").lower()
    if order not in ("asc", "desc"):
        abort(400, description="order must be asc or desc")
    try:
        rows = list_orders(get_conn(), g.user.id, limit, sort, descending=(order == "desc"))
    except InvalidSort as exc:
        abort(400, description=str(exc))
    return jsonify(rows)
