import { newCmsId } from '../lib/cmsIds';

export type ColumnCount = 1 | 2 | 3 | 4;

export const GRID_COLUMNS = 12;

export const gridColumnClasses: Record<ColumnCount, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 md:grid-cols-3',
  4: 'grid-cols-2 sm:grid-cols-4',
};

export type CmsBlockCell = { title: string; body: string };

export type CmsPageSection = {
  eyebrow?: string;
  title: string;
  description?: string;
  columns: ColumnCount;
  cells: CmsBlockCell[];
};

export type CmsCellContentType = 'heading' | 'richText' | 'paragraph' | 'button' | 'image';

export type CmsCellContent = {
  id: string;
  type: CmsCellContentType;
  text?: string;
  html?: string;
  level?: 2 | 3 | 4;
  label?: string;
  href?: string;
  url?: string;
};

export type CmsGridColumn = {
  id: string;
  span: number;
  contents: CmsCellContent[];
};

export type CmsGridRow = {
  id: string;
  columns: CmsGridColumn[];
};

export type CmsBlockType = 'section' | 'richText' | 'cta' | 'spacer' | 'divider';

export type CmsCtaBlockProps = {
  title: string;
  description: string;
  primary_label: string;
  primary_to: string;
  secondary_label?: string;
  secondary_to?: string;
};

export type CmsPageBlock = {
  id: string;
  type: CmsBlockType;
  eyebrow?: string;
  title?: string;
  description?: string;
  rows?: CmsGridRow[];
  html?: string;
  cta?: CmsCtaBlockProps;
  spacer?: 'sm' | 'md' | 'lg';
};

export type CmsArticleBodyCell = { title?: string; body: string };

export type CmsArticleBodySection = {
  heading?: string;
  paragraphs?: string[];
  columns?: ColumnCount;
  cells?: CmsArticleBodyCell[];
};

export function createCellContent(type: CmsCellContentType): CmsCellContent {
  if (type === 'heading') {
    return { id: newCmsId('cell'), type, text: 'Column heading', level: 3 };
  }
  if (type === 'button') {
    return { id: newCmsId('cell'), type, label: 'Learn more', href: '/contact' };
  }
  if (type === 'image') {
    return { id: newCmsId('cell'), type, url: '', text: 'Image description' };
  }
  return { id: newCmsId('cell'), type: type === 'richText' ? 'richText' : 'paragraph', html: '', text: '' };
}

export function createGridColumn(span: number, contents?: CmsCellContent[]): CmsGridColumn {
  return {
    id: newCmsId('col'),
    span,
    contents: contents ?? [createCellContent('heading'), createCellContent('richText')],
  };
}

export function createGridRow(columnCount: ColumnCount = 2): CmsGridRow {
  const baseSpan = Math.floor(GRID_COLUMNS / columnCount);
  const remainder = GRID_COLUMNS - baseSpan * columnCount;
  const columns: CmsGridColumn[] = [];

  for (let index = 0; index < columnCount; index += 1) {
    const span = baseSpan + (index < remainder ? 1 : 0);
    columns.push(createGridColumn(span));
  }

  return { id: newCmsId('row'), columns };
}

export function createPageBlock(type: CmsBlockType = 'section'): CmsPageBlock {
  if (type === 'richText') {
    return {
      id: newCmsId('block'),
      type,
      html: '<p>Start writing…</p>',
    };
  }
  if (type === 'cta') {
    return {
      id: newCmsId('block'),
      type,
      cta: {
        title: 'Ready to get started?',
        description: 'Talk to the TrustStar team about your corridor and institution type.',
        primary_label: 'Request demo',
        primary_to: '/contact',
        secondary_label: 'Sign in',
        secondary_to: '/login',
      },
    };
  }
  if (type === 'spacer') {
    return { id: newCmsId('block'), type, spacer: 'md' };
  }
  if (type === 'divider') {
    return { id: newCmsId('block'), type };
  }
  return {
    id: newCmsId('block'),
    type: 'section',
    eyebrow: 'Section',
    title: 'New section',
    description: '',
    rows: [createGridRow(2)],
  };
}

