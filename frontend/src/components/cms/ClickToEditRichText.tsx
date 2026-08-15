import { useEffect, useRef, useState, type ElementType } from 'react';
import RichTextEditor from './RichTextEditor';
import RichTextContent from './RichTextContent';

type ClickToEditRichTextProps = {
  value: string;
  onChange: (html: string) => void;
  as?: ElementType;
  className?: string;
  editorClassName?: string;
  defaultDisplayFont?: boolean;
  placeholder?: string;
};

export default function ClickToEditRichText({
  value,
  onChange,
  as = 'div',
  className,
  editorClassName,
  defaultDisplayFont = false,
  placeholder = 'Click to edit…',
}: ClickToEditRichTextProps) {
  const [active, setActive] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current?.contains(event.target as Node)) return;
      setActive(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [active]);

  if (!active) {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={() => setActive(true)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            setActive(true);
          }
        }}
        className={`cms-editable cms-rich-preview cursor-text rounded-sm outline-none ring-2 ring-transparent transition-shadow hover:ring-gold/30 focus:ring-gold/60 ${className ?? ''}`.trim()}
      >
        {value ? (
          <RichTextContent value={value} as={as} />
        ) : (
          <span className="block text-sm italic text-navy-400">{placeholder}</span>
        )}
      </div>
    );
  }

  return (
    <div ref={containerRef}>
      <RichTextEditor
        value={value}
        onChange={onChange}
        className={className}
        editorClassName={editorClassName}
        defaultDisplayFont={defaultDisplayFont}
        placeholder={placeholder}
        autoFocus
      />
    </div>
  );
}
