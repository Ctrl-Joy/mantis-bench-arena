'use strict';

/**
 * @typedef {{ id: string, total: number, status: string }} Invoice  total in dollars, e.g. 30.3
 * @typedef {{ invoiceId: string, amount: number }} Payment          amount in dollars, e.g. 10.1
 */

/**
 * Update the invoice status from the payments recorded against it.
 * @param {Invoice} invoice
 * @param {Payment[]} payments
 * @returns {Invoice}
 */
function settleInvoice(invoice, payments) {
  const paid = payments
    .filter((p) => p.invoiceId === invoice.id)
    .reduce((sum, p) => sum + p.amount, 0);

  let status;
  if (paid === invoice.total) {
    status = 'paid';
  } else if (paid > invoice.total) {
    status = 'overpaid';
  } else {
    status = paid > 0 ? 'partially_paid' : 'open';
  }
  return { ...invoice, status };
}

module.exports = { settleInvoice };
