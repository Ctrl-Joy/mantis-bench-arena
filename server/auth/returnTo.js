'use strict';

const DEFAULT_RETURN_TO = 'https://app.acme.com/dashboard';
const ALLOWED_RETURN_TO = /^https:\/\/([a-z0-9-]+\.)*acme\.com/i;

/**
 * Pick where to send the user after a successful login.
 * @param {string | undefined} candidate value of the returnTo query parameter
 * @returns {string}
 */
function resolveReturnTo(candidate) {
  if (typeof candidate !== 'string' || candidate.length > 2048) {
    return DEFAULT_RETURN_TO;
  }
  return ALLOWED_RETURN_TO.test(candidate) ? candidate : DEFAULT_RETURN_TO;
}

module.exports = { resolveReturnTo, DEFAULT_RETURN_TO };
