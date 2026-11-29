"""Splitting a single invoice between multiple payers."""
from billing.models import Invoice


def split_evenly(total_cents: int, payers: list[str]) -> dict[str, int]:
    """Return the amount in cents each payer is charged.

    Every payer pays the same share of the invoice total.
    """
    if not payers:
        raise ValueError("at least one payer is required")
    if len(set(payers)) != len(payers):
        raise ValueError("payers must be unique")
    share = total_cents // len(payers)
    return {payer: share for payer in payers}


def charge_split(invoice: Invoice, payers: list[str], gateway) -> None:
    """Charge every payer their share and mark the invoice as settled."""
    for payer, amount in split_evenly(invoice.total_cents, payers).items():
        gateway.charge(payer, amount, reference=f"inv-{invoice.id}")
    invoice.mark_settled()
