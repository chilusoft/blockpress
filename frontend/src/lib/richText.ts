const ALLOWED_TAGS = new Set([
  'p', 'br', 'strong', 'b', 'em', 'i', 'u', 'a', 'ul', 'ol', 'li', 'span', 'h2', 'h3', 'blockquote',
]);

export function isRichText(value: string) {
  return /<\/?[a-z][\s\S]*>/i.test(value);
}

export function plainTextFromRich(value: string) {
  if (!value) return '';
  if (!isRichText(value)) return value;
  const doc = new DOMParser().parseFromString(value, 'text/html');
  return doc.body.textContent?.replace(/\s+/g, ' ').trim() ?? '';
}

export function sanitizeRichHtml(html: string) {
  if (!html || !isRichText(html)) return html;

  const doc = new DOMParser().parseFromString(html, 'text/html');
  const walk = (node: Node) => {
    const children = [...node.childNodes];
    for (const child of children) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        const el = child as HTMLElement;
        if (!ALLOWED_TAGS.has(el.tagName.toLowerCase())) {
          el.replaceWith(...el.childNodes);
          continue;
        }
        [...el.attributes].forEach((attr) => {
          const name = attr.name.toLowerCase();
          if (name === 'href' && el.tagName.toLowerCase() === 'a') return;
          if (name === 'style' && /font-family|font-weight|font-style|text-decoration/i.test(attr.value)) return;
          if (name === 'class' && el.classList.contains('font-display')) return;
          el.removeAttribute(attr.name);
        });
        walk(el);
      }
    }
  };

  walk(doc.body);
  return doc.body.innerHTML.trim();
}

export function normalizeRichValue(value: string) {
  if (!value) return '';
  return isRichText(value) ? sanitizeRichHtml(value) : value;
}
