import { createElement, useEffect, useRef, type ElementType } from 'react';
import { useCmsArticleEditOptional } from '../../context/CmsArticleEditContext';
import { shouldUseDisplayFont, shouldUseRichEditor } from '../../lib/cmsEditable';
import ClickToEditRichText from './ClickToEditRichText';
import RichTextContent from './RichTextContent';

type ArticleEditableProps = {
  value: string;
  onChange: (value: string) => void;
  as?: ElementType;
  className?: string;
  multiline?: boolean;
  richText?: boolean;
  displayFont?: boolean;
};

export default function ArticleEditable({
  value,
  onChange,
  as = 'span',
  className,
  multiline = false,
  richText = false,
  displayFont = false,
}: ArticleEditableProps) {
  const edit = useCmsArticleEditOptional();
  const ref = useRef<HTMLElement | null>(null);
  const useRichEditor = shouldUseRichEditor(as, richText, multiline);
  const useDisplayFont = shouldUseDisplayFont(as, displayFont, className);

  useEffect(() => {
    if (edit?.editing && !useRichEditor && ref.current && ref.current.textContent !== value) {
      ref.current.textContent = value;
    }
  }, [edit?.editing, useRichEditor, value]);

  if (!edit?.editing) {
    if (useRichEditor) {
      return <RichTextContent value={value} as={as} className={className} />;
    }
    return createElement(as, { className, children: value });
  }

  if (useRichEditor) {
    return (
      <ClickToEditRichText
        value={value}
        onChange={onChange}
        as={as}
        className={className}
        editorClassName={useDisplayFont ? 'font-display' : ''}
        defaultDisplayFont={useDisplayFont}
        placeholder="Click to edit…"
      />
    );
  }

  return createElement(as, {
    ref,
    contentEditable: true,
    suppressContentEditableWarning: true,
    className: `${className ?? ''} cms-editable rounded-sm outline-none ring-2 ring-transparent transition-shadow hover:ring-gold/30 focus:ring-gold/60`,
    onBlur: (event: FocusEvent) => {
      const next = (event.currentTarget as HTMLElement).textContent?.trim() ?? '';
      onChange(multiline ? next : next.replace(/\n/g, ' '));
    },
    children: value,
  });
}
