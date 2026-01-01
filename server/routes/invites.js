'use strict';

const crypto = require('node:crypto');
const express = require('express');
const { pool } = require('../db');
const { requireUser } = require('../middleware/auth');
const { sendInviteEmail } = require('../mailer');

const router = express.Router();
const INVITE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post('/api/workspaces/:id/invites', requireUser, async (req, res, next) => {
  try {
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    if (!EMAIL_RE.test(email) || email.length > 254) {
      return res.status(400).json({ error: 'a valid email is required' });
    }
    const { rows } = await pool.query(
      'SELECT role FROM memberships WHERE workspace_id = $1 AND user_id = $2',
      [req.params.id, req.user.id],
    );
    if (rows.length === 0 || rows[0].role !== 'admin') {
      return res.status(403).json({ error: 'only workspace admins can invite members' });
    }
    const token = crypto.randomBytes(32).toString('base64url');
    const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
    const expiresAt = new Date(Date.now() + INVITE_TTL_MS);
    await pool.query(
      'INSERT INTO invites (workspace_id, email, token_hash, invited_by, expires_at) VALUES ($1, $2, $3, $4, $5)',
      [req.params.id, email, tokenHash, req.user.id, expiresAt],
    );
    await sendInviteEmail(email, token);
    return res.status(201).json({ email, expiresAt: expiresAt.toISOString() });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
