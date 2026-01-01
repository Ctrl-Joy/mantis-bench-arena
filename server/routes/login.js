'use strict';

const express = require('express');
const { authenticate } = require('../auth/password');

const router = express.Router();

router.post('/login', async (req, res, next) => {
  try {
    const user = await authenticate(req.body.email, req.body.password);
    if (!user) return res.status(401).render('login', { error: 'Invalid credentials' });
    req.session.userId = user.id;
    return res.redirect('https://app.acme.com/dashboard');
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
