'use strict';

const express = require('express');

const router = express.Router();
const MAX_BYTES = 5 * 1024 * 1024;

router.get('/api/image-proxy', async (req, res, next) => {
  const src = req.query.src;
  if (typeof src !== 'string' || !/^https?:\/\//i.test(src)) {
    return res.status(400).json({ error: 'src must be an absolute http(s) URL' });
  }
  try {
    const upstream = await fetch(src, { redirect: 'follow' });
    if (!upstream.ok) {
      return res.status(502).json({ error: `upstream returned ${upstream.status}` });
    }
    const type = upstream.headers.get('content-type') || '';
    if (!/^image\/(png|jpeg|gif|webp)$/.test(type)) {
      return res.status(415).json({ error: 'not a supported image type' });
    }
    if (Number(upstream.headers.get('content-length') || 0) > MAX_BYTES) {
      return res.status(413).json({ error: 'image too large' });
    }
    const body = Buffer.from(await upstream.arrayBuffer());
    if (body.length > MAX_BYTES) {
      return res.status(413).json({ error: 'image too large' });
    }
    res.set('Content-Type', type);
    res.set('X-Content-Type-Options', 'nosniff');
    res.set('Cache-Control', 'public, max-age=86400');
    return res.send(body);
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
