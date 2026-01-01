"""In-memory user repository used by the auth service."""
from dataclasses import dataclass


class UserNotFound(Exception):
    pass


@dataclass
class User:
    id: int
    email: str
    password_hash: str
    disabled: bool = False


class UserRepository:
    def __init__(self) -> None:
        self._by_email: dict[str, User] = {}

    def add(self, user: User) -> None:
        self._by_email[user.email] = user

    def find_by_email(self, email: str) -> User:
        """Return the user with this email or raise UserNotFound."""
        try:
            return self._by_email[email]
        except KeyError:
            raise UserNotFound(email) from None
