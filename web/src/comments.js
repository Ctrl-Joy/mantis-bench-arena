// Rendering of the comment thread under an article.
import { fetchComments } from './api.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function renderComment(comment) {
  const li = el('li', 'comment');
  const header = el('header', 'comment-header');
  header.appendChild(el('strong', 'comment-author', comment.authorName));
  if (comment.editedAt && comment.editedAt !== comment.createdAt) {
    header.appendChild(el('span', 'comment-edited', ' (edited)'));
  }
  li.appendChild(header);
  li.appendChild(el('p', 'comment-body', comment.body));
  return li;
}

export async function mountComments(container, articleId) {
  const comments = await fetchComments(articleId);
  const list = el('ul', 'comment-list');
  for (const comment of comments) {
    list.appendChild(renderComment(comment));
  }
  container.replaceChildren(list);
}
