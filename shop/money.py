"""Money formatting helpers."""
from decimal import ROUND_HALF_UP, Decimal

SYMBOLS = {"USD": "$", "EUR": "€", "GBP": "£"}


def format_price(amount: Decimal, currency: str = "USD") -> str:
    """Format a decimal amount in major units, e.g. Decimal("19.99") -> "$19.99"."""
    try:
        symbol = SYMBOLS[currency]
    except KeyError:
        raise ValueError(f"unsupported currency {currency!r}") from None
    quantized = Decimal(amount).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
    return f"{symbol}{quantized:,}"


def parse_cents(text: str) -> int:
    """Parse a user-entered price such as "19.99" or "$1,250" into cents."""
    cleaned = text.strip().lstrip("$").replace(",", "")
    whole, _, frac = cleaned.partition(".")
    if not whole.isdigit() or (frac and not (frac.isdigit() and len(frac) <= 2)):
        raise ValueError(f"invalid price: {text!r}")
    return int(whole) * 100 + int(frac.ljust(2, "0") or 0)
