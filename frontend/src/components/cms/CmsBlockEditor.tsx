import { useMemo, useState } from 'react';
import { CMS_BLOCK_REGISTRY, getBlockDefinition } from '../../data/cmsBlockRegistry';
import {
  createGridRow,
  createPageBlock,
  type CmsPageBlock,
} from '../../data/cmsBlocks';
import { useCmsPageEditOptional } from '../../context/CmsPageEditContext';
import { asArray, getByPath } from '../../lib/cmsPaths';
import CmsGridRowEditor from './CmsGridRowEditor';
import CmsWysiwygField from './CmsWysiwygField';
import { CmsBlockView } from './CmsBlockRenderer';

type CmsBlockEditorProps = {
  path?: string;
  data?: Record<string, unknown>;
  className?: string;
};

function BlockToolbar({
  index,
  total,
  label,
  onMoveUp,
  onMoveDown,
  onDuplicate,
  onRemove,
}: {
  index: number;
  total: number;
  label: string;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDuplicate: () => void;
  onRemove: () => void;
}) {
  return (
    <div className="cms-block-toolbar mb-4 flex flex-wrap items-center gap-2 rounded-lg border border-dashed border-gold/40 bg-gold/5 px-3 py-2">
      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold-dark">{label}</span>
      <div className="ml-auto flex flex-wrap gap-1">
        <button type="button" disabled={index === 0} onClick={onMoveUp} className="cms-block-tool-btn" title="Move up">
          ↑
        </button>
        <button
          type="button"
          disabled={index >= total - 1}
          onClick={onMoveDown}
          className="cms-block-tool-btn"
          title="Move down"
        >
          ↓
        </button>
        <button type="button" onClick={onDuplicate} className="cms-block-tool-btn" title="Duplicate">
          ⧉
        </button>
        <button type="button" onClick={onRemove} className="cms-block-tool-btn text-red-700" title="Delete block">
          ×
        </button>
      </div>
    </div>
  );
}

