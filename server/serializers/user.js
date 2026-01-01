'use strict';

/** Shape a user row for the public API. */
function serializeUser(row) {
  return {
    id: row.id,
    handle: row.handle,
    display_name: row.display_name,
    avatar_url: row.avatar_url,
    created_at: row.created_at.toISOString(),
  };
}

module.exports = { serializeUser };
