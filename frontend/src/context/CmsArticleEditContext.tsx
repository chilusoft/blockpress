import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  normalizeArticleSectionColumns,
  type ColumnCount,
  type CmsArticleBodySection,
} from '../data/cmsBlocks';
import type { CmsAdminArticle } from '../services/cmsAdminService';

type CmsArticleEditContextValue = {
  editing: boolean;
  draft: CmsAdminArticle;
  updateField: <K extends keyof CmsAdminArticle>(key: K, value: CmsAdminArticle[K]) => void;
  updateBodyField: (sectionIndex: number, field: 'heading' | 'paragraph', paragraphIndex: number, value: string) => void;
  updateBodyCell: (
    sectionIndex: number,
    cellIndex: number,
    field: 'title' | 'body',
    value: string,
  ) => void;
  setBodySectionColumns: (sectionIndex: number, columns: ColumnCount) => void;
  appendBodySection: () => void;
  removeBodySection: (sectionIndex: number) => void;
  appendParagraph: (sectionIndex: number) => void;
  removeParagraph: (sectionIndex: number, paragraphIndex: number) => void;
  dirty: boolean;
  markClean: () => void;
};

const CmsArticleEditContext = createContext<CmsArticleEditContextValue | null>(null);

export function CmsArticleEditProvider({
  initial,
  children,
}: {
  initial: CmsAdminArticle;
  children: ReactNode;
}) {
  const [draft, setDraft] = useState(initial);
  const [dirty, setDirty] = useState(false);

  const updateField = useCallback(<K extends keyof CmsAdminArticle>(key: K, value: CmsAdminArticle[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
    setDirty(true);
  }, []);

  const updateBodyField = useCallback((
    sectionIndex: number,
    field: 'heading' | 'paragraph',
    paragraphIndex: number,
    value: string,
  ) => {
    setDraft((prev) => {
      const body = [...(prev.body || [])];
      const section = { ...(body[sectionIndex] || { paragraphs: [] }) };
      if (field === 'heading') {
        section.heading = value;
      } else {
        const paragraphs = [...(section.paragraphs || [])];
        paragraphs[paragraphIndex] = value;
        section.paragraphs = paragraphs;
      }
      body[sectionIndex] = section;
      return { ...prev, body };
    });
    setDirty(true);
  }, []);

  const updateBodyCell = useCallback((
    sectionIndex: number,
    cellIndex: number,
    field: 'title' | 'body',
    value: string,
  ) => {
    setDraft((prev) => {
      const body = [...(prev.body || [])];
      const section = { ...(body[sectionIndex] || { cells: [] }) };
      const cells = [...(section.cells || [])];
      const cell = { ...(cells[cellIndex] || { body: '' }) };
      cell[field] = value;
      cells[cellIndex] = cell;
      section.cells = cells;
      body[sectionIndex] = section;
      return { ...prev, body };
    });
    setDirty(true);
  }, []);

  const setBodySectionColumns = useCallback((sectionIndex: number, columns: ColumnCount) => {
    setDraft((prev) => {
      const body = [...(prev.body || [])];
      const section = body[sectionIndex] as CmsArticleBodySection | undefined;
      if (!section) return prev;
      body[sectionIndex] = normalizeArticleSectionColumns(section, columns);
      return { ...prev, body };
    });
    setDirty(true);
  }, []);

  const appendBodySection = useCallback(() => {
    setDraft((prev) => ({
      ...prev,
      body: [...(prev.body || []), { heading: 'New section', paragraphs: [''] }],
    }));
    setDirty(true);
  }, []);

  const removeBodySection = useCallback((sectionIndex: number) => {
    setDraft((prev) => ({
      ...prev,
      body: (prev.body || []).filter((_, index) => index !== sectionIndex),
    }));
    setDirty(true);
  }, []);

  const appendParagraph = useCallback((sectionIndex: number) => {
    setDraft((prev) => {
      const body = [...(prev.body || [])];
      const section = { ...(body[sectionIndex] || { paragraphs: [] }) };
      section.paragraphs = [...(section.paragraphs || []), ''];
      body[sectionIndex] = section;
      return { ...prev, body };
    });
    setDirty(true);
  }, []);

  const removeParagraph = useCallback((sectionIndex: number, paragraphIndex: number) => {
    setDraft((prev) => {
      const body = [...(prev.body || [])];
      const section = { ...(body[sectionIndex] || { paragraphs: [] }) };
      section.paragraphs = (section.paragraphs || []).filter((_, index) => index !== paragraphIndex);
      body[sectionIndex] = section;
      return { ...prev, body };
    });
    setDirty(true);
  }, []);

  const value = useMemo(
    () => ({
      editing: true,
      draft,
      updateField,
      updateBodyField,
      updateBodyCell,
      setBodySectionColumns,
      appendBodySection,
      removeBodySection,
      appendParagraph,
      removeParagraph,
      dirty,
      markClean: () => setDirty(false),
    }),
    [
      draft,
      updateField,
      updateBodyField,
      updateBodyCell,
      setBodySectionColumns,
      appendBodySection,
      removeBodySection,
      appendParagraph,
      removeParagraph,
      dirty,
    ],
  );

  return <CmsArticleEditContext.Provider value={value}>{children}</CmsArticleEditContext.Provider>;
}

export function useCmsArticleEditOptional() {
  return useContext(CmsArticleEditContext);
}

export function useCmsArticleEdit() {
  const ctx = useContext(CmsArticleEditContext);
  if (!ctx) throw new Error('useCmsArticleEdit must be used within CmsArticleEditProvider');
  return ctx;
}
