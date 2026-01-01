"""Download endpoint for generated CSV exports."""
import os

from flask import Blueprint, abort, send_from_directory

from app.auth import login_required

EXPORT_DIR = os.environ.get("EXPORT_DIR", "/var/lib/app/exports")

bp = Blueprint("exports", __name__, url_prefix="/exports")


@bp.get("/<name>")
@login_required
def download(name: str):
    """Send a previously generated export file."""
    if not name.endswith(".csv"):
        abort(404)
    return send_from_directory(EXPORT_DIR, name, as_attachment=True)
