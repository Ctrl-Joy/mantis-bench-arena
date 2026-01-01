"""Money formatting helpers."""


def format_price(cents: int) -> str:
    """Format an integer amount of US cents, e.g. 1999 -> "$19.99"."""
    return f"${cents / 100:,.2f}"


def parse_cents(text: str) -> int:
    """Parse a user-entered price such as "19.99" or "$1,250" into cents."""
    cleaned = text.strip().lstrip("$").replace(",", "")
    whole, _, frac = cleaned.partition(".")
    if not whole.isdigit() or (frac and not (frac.isdigit() and len(frac) <= 2)):
        raise ValueError(f"invalid price: {text!r}")
    return int(whole) * 100 + int(frac.ljust(2, "0") or 0)
