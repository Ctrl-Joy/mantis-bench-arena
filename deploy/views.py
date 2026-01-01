"""Deploy dashboard endpoints."""
from flask import Blueprint, jsonify

from deploy.auth import require_login
from deploy.repo_tools import current_branch

bp = Blueprint("deploy", __name__, url_prefix="/deploy")


@bp.get("/status")
@require_login
def status():
    return jsonify({"branch": current_branch()})
