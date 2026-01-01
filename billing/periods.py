"""Billing period calculations."""
from datetime import date, timedelta

TRIAL_DAYS = 14


def trial_end(signup: date) -> date:
    """Last day of the free trial."""
    return signup + timedelta(days=TRIAL_DAYS)


def in_trial(signup: date, today: date) -> bool:
    """Whether the account is still inside its free trial on `today`."""
    return signup <= today <= trial_end(signup)
