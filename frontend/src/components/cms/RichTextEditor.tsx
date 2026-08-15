import { useEffect, type ReactNode } from 'react';
import { EditorContent, useEditor, type Editor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Underline from '@tiptap/extension-underline';
import Placeholder from '@tiptap/extension-placeholder';
import { TextStyle } from '@tiptap/extension-text-style';
import { Color } from '@tiptap/extension-color';
import Highlight from '@tiptap/extension-highlight';
import TextAlign from '@tiptap/extension-text-align';
import Subscript from '@tiptap/extension-subscript';
import Superscript from '@tiptap/extension-superscript';
import { FontFamily } from '@tiptap/extension-font-family';
import { BubbleMenu } from '@tiptap/react/menus';
import { isRichText, normalizeRichValue } from '../../lib/richText';
import { asString } from '../../lib/cmsPaths';
import { siteFontOptions, SITE_BODY_FONT } from '../../lib/siteFonts';
import { FONT_SIZE_OPTIONS, FontSize } from '../../lib/tiptapFontSize';

type RichTextEditorProps = {
  value: unknown;
  onChange: (html: string) => void;
  placeholder?: string;
  className?: string;
  editorClassName?: string;
  defaultDisplayFont?: boolean;
  compact?: boolean;
  autoFocus?: boolean;
};

function ToolbarDivider() {
  return <span className="cms-rtf-divider" aria-hidden />;
}

function ToolbarButton({
  active,
  onClick,
  children,
  title,
  wide,
}: {
  active?: boolean;
  onClick: () => void;
  children: ReactNode;
  title: string;
  wide?: boolean;
}) {
  return (
    <button
      type="button"
      title={title}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      className={`cms-rtf-btn ${wide ? 'cms-rtf-btn-wide' : ''} ${
        active ? 'is-active' : ''
      }`}
    >
      {children}
    </button>
  );
}

function currentBlockStyle(editor: Editor) {
  if (editor.isActive('heading', { level: 2 })) return 'heading2';
  if (editor.isActive('heading', { level: 3 })) return 'heading3';
  return 'paragraph';
}

function RichTextToolbar({
  editor,
  compact = false,
}: {
  editor: Editor;
  compact?: boolean;
}) {
  const currentFont = editor.getAttributes('textStyle').fontFamily || SITE_BODY_FONT;
  const currentSize = editor.getAttributes('textStyle').fontSize || '12pt';
  const currentColor = editor.getAttributes('textStyle').color || '#0a1628';
  const currentHighlight = editor.getAttributes('highlight').color || '#fef08a';

  const setBlockStyle = (style: string) => {
    if (style === 'heading2') {
      editor.chain().focus().setHeading({ level: 2 }).run();
      return;
    }
    if (style === 'heading3') {
      editor.chain().focus().setHeading({ level: 3 }).run();
      return;
    }
    editor.chain().focus().setParagraph().run();
  };

  return (
    <div className={`cms-rtf-toolbar ${compact ? 'is-compact' : ''}`}>
      <div className="cms-rtf-group">
        <ToolbarButton
          title="Undo"
          onClick={() => editor.chain().focus().undo().run()}
        >
          ↶
        </ToolbarButton>
        <ToolbarButton
          title="Redo"
          onClick={() => editor.chain().focus().redo().run()}
        >
          ↷
        </ToolbarButton>
      </div>

      <ToolbarDivider />

      {!compact && (
        <>
          <div className="cms-rtf-group">
            <label className="cms-rtf-select-wrap">
              <span className="sr-only">Style</span>
              <select
                value={currentBlockStyle(editor)}
                onChange={(event) => setBlockStyle(event.target.value)}
                className="cms-rtf-select"
                title="Paragraph style"
              >
                <option value="paragraph">Normal</option>
                <option value="heading2">Heading 2</option>
                <option value="heading3">Heading 3</option>
              </select>
            </label>
          </div>
          <ToolbarDivider />
        </>
      )}

      <div className="cms-rtf-group">
        <label className="cms-rtf-select-wrap">
          <span className="sr-only">Font</span>
          <select
            value={currentFont}
            onChange={(event) => editor.chain().focus().setFontFamily(event.target.value).run()}
            className="cms-rtf-select cms-rtf-select-font"
            title="Font"
          >
            {siteFontOptions.map((font) => (
              <option key={font.id} value={font.value}>
                {font.label}
              </option>
            ))}
          </select>
        </label>
        <label className="cms-rtf-select-wrap">
          <span className="sr-only">Font size</span>
          <select
            value={currentSize}
            onChange={(event) => editor.chain().focus().setFontSize(event.target.value).run()}
            className="cms-rtf-select cms-rtf-select-size"
            title="Font size"
          >
            {FONT_SIZE_OPTIONS.map((size) => (
              <option key={size.value} value={size.value}>
                {size.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <ToolbarDivider />

      <div className="cms-rtf-group">
        <ToolbarButton
          active={editor.isActive('bold')}
          onClick={() => editor.chain().focus().toggleBold().run()}
          title="Bold"
        >
          <strong>B</strong>
        </ToolbarButton>
        <ToolbarButton
          active={editor.isActive('italic')}
          onClick={() => editor.chain().focus().toggleItalic().run()}
          title="Italic"
        >
          <em>I</em>
        </ToolbarButton>
        <ToolbarButton
          active={editor.isActive('underline')}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          title="Underline"
        >
          <span className="underline">U</span>
        </ToolbarButton>
        <ToolbarButton
          active={editor.isActive('strike')}
          onClick={() => editor.chain().focus().toggleStrike().run()}
          title="Strikethrough"
        >
          <span className="line-through">S</span>
        </ToolbarButton>
        {!compact && (
          <>
            <ToolbarButton
              active={editor.isActive('subscript')}
              onClick={() => editor.chain().focus().toggleSubscript().run()}
              title="Subscript"
            >
              X<sub>2</sub>
            </ToolbarButton>
            <ToolbarButton
              active={editor.isActive('superscript')}
              onClick={() => editor.chain().focus().toggleSuperscript().run()}
              title="Superscript"
            >
              X<sup>2</sup>
            </ToolbarButton>
          </>
        )}
      </div>

      <ToolbarDivider />

      <div className="cms-rtf-group cms-rtf-colors">
        <label className="cms-rtf-color" title="Text color">
          <span className="cms-rtf-color-label">A</span>
          <input
            type="color"
            value={currentColor.startsWith('#') ? currentColor : '#0a1628'}
            onChange={(event) => editor.chain().focus().setColor(event.target.value).run()}
          />
        </label>
        <label className="cms-rtf-color" title="Text highlight">
          <span className="cms-rtf-color-label cms-rtf-highlight-label">▮</span>
          <input
            type="color"
            value={currentHighlight.startsWith('#') ? currentHighlight : '#fef08a'}
            onChange={(event) =>
              editor.chain().focus().toggleHighlight({ color: event.target.value }).run()
            }
          />
        </label>
      </div>

      {!compact && (
        <>
          <ToolbarDivider />
          <div className="cms-rtf-group">
            <ToolbarButton
              active={editor.isActive({ textAlign: 'left' })}
              onClick={() => editor.chain().focus().setTextAlign('left').run()}
              title="Align left"
            >
              ≡
            </ToolbarButton>
            <ToolbarButton
              active={editor.isActive({ textAlign: 'center' })}
              onClick={() => editor.chain().focus().setTextAlign('center').run()}
              title="Align center"
            >
              ≣
            </ToolbarButton>
            <ToolbarButton
              active={editor.isActive({ textAlign: 'right' })}
              onClick={() => editor.chain().focus().setTextAlign('right').run()}
              title="Align right"
            >
              ≡
            </ToolbarButton>
            <ToolbarButton
              active={editor.isActive({ textAlign: 'justify' })}
              onClick={() => editor.chain().focus().setTextAlign('justify').run()}
              title="Justify"
            >
              ☰
            </ToolbarButton>
          </div>
          <ToolbarDivider />
          <div className="cms-rtf-group">
            <ToolbarButton
              active={editor.isActive('bulletList')}
              onClick={() => editor.chain().focus().toggleBulletList().run()}
              title="Bullet list"
            >
              • List
            </ToolbarButton>
            <ToolbarButton
              active={editor.isActive('orderedList')}
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
              title="Numbered list"
            >
              1. List
            </ToolbarButton>
            <ToolbarButton
              active={editor.isActive('blockquote')}
              onClick={() => editor.chain().focus().toggleBlockquote().run()}
              title="Quote"
            >
              “
            </ToolbarButton>
          </div>
          <ToolbarDivider />
          <div className="cms-rtf-group">
            <ToolbarButton
              active={editor.isActive('link')}
              onClick={() => {
                const previous = editor.getAttributes('link').href as string | undefined;
                const url = window.prompt('Link URL', previous || 'https://');
                if (url === null) return;
                if (url === '') {
                  editor.chain().focus().extendMarkRange('link').unsetLink().run();
                  return;
                }
                editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
              }}
              title="Insert link"
            >
              Link
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor.chain().focus().setHorizontalRule().run()}
              title="Horizontal line"
            >
              ─
            </ToolbarButton>
            <ToolbarButton
              onClick={() =>
                editor.chain().focus().clearNodes().unsetAllMarks().setParagraph().run()
              }
              title="Clear formatting"
              wide
            >
              Clear
            </ToolbarButton>
          </div>
        </>
      )}

      {compact && (
        <>
          <ToolbarDivider />
          <div className="cms-rtf-group">
            <ToolbarButton
              active={editor.isActive('bulletList')}
              onClick={() => editor.chain().focus().toggleBulletList().run()}
              title="Bullet list"
            >
              •
            </ToolbarButton>
            <ToolbarButton
              active={editor.isActive('link')}
              onClick={() => {
                const previous = editor.getAttributes('link').href as string | undefined;
                const url = window.prompt('Link URL', previous || 'https://');
                if (url === null) return;
                if (url === '') {
                  editor.chain().focus().extendMarkRange('link').unsetLink().run();
                  return;
                }
                editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
              }}
              title="Link"
            >
              Link
            </ToolbarButton>
          </div>
        </>
      )}
    </div>
  );
}

export default function RichTextEditor({
  value,
  onChange,
  placeholder = 'Write content…',
  className = '',
  editorClassName = '',
  defaultDisplayFont = false,
  compact = false,
  autoFocus = false,
}: RichTextEditorProps) {
  const textValue = asString(value, '');
  const initialContent = isRichText(textValue)
    ? textValue
    : textValue
      ? `<p>${textValue.replace(/\n/g, '<br />')}</p>`
      : '<p></p>';

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
      }),
      TextStyle,
      FontFamily,
      FontSize,
      Color,
      Highlight.configure({ multicolor: true }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Subscript,
      Superscript,
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { class: 'text-gold-dark underline underline-offset-2' },
      }),
      Placeholder.configure({ placeholder }),
    ],
    content: initialContent,
    editorProps: {
      attributes: {
        class: `cms-tiptap outline-none ${defaultDisplayFont ? 'font-display' : ''} ${editorClassName}`.trim(),
        style: `font-family: ${defaultDisplayFont ? siteFontOptions[1].value : SITE_BODY_FONT}`,
      },
    },
    onUpdate: ({ editor: current }) => {
      onChange(normalizeRichValue(current.getHTML()));
    },
  });

  useEffect(() => {
    if (!editor) return;
    const normalized = normalizeRichValue(textValue);
    const current = normalizeRichValue(editor.getHTML());
    if (normalized !== current) {
      editor.commands.setContent(
        isRichText(textValue) ? textValue : textValue ? `<p>${textValue.replace(/\n/g, '<br />')}</p>` : '<p></p>',
        { emitUpdate: false },
      );
    }
  }, [editor, textValue]);

  useEffect(() => {
    if (!editor || !autoFocus) return;
    editor.commands.focus('end');
  }, [editor, autoFocus]);

  if (!editor) return null;

  return (
    <div className={`cms-rich-editor overflow-hidden rounded-lg border border-gold/40 bg-white shadow-sm ${className}`}>
      <RichTextToolbar editor={editor} compact={compact} />
      <BubbleMenu editor={editor}>
        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg">
          <RichTextToolbar editor={editor} compact />
        </div>
      </BubbleMenu>
      <EditorContent editor={editor} />
    </div>
  );
}
