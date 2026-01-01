"""HTTP routes for the users API."""
from flask import Blueprint, abort, jsonify, request

from app.db import get_conn
from app.users import get_user, list_users, search_users

bp = Blueprint("users", __name__, url_prefix="/users")


@bp.get("/")
def index():
    limit = min(request.args.get("limit", 50, type=int), 200)
    return jsonify([u.__dict__ for u in list_users(get_conn(), limit)])


@bp.get("/search")
def search():
    name = request.args.get("name", "").strip()
    if not name:
        abort(400)
    return jsonify([u.__dict__ for u in search_users(get_conn(), name)])


@bp.get("/<int:user_id>")
def show(user_id: int):
    user = get_user(get_conn(), user_id)
    if user is None:
        abort(404)
    return jsonify(user.__dict__)
