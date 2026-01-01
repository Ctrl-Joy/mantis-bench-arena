"""Credential checks for the login endpoint."""
from accounts.passwords import check_password
from accounts.repository import User, UserNotFound, UserRepository


class InvalidCredentials(Exception):
    pass


def login(repo: UserRepository, email: str, password: str) -> User:
    """Return the user for valid credentials, else raise InvalidCredentials."""
    try:
        user = repo.find_by_email(email)
    except UserNotFound:
        raise InvalidCredentials() from None
    if not check_password(password, user.password_hash):
        raise InvalidCredentials()
    return user
