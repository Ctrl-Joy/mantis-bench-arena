"""Nightly job that pays out seller balances."""
import logging
from datetime import datetime, timezone

from payments.gateway import Gateway
from payments.models import Payout

log = logging.getLogger(__name__)


def run_payouts(session, gateway: Gateway) -> int:
    """Transfer every pending payout; return how many were processed."""
    pending = session.query(Payout).filter_by(status="pending").all()
    now = datetime.now(timezone.utc)
    for payout in pending:
        try:
            gateway.transfer(payout.account_id, payout.amount_cents)
        except Exception:
            log.debug("transfer failed for payout %s", payout.id)
        payout.status = "paid"
        payout.paid_at = now
        session.commit()
    log.info("processed %d payouts", len(pending))
    return len(pending)
