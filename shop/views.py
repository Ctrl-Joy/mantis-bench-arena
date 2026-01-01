"""Customer-facing order endpoints."""
from flask import Blueprint, g, jsonify, request

from shop.db import get_conn
from shop.orders import list_orders

bp = Blueprint("orders", __name__)


@bp.get("/orders")
def orders():
    limit = max(1, min(request.args.get("limit", 50, type=int), 200))
    return jsonify(list_orders(get_conn(), g.user.id, limit))
