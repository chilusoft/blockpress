import RichTextEditor from './RichTextEditor';
import RichTextContent from './RichTextContent';
import { useCmsPageEditOptional } from '../../context/CmsPageEditContext';

type CmsWysiwygFieldProps = {
  value: string;
  onChange: (html: string) => void;
  className?: string;
  editorClassName?: string;
  placeholder?: string;
  displayFont?: boolean;
  compact?: boolean;
  forceEdit?: boolean;
};

export default function CmsWysiwygField({
  value,
  onChange,
  className,
  editorClassName,
  placeholder = 'Write content…',
  displayFont = false,
  compact = false,
  forceEdit = false,
}: CmsWysiwygFieldProps) {
  const edit = useCmsPageEditOptional();
  const isEditing = forceEdit || Boolean(edit?.editing);

  if (!isEditing) {
    return <RichTextContent value={value} as="div" className={`cms-rich-text ${className ?? ''}`.trim()} />;
  }

  return (
    <RichTextEditor
      value={value}
      onChange={onChange}
      className={className}
      editorClassName={editorClassName}
      defaultDisplayFont={displayFont}
      placeholder={placeholder}
      compact={compact}
    />
  );
}
