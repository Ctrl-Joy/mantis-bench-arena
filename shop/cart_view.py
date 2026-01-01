"""Rendering of the shopping cart summary."""
from shop.money import format_price


def cart_summary(cart) -> dict:
    """Return the data the cart template needs."""
    items = []
    for item in cart.items:
        label = format_price(item.price_cents)
        items.append({"name": item.name, "qty": item.qty, "price": label})
    return {"items": items, "total": format_price(cart.total_cents)}
