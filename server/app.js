'use strict';

const express = require('express');
const postsRouter = require('./routes/posts');
const imageProxyRouter = require('./routes/imageProxy');

const app = express();
app.use(express.json());
app.use(postsRouter);
app.use(imageProxyRouter);

module.exports = app;
