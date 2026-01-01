"""Deploy dashboard endpoints."""
import subprocess

from flask import Blueprint, abort, jsonify, request

from deploy.auth import require_login
from deploy.repo_tools import commit_log, current_branch

bp = Blueprint("deploy", __name__, url_prefix="/deploy")


@bp.get("/status")
@require_login
def status():
    return jsonify({"branch": current_branch()})


@bp.get("/commits")
@require_login
def commits():
    branch = request.args.get("branch", "main")
    limit = min(request.args.get("limit", 20, type=int), 100)
    try:
        return jsonify({"branch": branch, "commits": commit_log(branch, limit)})
    except subprocess.CalledProcessError:
        abort(404)
