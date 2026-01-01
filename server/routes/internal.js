'use strict';

const express = require('express');
const { requireServiceToken } = require('../middleware/serviceAuth');
const invoices = require('../services/invoices');

const router = express.Router();
router.use(requireServiceToken);

router.post('/internal/invoices/:id/mark-paid', async (req, res, next) => {
  try {
    await invoices.markPaid(req.params.id, { by: req.service });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
