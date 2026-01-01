"""Handling of newly uploaded media."""
import uuid
from pathlib import Path

from media.probe import video_duration

MEDIA_ROOT = Path("/var/lib/app/media")
ALLOWED_EXTENSIONS = {"jpg", "png", "gif", "mp4", "mov", "webm"}
VIDEO_EXTENSIONS = {"mp4", "mov", "webm"}


def store_upload(stream, extension: str) -> dict:
    """Persist an uploaded stream under a generated name and return its record."""
    if extension not in ALLOWED_EXTENSIONS:
        raise ValueError(f"unsupported file type: {extension!r}")
    name = f"{uuid.uuid4().hex}.{extension}"
    dest = MEDIA_ROOT / name
    with dest.open("wb") as fh:
        for chunk in iter(lambda: stream.read(1 << 16), b""):
            fh.write(chunk)
    record = {"name": name, "size": dest.stat().st_size}
    if extension in VIDEO_EXTENSIONS:
        record["duration_s"] = video_duration(dest)
    return record
