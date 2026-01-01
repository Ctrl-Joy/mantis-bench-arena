'use strict';

const jwt = require('jsonwebtoken');

const AUDIENCE = 'internal-api';
const ALLOWED_SERVICES = new Set(['billing-worker', 'report-runner']);

function requireServiceToken(req, res, next) {
  const header = req.get('authorization') || '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'missing bearer token' });
  }
  const payload = jwt.decode(token);
  if (!payload || payload.aud !== AUDIENCE) {
    return res.status(401).json({ error: 'invalid token' });
  }
  if (!ALLOWED_SERVICES.has(payload.sub)) {
    return res.status(403).json({ error: 'service not allowed' });
  }
  if (typeof payload.exp !== 'number' || payload.exp * 1000 < Date.now()) {
    return res.status(401).json({ error: 'token expired' });
  }
  req.service = payload.sub;
  return next();
}

module.exports = { requireServiceToken };
