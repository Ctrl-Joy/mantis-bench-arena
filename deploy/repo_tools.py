"""Small helpers around the checked-out deploy repository."""
import subprocess
from pathlib import Path

REPO_DIR = Path("/srv/deploy/repo")


def current_branch() -> str:
    """Return the branch currently checked out in the deploy repo."""
    out = subprocess.run(
        ["git", "-C", str(REPO_DIR), "rev-parse", "--abbrev-ref", "HEAD"],
        capture_output=True,
        text=True,
        check=True,
        timeout=10,
    )
    return out.stdout.strip()
