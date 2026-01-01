'use strict';

const express = require('express');
const session = require('express-session');
const { cors } = require('./cors');
const accountRouter = require('./routes/account');

const app = express();
app.use(cors);
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, secure: true, sameSite: 'none' },
}));
app.use('/api/account', accountRouter);

module.exports = app;
