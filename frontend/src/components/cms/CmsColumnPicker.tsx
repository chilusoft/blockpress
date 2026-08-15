import type { ColumnCount } from '../../data/cmsBlocks';

type CmsColumnPickerProps = {
  value: ColumnCount;
  onChange: (columns: ColumnCount) => void;
  label?: string;
  className?: string;
};

export default function CmsColumnPicker({
  value,
  onChange,
  label = 'Columns',
  className,
}: CmsColumnPickerProps) {
  return (
    <div
      className={`cms-collection-toolbar flex flex-wrap items-center gap-2 rounded-lg border border-dashed border-gold/40 bg-gold/5 px-3 py-2 ${className ?? ''}`.trim()}
    >
      <span className="text-[11px] font-semibold uppercase tracking-wide text-navy-700">{label}</span>
      {([1, 2, 3, 4] as const).map((count) => (
        <button
          key={count}
          type="button"
          onClick={() => onChange(count)}
          className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
            value === count
              ? 'bg-navy-900 text-white'
              : 'bg-white text-navy-800 ring-1 ring-navy-900/10 hover:bg-navy-50'
          }`}
        >
          {count}
        </button>
      ))}
    </div>
  );
}
