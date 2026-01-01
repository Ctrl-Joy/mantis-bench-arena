// Rendering of the comment thread under an article.
import { fetchComments } from './api.js';

export function renderComment(comment) {
  const li = document.createElement('li');
  li.className = 'comment';
  const body = document.createElement('p');
  body.textContent = comment.body;
  li.appendChild(body);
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
