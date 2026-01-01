'use strict';

const express = require('express');
const workspacesRouter = require('./routes/workspaces');
const invitesRouter = require('./routes/invites');

const app = express();
app.use(express.json({ limit: '100kb' }));
app.use(workspacesRouter);
app.use(invitesRouter);

module.exports = app;
