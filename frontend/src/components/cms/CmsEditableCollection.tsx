import { type ElementType, type ReactNode } from 'react';
import { asArray, getByPath } from '../../lib/cmsPaths';
import { useCmsPageEditOptional } from '../../context/CmsPageEditContext';

type ColumnCount = 1 | 2 | 3 | 4;

const gridColumnClasses: Record<ColumnCount, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 md:grid-cols-3',
  4: 'grid-cols-2 sm:grid-cols-4',
};

type CmsEditableCollectionProps<T> = {
  path: string;
  data?: Record<string, unknown>;
  layout?: 'list' | 'grid';
  columns?: ColumnCount;
  columnsPath?: string;
  as?: ElementType;
  className?: string;
  itemClassName?: string;
  createItem: () => T;
  fallbackItems?: T[];
  minItems?: number;
  maxItems?: number;
  addLabel?: string;
  getItemKey?: (item: T, index: number) => string;
  renderItem: (item: T, index: number) => ReactNode;
};

function resolveColumns(
  source: Record<string, unknown>,
  columnsPath: string | undefined,
  defaultColumns: ColumnCount,
): ColumnCount {
  if (!columnsPath) return defaultColumns;
  const value = getByPath(source, columnsPath);
  if (typeof value === 'number' && value >= 1 && value <= 4) {
    return value as ColumnCount;
  }
  return defaultColumns;
}

export default function CmsEditableCollection<T>({
  path,
  data,
  layout = 'grid',
  columns = 2,
  columnsPath,
  as: Wrapper = layout === 'list' ? 'ul' : 'div',
  className,
  itemClassName,
  createItem,
  fallbackItems = [],
  minItems = 0,
  maxItems = 24,
  addLabel = 'Add item',
  getItemKey,
  renderItem,
}: CmsEditableCollectionProps<T>) {
  const edit = useCmsPageEditOptional();
  const source = data ?? edit?.data ?? {};
  const storedItems = asArray<T>(getByPath(source, path));
  const items = storedItems.length > 0 ? storedItems : fallbackItems;
  const columnCount = resolveColumns(source, columnsPath, columns);
  const canEdit = Boolean(edit?.editing);
  const canAdd = canEdit && items.length < maxItems;
  const canRemove = canEdit && items.length > minItems;

  const handleAdd = () => {
    if (!edit || !canAdd) return;
    if (storedItems.length === 0 && fallbackItems.length > 0) {
      edit.updateField(path, [...structuredClone(fallbackItems), createItem()]);
      return;
    }
    edit.appendArrayItem(path, createItem());
  };

  const handleRemove = (index: number) => {
    if (!edit || !canRemove) return;
    if (storedItems.length === 0 && fallbackItems.length > 0) {
      const next = structuredClone(fallbackItems);
      next.splice(index, 1);
      edit.updateField(path, next);
      return;
    }
    edit.removeArrayItem(path, index);
  };

  const handleColumnsChange = (next: ColumnCount) => {
    if (!edit || !columnsPath) return;
    edit.updateField(columnsPath, next);
  };

  const wrapperClass =
    layout === 'grid'
      ? [className, 'grid gap-4', gridColumnClasses[columnCount]].filter(Boolean).join(' ')
      : className;

  const ItemTag: ElementType = layout === 'list' ? 'li' : 'div';

  return (
    <div className="cms-editable-collection">
      {canEdit && columnsPath && layout === 'grid' && (
        <div className="cms-collection-toolbar mb-3 flex flex-wrap items-center gap-2 rounded-lg border border-dashed border-gold/40 bg-gold/5 px-3 py-2">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-navy-700">
            Columns
          </span>
          {([1, 2, 3, 4] as const).map((count) => (
            <button
              key={count}
              type="button"
              onClick={() => handleColumnsChange(count)}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                columnCount === count
                  ? 'bg-navy-900 text-white'
                  : 'bg-white text-navy-800 ring-1 ring-navy-900/10 hover:bg-navy-50'
              }`}
            >
              {count}
            </button>
          ))}
        </div>
      )}

      <Wrapper className={wrapperClass}>
        {items.map((item, index) => {
          const key = getItemKey?.(item, index) ?? `${path}-${index}`;
          return (
            <ItemTag
              key={key}
              className={`${itemClassName ?? ''} ${canEdit ? 'cms-collection-item relative' : ''}`.trim()}
            >
              {canEdit && canRemove && (
                <button
                  type="button"
                  onClick={() => handleRemove(index)}
                  className="cms-collection-remove"
                  aria-label={`Remove item ${index + 1}`}
                  title="Remove"
                >
                  ×
                </button>
              )}
              {renderItem(item, index)}
            </ItemTag>
          );
        })}
      </Wrapper>

      {canEdit && canAdd && (
        <button type="button" onClick={handleAdd} className="cms-collection-add">
          + {addLabel}
        </button>
      )}
    </div>
  );
}
