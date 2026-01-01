'use strict';

const express = require('express');
const workspacesRouter = require('./routes/workspaces');

const app = express();
app.use(express.json({ limit: '100kb' }));
app.use(workspacesRouter);

module.exports = app;
