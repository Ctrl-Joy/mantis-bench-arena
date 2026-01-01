'use strict';

const express = require('express');
const postsRouter = require('./routes/posts');

const app = express();
app.use(express.json());
app.use(postsRouter);

module.exports = app;
