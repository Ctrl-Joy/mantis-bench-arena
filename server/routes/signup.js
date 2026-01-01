'use strict';

const express = require('express');
const bcrypt = require('bcrypt');
const users = require('../db/users');
const { sendWelcomeEmail } = require('../mailer');

const router = express.Router();

router.post('/signup', async (req, res, next) => {
  try {
    const { email, name, password } = req.body || {};
    if (!email || !name || !password || password.length < 10) {
      return res.status(400).json({ error: 'invalid signup data' });
    }
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await users.create({ email: email.toLowerCase(), name, passwordHash });
    sendWelcomeEmail(user);
    return res.status(201).json({ id: user.id });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
