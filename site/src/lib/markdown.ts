import DOMPurify from 'dompurify';
import { marked } from 'marked';

const ABSOLUTE = /^(https?:|mailto:)/i;

/**
 * Renders untrusted markdown to sanitized HTML. Relative links point at the file on
 * GitHub, and in-page anchors are dropped because the hash belongs to the router.
 */
export function renderMarkdown(source: string, baseUrl?: string): string {
  const html = marked.parse(source, { async: false });
  const fragment: DocumentFragment = DOMPurify.sanitize(html, {
    RETURN_DOM_FRAGMENT: true,
    FORBID_TAGS: ['style', 'form', 'input', 'button', 'img'],
    FORBID_ATTR: ['style'],
  })!;
  for (const link of fragment.querySelectorAll('a[href]')) {
    const href = link.getAttribute('href') ?? '';
    if (href.startsWith('#/')) continue;
    if (ABSOLUTE.test(href)) link.setAttribute('rel', 'noreferrer');
    else if (href.startsWith('#') || !baseUrl) link.removeAttribute('href');
    else link.setAttribute('href', new URL(href, baseUrl).toString());
  }
  const container = document.createElement('div');
  container.append(fragment);
  return container.innerHTML;
}
