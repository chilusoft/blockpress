import { createElement, useEffect, useRef, type ElementType } from 'react';
import { asString, getByPath } from '../../lib/cmsPaths';
import { shouldUseDisplayFont, shouldUseRichEditor } from '../../lib/cmsEditable';
import { useCmsPageEditOptional } from '../../context/CmsPageEditContext';
import ClickToEditRichText from './ClickToEditRichText';
import RichTextContent from './RichTextContent';

type CmsTextProps = {
  path: string;
  fallback?: string;
  as?: ElementType;
  className?: string;
  multiline?: boolean;
  richText?: boolean;
  displayFont?: boolean;
  data?: Record<string, unknown>;
};

export default function CmsText({
  path,
  fallback = '',
  as = 'span',
  className,
  multiline = false,
  richText = false,
  displayFont = false,
  data,
}: CmsTextProps) {
  const edit = useCmsPageEditOptional();
  const ref = useRef<HTMLElement | null>(null);
  const source = data ?? edit?.data ?? {};
  const value = asString(getByPath(source, path), fallback);
  const useRichEditor = shouldUseRichEditor(as, richText, multiline);
  const useDisplayFont = shouldUseDisplayFont(as, displayFont, className);

  useEffect(() => {
    if (edit?.editing && !useRichEditor && ref.current && ref.current.textContent !== value) {
      ref.current.textContent = value;
    }
  }, [edit?.editing, useRichEditor, value]);

  if (edit?.editing && useRichEditor) {
    return (
      <ClickToEditRichText
        value={value}
        onChange={(html) => edit.updateField(path, html)}
        as={as}
        className={className}
        editorClassName={useDisplayFont ? 'font-display' : ''}
        defaultDisplayFont={useDisplayFont}
        placeholder="Click to edit…"
      />
    );
  }

  if (edit?.editing) {
    return createElement(as, {
      ref,
      contentEditable: true,
      suppressContentEditableWarning: true,
      className: `${className ?? ''} cms-editable rounded-sm outline-none ring-2 ring-transparent transition-shadow hover:ring-gold/30 focus:ring-gold/60`,
      onBlur: (event: FocusEvent) => {
        const next = (event.currentTarget as HTMLElement).textContent?.trim() ?? '';
        edit.updateField(path, multiline ? next : next.replace(/\n/g, ' '));
      },
      defaultValue: undefined,
      children: value,
    });
  }

  if (useRichEditor) {
    return <RichTextContent value={value} as={as} className={className} />;
  }

  return createElement(as, { className, children: value });
}
