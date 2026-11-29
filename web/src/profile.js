// Profile page header.

export async function loadProfile(userId) {
  const res = await fetch(`/api/users/${encodeURIComponent(userId)}`);
  if (!res.ok) throw new Error(`failed to load user ${userId}: ${res.status}`);
  return res.json();
}

export async function renderProfileHeader(root, userId) {
  const user = await loadProfile(userId);
  const avatar = root.querySelector('.profile-avatar');
  avatar.src = user.avatarUrl;
  avatar.alt = `${user.handle}'s avatar`;
  const title = root.querySelector('.profile-name');
  title.textContent = user.display_name || user.handle;
  const handle = root.querySelector('.profile-handle');
  handle.textContent = `@${user.handle}`;
}
