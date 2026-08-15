import { createElement, type ElementType } from 'react';
import { isRichText, plainTextFromRich } from '../../lib/richText';
import { asString } from '../../lib/cmsPaths';

type RichTextContentProps = {
  value: unknown;
  as?: ElementType;
  className?: string;
};

export default function RichTextContent({ value, as: Tag = 'div', className = '' }: RichTextContentProps) {
  const text = asString(value, '');
  if (!text) return null;

  if (!isRichText(text)) {
    return createElement(Tag, { className, children: text });
  }

  return createElement(Tag, {
    className: `cms-rich-text ${className}`.trim(),
    dangerouslySetInnerHTML: { __html: text },
  });
}

export function richTextPlain(value: unknown) {
  return plainTextFromRich(asString(value, ''));
}
