import { parseFragment, type DefaultTreeAdapterMap } from 'parse5';

const tags = new Set('p strong em br h1 h2 h3 h4 h5 h6 li ul ol a figure figcaption img blockquote'.split(' '));
const attributes: Record<string, string[]> = { a: ['href'], img: ['src', 'alt', 'loading'] };

// Rechazar antes de set:html. No corregir ni descartar contenido editorial.
export function validEditorialHtml(html: string): boolean {
  function valid(node: DefaultTreeAdapterMap['childNode']): boolean {
    if (!('tagName' in node)) return node.nodeName === '#text';
    if (!tags.has(node.tagName)) return false;
    for (const {name, value} of node.attrs) {
      if (!attributes[node.tagName]?.includes(name)) return false;
      if (name === 'src' || name === 'href') {
        try {
          const url = new URL(value, 'https://barriobisquertt.cl');
          if (!['https:', 'http:'].includes(url.protocol)) return false;
        } catch { return false; }
      }
    }
    return node.childNodes.every(valid);
  }
  return parseFragment(html).childNodes.every(valid);
}
