// Server-side HTML sanitization using DOMPurify + jsdom
// This runs on the server, never in the browser

import { JSDOM } from "jsdom";
import DOMPurify from "dompurify";

let purify: ReturnType<typeof DOMPurify> | null = null;

function getPurify(): ReturnType<typeof DOMPurify> {
  if (!purify) {
    const window = new JSDOM("").window as unknown as Window & typeof globalThis;
    purify = DOMPurify(window);
  }
  return purify;
}

export function sanitizeHtml(html: string): string {
  const p = getPurify();
  return p.sanitize(html, {
    ALLOWED_TAGS: [
      "p", "br", "b", "i", "em", "strong", "u", "s",
      "h1", "h2", "h3", "h4", "h5", "h6",
      "ul", "ol", "li", "dl", "dt", "dd",
      "blockquote", "pre", "code", "kbd",
      "a", "img", "figure", "figcaption",
      "table", "thead", "tbody", "tr", "th", "td",
      "div", "span", "section", "article",
    ],
    ALLOWED_ATTR: [
      "href", "src", "alt", "title", "class",
      "target", "rel", "width", "height",
    ],
    ALLOW_DATA_ATTR: false,
    FORCE_BODY: true,
  });
}

// Strip all HTML and return plain text
export function stripHtml(html: string): string {
  const p = getPurify();
  return p.sanitize(html, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] });
}
