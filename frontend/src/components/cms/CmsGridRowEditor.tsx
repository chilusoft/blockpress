import {
  createCellContent,
  resizeGridColumns,
  setRowColumnCount,
  type CmsCellContent,
  type CmsCellContentType,
  type CmsGridColumn,
  type CmsGridRow,
  type ColumnCount,
} from '../../data/cmsBlocks';
import CmsColumnPicker from './CmsColumnPicker';
import CmsWysiwygField from './CmsWysiwygField';

type CmsGridRowEditorProps = {
  row: CmsGridRow;
  basePath: string;
  onChange: (row: CmsGridRow) => void;
  onRemove?: () => void;
  rowLabel?: string;
};

function ResizeHandle({ onResize }: { onResize: (delta: number) => void }) {
  return (
    <div className="cms-grid-resize-handle flex w-8 shrink-0 flex-col items-center justify-center gap-1">
      <button
        type="button"
        onClick={() => onResize(-1)}
        className="cms-block-tool-btn"
        title="Widen column to the left"
      >
        ‹
      </button>
      <span className="h-6 w-1 rounded-full bg-gold/40" aria-hidden />
      <button
        type="button"
        onClick={() => onResize(1)}
        className="cms-block-tool-btn"
        title="Widen column to the left"
      >
        ›
      </button>
    </div>
  );
}

function CellContentEditor({
  content,
  onChange,
  onRemove,
}: {
  content: CmsCellContent;
  basePath?: string;
  onChange: (content: CmsCellContent) => void;
  onRemove: () => void;
}) {
  if (content.type === 'heading') {
    const Tag = `h${content.level ?? 3}` as 'h2' | 'h3' | 'h4';
    return (
      <div className="cms-cell-content cms-collection-item relative">
        <button type="button" onClick={onRemove} className="cms-collection-remove" title="Remove">
          ×
        </button>
        <Tag
          contentEditable
          suppressContentEditableWarning
          className="cms-editable font-display text-lg font-semibold text-navy-900 outline-none sm:text-xl"
          onBlur={(event) => onChange({ ...content, text: event.currentTarget.textContent?.trim() ?? '' })}
        >
          {content.text}
        </Tag>
      </div>
    );
  }

  if (content.type === 'button') {
    return (
      <div className="cms-cell-content cms-collection-item relative space-y-2">
        <button type="button" onClick={onRemove} className="cms-collection-remove" title="Remove">
          ×
        </button>
        <input
          value={content.label ?? ''}
          onChange={(event) => onChange({ ...content, label: event.target.value })}
          className="w-full rounded-lg border border-navy-900/10 px-3 py-2 text-sm"
          placeholder="Button label"
        />
        <input
          value={content.href ?? ''}
          onChange={(event) => onChange({ ...content, href: event.target.value })}
          className="w-full rounded-lg border border-navy-900/10 px-3 py-2 text-sm"
          placeholder="Link URL"
        />
      </div>
    );
  }

  if (content.type === 'image') {
    return (
      <div className="cms-cell-content cms-collection-item relative space-y-2">
        <button type="button" onClick={onRemove} className="cms-collection-remove" title="Remove">
          ×
        </button>
        <input
          value={content.url ?? ''}
          onChange={(event) => onChange({ ...content, url: event.target.value })}
          className="w-full rounded-lg border border-navy-900/10 px-3 py-2 text-sm"
          placeholder="Image URL"
        />
        <input
          value={content.text ?? ''}
          onChange={(event) => onChange({ ...content, text: event.target.value })}
          className="w-full rounded-lg border border-navy-900/10 px-3 py-2 text-sm"
          placeholder="Alt text"
        />
      </div>
    );
  }

  return (
    <div className="cms-cell-content cms-collection-item relative">
      <button type="button" onClick={onRemove} className="cms-collection-remove" title="Remove">
        ×
      </button>
      <CmsWysiwygField
        value={content.html ?? content.text ?? ''}
        onChange={(html: string) => onChange({ ...content, html, type: 'richText' })}
        className="cms-block-wysiwyg"
        forceEdit
      />
    </div>
  );
}

export default function CmsGridRowEditor({
  row,
  onChange,
  onRemove,
  rowLabel = 'Row',
}: Omit<CmsGridRowEditorProps, 'basePath'> & { basePath?: string }) {
  const columnCount = Math.min(4, Math.max(1, row.columns.length)) as ColumnCount;

  const updateColumn = (columnIndex: number, column: CmsGridColumn) => {
    const columns = row.columns.map((item, index) => (index === columnIndex ? column : item));
    onChange({ ...row, columns });
  };

  const updateContent = (columnIndex: number, contentIndex: number, content: CmsCellContent) => {
    const column = row.columns[columnIndex];
    if (!column) return;
    const contents = column.contents.map((item, index) => (index === contentIndex ? content : item));
    updateColumn(columnIndex, { ...column, contents });
  };

  const addContent = (columnIndex: number, type: CmsCellContentType) => {
    const column = row.columns[columnIndex];
    if (!column) return;
    updateColumn(columnIndex, {
      ...column,
      contents: [...column.contents, createCellContent(type)],
    });
  };

  const removeContent = (columnIndex: number, contentIndex: number) => {
    const column = row.columns[columnIndex];
    if (!column || column.contents.length <= 1) return;
    updateColumn(columnIndex, {
      ...column,
      contents: column.contents.filter((_, index) => index !== contentIndex),
    });
  };

  const handleColumnCountChange = (count: ColumnCount) => {
    onChange(setRowColumnCount(row, count));
  };

  const handleResize = (columnIndex: number, delta: number) => {
    onChange({ ...row, columns: resizeGridColumns(row.columns, columnIndex, delta) });
  };

  return (
    <div className="cms-grid-row-editor rounded-xl border border-dashed border-navy-900/15 bg-white/80 p-4">
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold-dark">{rowLabel}</span>
        <CmsColumnPicker value={columnCount} onChange={handleColumnCountChange} label="Columns" />
        <div className="ml-auto flex gap-1">
          {onRemove && (
            <button
              type="button"
              onClick={onRemove}
              className="rounded-md border border-red-200 px-2 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
            >
              Delete row
            </button>
          )}
        </div>
      </div>

      <div className="flex items-stretch gap-0">
        {row.columns.map((column, columnIndex) => (
          <div key={column.id} className="contents">
            <div
              className="cms-grid-column min-w-0 flex-1 rounded-xl border border-navy-900/10 bg-navy-50/40 p-4"
              style={{ flex: column.span }}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-wide text-navy-500">
                  Col {columnIndex + 1} · {column.span}/12
                </span>
                <select
                  value=""
                  onChange={(event) => {
                    const type = event.target.value as CmsCellContentType;
                    if (type) addContent(columnIndex, type);
                    event.target.value = '';
                  }}
                  className="rounded border border-navy-900/10 bg-white px-2 py-1 text-[11px]"
                >
                  <option value="">+ Add…</option>
                  <option value="heading">Heading</option>
                  <option value="richText">Rich text</option>
                  <option value="button">Button</option>
                  <option value="image">Image</option>
                </select>
              </div>
              <div className="space-y-4">
                {column.contents.map((content, contentIndex) => (
                  <CellContentEditor
                    key={content.id}
                    content={content}
                    onChange={(next) => updateContent(columnIndex, contentIndex, next)}
                    onRemove={() => removeContent(columnIndex, contentIndex)}
                  />
                ))}
              </div>
            </div>
            {columnIndex < row.columns.length - 1 && (
              <ResizeHandle onResize={(delta) => handleResize(columnIndex, delta)} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
