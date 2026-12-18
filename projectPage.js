// Builds the article page (project.html) from the data in projectData.js.
import { projects } from './projectData.js';

const container = document.querySelector('#project-article');
const id = new URLSearchParams(window.location.search).get('id');
const project = projects.find((p) => p.id === id);

const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

// Opens in a new tab, as the brief requires for the live site and README links.
const externalLink = (text, href, className = 'btn') =>
  el('a', {
    className,
    href,
    target: '_blank',
    rel: 'noopener noreferrer',
    textContent: text,
  });

const copyLink = async (button) => {
  const url = window.location.href;
  try {
    await navigator.clipboard.writeText(url);
    button.textContent = 'Link copied!';
  } catch {
    // Clipboard API is blocked (e.g. not https): fall back to a prompt the user can copy from.
    window.prompt('Copy this link:', url);
  }
  setTimeout(() => (button.textContent = 'Copy link'), 2000);
};

if (container && project) {
  document.title = `${project.title} | Lise Ervik`;

  // Title + share/copy link
  const copyBtn = el('button', {
    type: 'button',
    className: 'btn share-btn',
    textContent: 'Copy link',
  });
  copyBtn.addEventListener('click', () => copyLink(copyBtn));

  const actions = el('div', { className: 'btn-group share-group' }, copyBtn);
  if (navigator.share) {
    const shareBtn = el('button', {
      type: 'button',
      className: 'btn share-btn',
      textContent: 'Share',
    });
    shareBtn.addEventListener('click', () =>
      navigator
        .share({ title: project.title, url: window.location.href })
        .catch(() => {}),
    );
    actions.append(shareBtn);
  }

  const header = el(
    'div',
    { className: 'article-header' },
    el('h1', { textContent: project.title }),
    actions,
  );

  // Image with caption
  const figure = el(
    'figure',
    { className: 'article-figure' },
    el('img', { src: project.image, alt: project.alt }),
    el('figcaption', { textContent: project.caption }),
  );

  // Live site + README links
  const links = el(
    'div',
    { className: 'btn-group' },
    externalLink('Visit live site', project.live),
    externalLink('Read the README on GitHub', project.readme),
  );

  // Main content
  const body = el(
    'div',
    { className: 'article-body' },
    ...project.article.map((text) => el('p', { textContent: text })),
  );

  container.replaceChildren(header, figure, links, body);
}