function BlockInserter({
  onInsert,
  index,
}: {
  onInsert: (index: number, block: CmsPageBlock) => void;
  index: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="cms-block-inserter relative my-4 flex justify-center">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="rounded-full border border-dashed border-gold/50 bg-white px-4 py-1.5 text-xs font-semibold text-navy-800 hover:border-gold hover:bg-gold/5"
      >
        + Add block
      </button>
      {open && (
        <div className="absolute top-full z-20 mt-2 w-[min(100vw-2rem,22rem)] rounded-xl border border-navy-900/10 bg-white p-2 shadow-xl">
          {CMS_BLOCK_REGISTRY.map((definition) => (
            <button
              key={definition.type}
              type="button"
              onClick={() => {
                onInsert(index, definition.create());
                setOpen(false);
              }}
              className="flex w-full items-start gap-3 rounded-lg px-3 py-2 text-left hover:bg-navy-50"
            >
              <span className="mt-0.5 text-lg">{definition.icon}</span>
              <span>
                <span className="block text-sm font-semibold text-navy-900">{definition.label}</span>
                <span className="block text-xs text-navy-600">{definition.description}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function SectionBlockEditor({
  block,
  basePath,
  onChange,
}: {
  block: CmsPageBlock;
  basePath: string;
  onChange: (block: CmsPageBlock) => void;
}) {
  const updateField = (key: keyof CmsPageBlock, value: unknown) => {
    onChange({ ...block, [key]: value });
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        {(['eyebrow', 'title', 'description'] as const).map((field) => (
          <label key={field} className="block text-xs">
            <span className="mb-1 block font-semibold uppercase tracking-wide text-navy-600">{field}</span>
            {field === 'description' ? (
              <textarea
                value={(block[field] as string) ?? ''}
                onChange={(event) => updateField(field, event.target.value)}
                rows={3}
                className="w-full rounded-lg border border-navy-900/10 px-3 py-2 text-sm"
              />
            ) : (
              <input
                value={(block[field] as string) ?? ''}
                onChange={(event) => updateField(field, event.target.value)}
                className="w-full rounded-lg border border-navy-900/10 px-3 py-2 text-sm"
              />
            )}
          </label>
        ))}
      </div>

      <div className="space-y-4">
        {(block.rows ?? []).map((row, rowIndex) => (
          <CmsGridRowEditor
            key={row.id}
            row={row}
            basePath={`${basePath}.rows.${rowIndex}`}
            rowLabel={`Row ${rowIndex + 1}`}
            onChange={(nextRow) => {
              const rows = [...(block.rows ?? [])];
              rows[rowIndex] = nextRow;
              onChange({ ...block, rows });
            }}
            onRemove={(block.rows?.length ?? 0) > 1 ? () => {
              onChange({ ...block, rows: (block.rows ?? []).filter((_, index) => index !== rowIndex) });
            } : undefined}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => onChange({ ...block, rows: [...(block.rows ?? []), createGridRow(2)] })}
        className="cms-collection-add"
      >
        + Add row
      </button>
    </div>
  );
}

function CtaBlockEditor({
  block,
  onChange,
}: {
  block: CmsPageBlock;
  onChange: (block: CmsPageBlock) => void;
}) {
  const cta = block.cta ?? createPageBlock('cta').cta!;
  const update = (key: keyof typeof cta, value: string) => {
    onChange({ ...block, cta: { ...cta, [key]: value } });
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {(
        [
          ['title', 'Title'],
          ['description', 'Description'],
          ['primary_label', 'Primary label'],
          ['primary_to', 'Primary link'],
          ['secondary_label', 'Secondary label'],
          ['secondary_to', 'Secondary link'],
        ] as const
      ).map(([key, label]) => (
        <label key={key} className="block text-xs">
          <span className="mb-1 block font-semibold text-navy-600">{label}</span>
          <input
            value={cta[key] ?? ''}
            onChange={(event) => update(key, event.target.value)}
            className="w-full rounded-lg border border-navy-900/10 px-3 py-2 text-sm"
          />
        </label>
      ))}
    </div>
  );
}

function BlockEditorBody({
  block,
  basePath,
  onChange,
}: {
  block: CmsPageBlock;
  basePath: string;
  onChange: (block: CmsPageBlock) => void;
}) {
  if (block.type === 'richText') {
    return (
      <CmsWysiwygField
        value={block.html ?? ''}
        onChange={(html) => onChange({ ...block, html })}
        className="cms-block-wysiwyg"
        forceEdit
      />
    );
  }
  if (block.type === 'cta') {
    return <CtaBlockEditor block={block} onChange={onChange} />;
  }
  if (block.type === 'spacer') {
    return (
      <label className="inline-flex items-center gap-2 text-sm text-navy-700">
        <span>Height</span>
        <select
          value={block.spacer ?? 'md'}
          onChange={(event) => onChange({ ...block, spacer: event.target.value as 'sm' | 'md' | 'lg' })}
          className="rounded-lg border border-navy-900/10 px-3 py-2"
        >
          <option value="sm">Small</option>
          <option value="md">Medium</option>
          <option value="lg">Large</option>
        </select>
      </label>
    );
  }
  if (block.type === 'divider') {
    return <p className="text-sm text-navy-600">Horizontal divider — no settings.</p>;
  }
  return <SectionBlockEditor block={block} basePath={basePath} onChange={onChange} />;
}

export default function CmsBlockEditor({ path = 'blocks', data, className }: CmsBlockEditorProps) {
  const edit = useCmsPageEditOptional();
  const source = data ?? edit?.data ?? {};
  const blocks = useMemo(() => asArray<CmsPageBlock>(getByPath(source, path)), [source, path]);
  const canEdit = Boolean(edit?.editing);

  const saveBlocks = (next: CmsPageBlock[]) => {
    edit?.updateField(path, next);
  };

  const updateBlock = (index: number, block: CmsPageBlock) => {
    const next = [...blocks];
    next[index] = block;
    saveBlocks(next);
  };

  const insertBlock = (index: number, block: CmsPageBlock) => {
    const next = [...blocks];
    next.splice(index, 0, block);
    saveBlocks(next);
  };

  if (!canEdit) {
    return null;
  }

  if (blocks.length === 0) {
    return (
      <div className={`cms-block-editor ${className ?? ''}`.trim()}>
        <div className="rounded-2xl border border-dashed border-gold/40 bg-gold/5 p-8 text-center">
          <p className="text-sm font-medium text-navy-800">Build your page with blocks</p>
          <p className="mt-1 text-sm text-navy-600">
            Add sections with grid rows, rich text, CTAs, and more — WordPress-style.
          </p>
          <div className="mt-4 flex justify-center">
            <BlockInserter onInsert={insertBlock} index={0} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`cms-block-editor space-y-2 ${className ?? ''}`.trim()}>
      <BlockInserter onInsert={insertBlock} index={0} />
      {blocks.map((block, index) => {
        const definition = getBlockDefinition(block.type);
        return (
          <div key={block.id} className="cms-block-shell cms-collection-item relative rounded-2xl border border-dashed border-gold/30 bg-gold/5 p-4 sm:p-6">
            <BlockToolbar
              index={index}
              total={blocks.length}
              label={`${definition?.icon ?? '▢'} ${definition?.label ?? block.type}`}
              onMoveUp={() => edit?.moveArrayItem(path, index, index - 1)}
              onMoveDown={() => edit?.moveArrayItem(path, index, index + 1)}
              onDuplicate={() => edit?.duplicateArrayItem(path, index)}
              onRemove={() => edit?.removeArrayItem(path, index)}
            />
            <div className="cms-block-preview mb-4 rounded-xl border border-navy-900/10 bg-white/90 p-4">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-navy-500">Live preview</p>
              <CmsBlockView block={block} />
            </div>
            <div className="cms-block-settings rounded-xl border border-navy-900/10 bg-white p-4">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-navy-500">Block settings</p>
              <BlockEditorBody
                block={block}
                basePath={`${path}.${index}`}
                onChange={(next) => updateBlock(index, next)}
              />
            </div>
            <BlockInserter onInsert={insertBlock} index={index + 1} />
          </div>
        );
      })}
    </div>
  );
}
