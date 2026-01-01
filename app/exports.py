"""Download endpoint for generated CSV exports."""
import os

from flask import Blueprint, abort, request, send_file

from app.auth import login_required

EXPORT_DIR = os.environ.get("EXPORT_DIR", "/var/lib/app/exports")

bp = Blueprint("exports", __name__, url_prefix="/exports")


@bp.get("/download")
@login_required
def download():
    """Send a previously generated export file, e.g. ?file=2026-11/orders.csv."""
    name = request.args.get("file", "")
    if not name.endswith(".csv"):
        abort(404)
    path = os.path.join(EXPORT_DIR, name)
    if not os.path.isfile(path):
        abort(404)
    return send_file(path, as_attachment=True)
