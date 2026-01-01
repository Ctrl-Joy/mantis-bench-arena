'use strict';

const express = require('express');
const catalog = require('../services/catalog');

const router = express.Router();
const DEFAULT_PER_PAGE = 20;
const MAX_PER_PAGE = 100;

// GET /api/products?page=1&perPage=20   (page is 1-based)
router.get('/api/products', async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const perPage = Math.min(
      MAX_PER_PAGE,
      Math.max(1, parseInt(req.query.perPage, 10) || DEFAULT_PER_PAGE),
    );
    const products = await catalog.listActive();
    const offset = page * perPage;
    res.json({
      items: products.slice(offset, offset + perPage),
      page,
      perPage,
      total: products.length,
      totalPages: Math.ceil(products.length / perPage),
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
