import { type ReactNode } from 'react';
import { useCmsArticleEditOptional } from '../../context/CmsArticleEditContext';

type CmsArticleEditableCollectionProps = {
  layout?: 'list' | 'grid';
  columns?: 1 | 2 | 3;
  className?: string;
  itemClassName?: string;
  addLabel?: string;
  minItems?: number;
  itemCount?: number;
  onAdd?: () => void;
  onRemove?: (index: number) => void;
  children: ReactNode;
};

const gridColumnClasses = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 md:grid-cols-3',
} as const;

export default function CmsArticleEditableCollection({
  layout = 'list',
  columns = 1,
  className,
  addLabel = 'Add item',
  children,
  onAdd,
}: CmsArticleEditableCollectionProps) {
  const edit = useCmsArticleEditOptional();
  const canEdit = Boolean(edit?.editing && onAdd);
  const canAdd = Boolean(canEdit && onAdd);

  const wrapperClass =
    layout === 'grid'
      ? [className, 'grid gap-6', gridColumnClasses[columns]].filter(Boolean).join(' ')
      : className;

  return (
    <div className="cms-editable-collection">
      <div className={wrapperClass}>{children}</div>
      {canEdit && canAdd && onAdd && (
        <button type="button" onClick={onAdd} className="cms-collection-add">
          + {addLabel}
        </button>
      )}
    </div>
  );
}

export function CmsArticleCollectionItem({
  index,
  onRemove,
  className,
  children,
  minItems = 1,
  itemCount = 1,
}: {
  index: number;
  onRemove?: (index: number) => void;
  className?: string;
  children: ReactNode;
  minItems?: number;
  itemCount?: number;
}) {
  const edit = useCmsArticleEditOptional();
  const canRemove = Boolean(edit?.editing && onRemove && itemCount > minItems);

  return (
    <div className={`${className ?? ''} ${canRemove ? 'cms-collection-item relative' : ''}`.trim()}>
      {canRemove && (
        <button
          type="button"
          onClick={() => onRemove?.(index)}
          className="cms-collection-remove"
          aria-label={`Remove item ${index + 1}`}
          title="Remove"
        >
          ×
        </button>
      )}
      {children}
    </div>
  );
}
