"""Rendering of invoice line items."""
from decimal import Decimal

from shop.money import format_price


def invoice_lines(invoice) -> list[dict]:
    """Return display rows for every line on the invoice."""
    return [
        {
            "description": line.description,
            "amount": format_price(Decimal(line.cents) / 100, invoice.currency),
        }
        for line in invoice.lines
    ]
