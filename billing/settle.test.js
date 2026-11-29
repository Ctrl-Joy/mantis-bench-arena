'use strict';

const { settleInvoice } = require('./settle');

test('single full payment marks the invoice paid', () => {
  const inv = { id: 'i1', total: 50, status: 'open' };
  expect(settleInvoice(inv, [{ invoiceId: 'i1', amount: 50 }]).status).toBe('paid');
});

test('partial payment', () => {
  const inv = { id: 'i1', total: 50, status: 'open' };
  expect(settleInvoice(inv, [{ invoiceId: 'i1', amount: 20 }]).status).toBe('partially_paid');
});

test('ignores payments for other invoices', () => {
  const inv = { id: 'i1', total: 50, status: 'open' };
  expect(settleInvoice(inv, [{ invoiceId: 'i2', amount: 50 }]).status).toBe('open');
});