export function createPageSection(columns: ColumnCount = 2): CmsPageSection {
  return {
    eyebrow: 'Section',
    title: 'New section title',
    description: '',
    columns,
    cells: Array.from({ length: columns }, () => ({
      title: 'Column title',
      body: '',
    })),
  };
}

export function normalizePageSectionColumns(
  section: Partial<CmsPageSection>,
  columns: ColumnCount,
): CmsPageSection {
  const existingCells = section.cells ?? [];
  const cells: CmsBlockCell[] = [];

  for (let index = 0; index < columns; index += 1) {
    cells.push(existingCells[index] ?? { title: '', body: '' });
  }

  return {
    eyebrow: section.eyebrow ?? '',
    title: section.title ?? 'Section title',
    description: section.description ?? '',
    columns,
    cells,
  };
}

export function migrateLegacySection(section: Partial<CmsPageSection>): CmsPageBlock {
  const normalized = normalizePageSectionColumns(section, section.columns ?? 2);
  const row = createGridRow(normalized.columns);
  row.columns = normalized.cells.map((cell, index) => ({
    id: row.columns[index]?.id ?? newCmsId('col'),
    span: row.columns[index]?.span ?? Math.floor(GRID_COLUMNS / normalized.columns),
    contents: [
      { id: newCmsId('cell'), type: 'heading', text: cell.title, level: 3 },
      { id: newCmsId('cell'), type: 'richText', html: cell.body },
    ],
  }));

  return {
    id: newCmsId('block'),
    type: 'section',
    eyebrow: normalized.eyebrow,
    title: normalized.title,
    description: normalized.description,
    rows: [row],
  };
}

export function normalizePageBlocks(data: Record<string, unknown>): CmsPageBlock[] {
  const blocks = data.blocks;
  if (Array.isArray(blocks) && blocks.length > 0) {
    return blocks as CmsPageBlock[];
  }

  const sections = data.sections;
  if (Array.isArray(sections) && sections.length > 0) {
    return sections.map((section) => migrateLegacySection(section as Partial<CmsPageSection>));
  }

  return [];
}

export function resizeGridColumns(columns: CmsGridColumn[], columnIndex: number, delta: number): CmsGridColumn[] {
  if (columnIndex < 0 || columnIndex >= columns.length - 1) return columns;

  const next = columns.map((column) => ({ ...column, contents: [...column.contents] }));
  const left = next[columnIndex];
  const right = next[columnIndex + 1];
  if (!left || !right) return columns;

  if (delta > 0 && right.span > 1) {
    left.span += 1;
    right.span -= 1;
  } else if (delta < 0 && left.span > 1) {
    left.span -= 1;
    right.span += 1;
  }

  return next;
}

export function setRowColumnCount(row: CmsGridRow, columnCount: ColumnCount): CmsGridRow {
  const fresh = createGridRow(columnCount);
  const columns = fresh.columns.map((column, index) => {
    const existing = row.columns[index];
    if (!existing) return column;
    return {
      ...column,
      contents: existing.contents.length > 0 ? existing.contents : column.contents,
    };
  });
  return { ...row, columns };
}

export function getArticleSectionColumns(section: CmsArticleBodySection): ColumnCount {
  if (typeof section.columns === 'number' && section.columns >= 1 && section.columns <= 4) {
    return section.columns as ColumnCount;
  }
  return 1;
}

export function normalizeArticleSectionColumns(
  section: CmsArticleBodySection,
  columns: ColumnCount,
): CmsArticleBodySection {
  if (columns === 1) {
    const paragraphs = section.paragraphs?.length
      ? section.paragraphs
      : (section.cells ?? []).map((cell) => cell.body).filter(Boolean);

    return {
      heading: section.heading,
      paragraphs: paragraphs.length > 0 ? paragraphs : [''],
    };
  }

  const sourceCells = section.cells?.length
    ? section.cells
    : (section.paragraphs ?? []).map((paragraph) => ({ body: paragraph }));

  const cells: CmsArticleBodyCell[] = [];
  for (let index = 0; index < columns; index += 1) {
    cells.push(sourceCells[index] ?? { body: '' });
  }

  return {
    heading: section.heading,
    columns,
    cells,
  };
}
