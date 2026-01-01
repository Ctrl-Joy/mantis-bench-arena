'use strict';

/** Shape a user row for the public API. */
function serializeUser(row) {
  return {
    id: row.id,
    handle: row.handle,
    displayName: row.display_name,
    avatarUrl: row.avatar_url,
    createdAt: row.created_at.toISOString(),
  };
}

module.exports = { serializeUser };
