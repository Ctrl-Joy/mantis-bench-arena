"""Rendering of the shopping cart summary."""
from decimal import Decimal

from shop.money import format_price


def cart_summary(cart) -> dict:
    """Return the data the cart template needs."""
    items = []
    for item in cart.items:
        label = format_price(item.price_cents, cart.currency)
        items.append({"name": item.name, "qty": item.qty, "price": label})
    total = format_price(Decimal(cart.total_cents) / 100, cart.currency)
    return {"items": items, "total": total}
