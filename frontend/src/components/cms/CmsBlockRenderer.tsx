import { Link } from 'react-router-dom';
import RichTextContent from './RichTextContent';
import { SectionHeading, CtaPanel } from '../public/Marketing';
import type { CmsCellContent, CmsGridColumn, CmsGridRow, CmsPageBlock } from '../../data/cmsBlocks';
import { GRID_COLUMNS } from '../../data/cmsBlocks';

function renderCellContent(content: CmsCellContent, key: string) {
  if (content.type === 'heading') {
    const Tag = `h${content.level ?? 3}` as 'h2' | 'h3' | 'h4';
    return (
      <Tag key={key} className="font-display text-lg font-semibold text-navy-900 sm:text-xl">
        {content.text}
      </Tag>
    );
  }
  if (content.type === 'button' && content.label) {
    return (
      <Link
        key={key}
        to={content.href || '/contact'}
        className="inline-flex rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
      >
        {content.label}
      </Link>
    );
  }
  if (content.type === 'image' && content.url) {
    return (
      <figure key={key}>
        <img src={content.url} alt={content.text || ''} className="w-full rounded-xl object-cover" />
      </figure>
    );
  }
  return (
    <RichTextContent
      key={key}
      value={content.html ?? content.text ?? ''}
      as="div"
      className="cms-rich-text text-sm leading-relaxed text-navy-700 sm:text-base"
    />
  );
}

function GridRowView({ row }: { row: CmsGridRow }) {
  return (
    <div
      className="grid gap-6"
      style={{ gridTemplateColumns: `repeat(${GRID_COLUMNS}, minmax(0, 1fr))` }}
    >
      {row.columns.map((column: CmsGridColumn) => (
        <div
          key={column.id}
          className="space-y-4 rounded-2xl border border-navy-900/10 bg-white/70 p-5 sm:p-6"
          style={{ gridColumn: `span ${column.span} / span ${column.span}` }}
        >
          {column.contents.map((content) => renderCellContent(content, content.id))}
        </div>
      ))}
    </div>
  );
}

export function CmsBlockView({ block }: { block: CmsPageBlock }) {
  if (block.type === 'richText') {
    return (
      <div className="cms-block cms-block-rich-text rounded-2xl border border-navy-900/10 bg-white/70 p-6 sm:p-8">
        <RichTextContent value={block.html ?? ''} as="div" className="cms-rich-text max-w-none" />
      </div>
    );
  }

  if (block.type === 'cta' && block.cta) {
    return (
      <CtaPanel
        title={block.cta.title}
        description={block.cta.description}
        primaryTo={block.cta.primary_to}
        primaryLabel={block.cta.primary_label}
        secondaryTo={block.cta.secondary_to}
        secondaryLabel={block.cta.secondary_label}
      />
    );
  }

  if (block.type === 'spacer') {
    const size = block.spacer === 'sm' ? 'h-8' : block.spacer === 'lg' ? 'h-24' : 'h-14';
    return <div className={`cms-block-spacer ${size}`} aria-hidden />;
  }

  if (block.type === 'divider') {
    return <hr className="cms-block-divider border-navy-900/10" />;
  }

  return (
    <section className="cms-block cms-block-section">
      <SectionHeading
        eyebrow={block.eyebrow}
        title={block.title ?? ''}
        description={block.description}
      />
      <div className="mt-8 space-y-8">
        {(block.rows ?? []).map((row) => (
          <GridRowView key={row.id} row={row} />
        ))}
      </div>
    </section>
  );
}

export default function CmsBlockRenderer({ blocks }: { blocks: CmsPageBlock[] }) {
  if (blocks.length === 0) return null;
  return (
    <div className="cms-block-list space-y-16">
      {blocks.map((block) => (
        <CmsBlockView key={block.id} block={block} />
      ))}
    </div>
  );
}
