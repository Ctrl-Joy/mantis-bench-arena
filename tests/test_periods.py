from datetime import date

from billing.periods import next_invoice_date, period_end


def test_period_end_february_leap_year():
    assert period_end(date(2028, 2, 10)) == date(2028, 2, 29)


def test_period_end_thirty_day_month():
    assert period_end(date(2026, 4, 1)) == date(2026, 4, 30)


def test_next_invoice_date():
    assert next_invoice_date(date(2026, 6, 15)) == date(2026, 7, 1)
