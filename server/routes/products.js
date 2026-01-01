'use strict';

const express = require('express');
const catalog = require('../services/catalog');

const router = express.Router();

// GET /api/products
router.get('/api/products', async (req, res, next) => {
  try {
    const products = await catalog.listActive();
    res.json({ items: products });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
