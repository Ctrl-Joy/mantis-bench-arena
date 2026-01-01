'use strict';

const nodemailer = require('nodemailer');

const transport = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
});

async function sendWelcomeEmail(user) {
  await transport.sendMail({
    from: 'Acme <hello@acme.test>',
    to: user.email,
    subject: 'Welcome to Acme',
    text: `Hi ${user.name}, thanks for signing up!`,
  });
}

module.exports = { sendWelcomeEmail };
