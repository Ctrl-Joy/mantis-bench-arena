"""Rendering of invoice line items."""
from shop.money import format_price


def invoice_lines(invoice) -> list[dict]:
    """Return display rows for every line on the invoice."""
    return [
        {"description": line.description, "amount": format_price(line.cents)}
        for line in invoice.lines
    ]
