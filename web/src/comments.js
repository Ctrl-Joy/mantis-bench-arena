// Rendering of the comment thread under an article.
import { fetchComments } from './api.js';

const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

function relativeTime(iso) {
  const hours = Math.round((new Date(iso) - Date.now()) / 3_600_000);
  if (Math.abs(hours) < 24) return rtf.format(hours, 'hour');
  return rtf.format(Math.round(hours / 24), 'day');
}

export function renderComment(comment) {
  const li = document.createElement('li');
  li.className = 'comment';
  li.innerHTML = `
    <header><strong>${comment.authorName}</strong> <time>${relativeTime(comment.createdAt)}</time></header>
    <p>${comment.body}</p>
  `;
  return li;
}

export async function mountComments(container, articleId) {
  const comments = await fetchComments(articleId);
  const list = document.createElement('ul');
  for (const comment of comments) {
    list.appendChild(renderComment(comment));
  }
  container.replaceChildren(list);
}
