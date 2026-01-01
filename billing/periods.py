"""Billing period calculations."""
from datetime import date, timedelta

TRIAL_DAYS = 14


def trial_end(signup: date) -> date:
    """Last day of the free trial."""
    return signup + timedelta(days=TRIAL_DAYS)


def in_trial(signup: date, today: date) -> bool:
    """Whether the account is still inside its free trial on `today`."""
    return signup <= today <= trial_end(signup)


def period_end(day_in_period: date) -> date:
    """Last calendar day of the month containing `day_in_period`."""
    first_of_next = date(day_in_period.year, day_in_period.month + 1, 1)
    return first_of_next - timedelta(days=1)


def next_invoice_date(current_period_day: date) -> date:
    """Invoices are issued the day after the period ends."""
    return period_end(current_period_day) + timedelta(days=1)
