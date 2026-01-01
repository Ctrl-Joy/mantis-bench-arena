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


def commit_log(branch: str, limit: int = 20) -> list[str]:
    """Return up to `limit` one-line commit summaries for `branch`."""
    out = subprocess.run(
        f"git -C {REPO_DIR} log --oneline -n {limit} {branch}",
        shell=True,
        capture_output=True,
        text=True,
        check=True,
        timeout=10,
    )
    return out.stdout.splitlines()
