import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { setByPath, appendToPathArray, removeFromPathArray, moveArrayItem, duplicateArrayItem } from '../lib/cmsPaths';

type CmsPageEditContextValue = {
  editing: boolean;
  slug: string;
  data: Record<string, unknown>;
  meta: { title: string; description: string };
  isPublished: boolean;
  setIsPublished: (value: boolean) => void;
  updateField: (path: string, value: unknown) => void;
  appendArrayItem: (path: string, item: unknown) => void;
  removeArrayItem: (path: string, index: number) => void;
  moveArrayItem: (path: string, fromIndex: number, toIndex: number) => void;
  duplicateArrayItem: (path: string, index: number) => void;
  setMeta: (meta: Partial<{ title: string; description: string }>) => void;
  dirty: boolean;
  markClean: () => void;
};

const CmsPageEditContext = createContext<CmsPageEditContextValue | null>(null);

export function CmsPageEditProvider({
  slug,
  initialData,
  initialMeta,
  initialPublished,
  editing = false,
  children,
}: {
  slug: string;
  initialData: Record<string, unknown>;
  initialMeta: { title: string; description: string };
  initialPublished: boolean;
  editing?: boolean;
  children: ReactNode;
}) {
  const [data, setData] = useState(initialData);
  const [meta, setMetaState] = useState(initialMeta);
  const [isPublished, setIsPublishedState] = useState(initialPublished);
  const [dirty, setDirty] = useState(false);

  const setIsPublished = useCallback((value: boolean) => {
    setIsPublishedState(value);
    setDirty(true);
  }, []);

  const updateField = useCallback((path: string, value: unknown) => {
    setData((prev) => setByPath(prev, path, value));
    setDirty(true);
  }, []);

  const appendArrayItem = useCallback((path: string, item: unknown) => {
    setData((prev) => appendToPathArray(prev, path, item));
    setDirty(true);
  }, []);

  const removeArrayItem = useCallback((path: string, index: number) => {
    setData((prev) => removeFromPathArray(prev, path, index));
    setDirty(true);
  }, []);

  const moveArrayItemFn = useCallback((path: string, fromIndex: number, toIndex: number) => {
    setData((prev) => moveArrayItem(prev, path, fromIndex, toIndex));
    setDirty(true);
  }, []);

  const duplicateArrayItemFn = useCallback((path: string, index: number) => {
    setData((prev) => duplicateArrayItem(prev, path, index));
    setDirty(true);
  }, []);

  const setMeta = useCallback((patch: Partial<{ title: string; description: string }>) => {
    setMetaState((prev) => ({ ...prev, ...patch }));
    setDirty(true);
  }, []);

  const value = useMemo(
    () => ({
      editing,
      slug,
      data,
      meta,
      isPublished,
      setIsPublished,
      updateField,
      appendArrayItem,
      removeArrayItem,
      moveArrayItem: moveArrayItemFn,
      duplicateArrayItem: duplicateArrayItemFn,
      setMeta,
      dirty,
      markClean: () => setDirty(false),
    }),
    [editing, slug, data, meta, isPublished, updateField, appendArrayItem, removeArrayItem, moveArrayItemFn, duplicateArrayItemFn, setMeta, dirty],
  );

  return <CmsPageEditContext.Provider value={value}>{children}</CmsPageEditContext.Provider>;
}

export function useCmsPageEdit() {
  const ctx = useContext(CmsPageEditContext);
  if (!ctx) throw new Error('useCmsPageEdit must be used within CmsPageEditProvider');
  return ctx;
}

export function useCmsPageEditOptional() {
  return useContext(CmsPageEditContext);
}
