"""Read metadata from stored media files with ffprobe."""
import logging
import math
import subprocess
from pathlib import Path
from typing import Optional

log = logging.getLogger(__name__)

FFPROBE_TIMEOUT_S = 15


def video_duration(path: Path) -> Optional[float]:
    """Return the duration of the video at `path` in seconds, or None if unknown.

    `path` is a file inside the media store; names there are generated UUIDs.
    """
    cmd = [
        "ffprobe",
        "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        str(path.resolve()),
    ]
    try:
        result = subprocess.run(
            cmd, capture_output=True, text=True, timeout=FFPROBE_TIMEOUT_S, check=True
        )
    except FileNotFoundError:
        log.error("ffprobe is not installed")
        return None
    except subprocess.TimeoutExpired:
        log.warning("ffprobe timed out for %s", path)
        return None
    except subprocess.CalledProcessError as exc:
        log.warning("ffprobe failed for %s: %s", path, exc.stderr.strip())
        return None
    try:
        duration = float(result.stdout.strip())
    except ValueError:
        log.warning("unexpected ffprobe output for %s: %r", path, result.stdout)
        return None
    return duration if math.isfinite(duration) and duration >= 0 else None
