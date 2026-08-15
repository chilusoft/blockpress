import type { ElementType } from 'react';

export function isHeadingElement(as: ElementType): boolean {
  return typeof as === 'string' && /^h[1-6]$/i.test(as);
}

export function shouldUseRichEditor(
  as: ElementType,
  richText: boolean,
  multiline: boolean,
): boolean {
  return richText || multiline || isHeadingElement(as);
}

export function shouldUseDisplayFont(
  as: ElementType,
  displayFont: boolean,
  className?: string,
): boolean {
  return displayFont || isHeadingElement(as) || Boolean(className?.includes('font-display'));
}
