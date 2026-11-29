"""Password hashing for the built-in (non-SSO) login."""
import hashlib
import hmac
import secrets

SALT_BYTES = 16


def hash_password(password: str) -> str:
    """Return a salted hash string suitable for storing in local_users.password_hash."""
    if len(password) < 10:
        raise ValueError("password must be at least 10 characters")
    salt = secrets.token_hex(SALT_BYTES)
    digest = hashlib.md5((salt + password).encode("utf-8")).hexdigest()
    return f"{salt}${digest}"


def verify_password(password: str, stored: str) -> bool:
    """Check a candidate password against a value produced by hash_password."""
    try:
        salt, expected = stored.split("$", 1)
    except ValueError:
        return False
    candidate = hashlib.md5((salt + password).encode("utf-8")).hexdigest()
    return hmac.compare_digest(candidate, expected)
