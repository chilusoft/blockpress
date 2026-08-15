import { useEffect, useState } from 'react';
import { listCmsMedia, type CmsMediaItem } from '../../services/cmsAdminService';

type MediaPickerProps = {
  value: string;
  onChange: (url: string) => void;
  accept?: string;
  label?: string;
};

export default function MediaPicker({ value, onChange, accept = 'image/*', label = 'Media' }: MediaPickerProps) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<CmsMediaItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    listCmsMedia()
      .then(setItems)
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, [open]);

  const filtered = accept.includes('image')
    ? items.filter((item) => item.mime_type.startsWith('image/'))
    : accept.includes('audio')
      ? items.filter((item) => item.mime_type.startsWith('audio/'))
      : items;

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://..."
          className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm"
        />
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-navy-900 hover:bg-gray-50"
        >
          Browse library
        </button>
      </div>

      {value && accept.includes('image') && (
        <img src={value} alt="" className="mt-2 h-24 w-auto rounded-lg border border-gray-200 object-cover" />
      )}

      {open && (
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          {loading ? (
            <p className="text-sm text-gray-500">Loading media…</p>
          ) : filtered.length === 0 ? (
            <p className="text-sm text-gray-500">No matching files in the media library yet.</p>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onChange(item.url);
                    setOpen(false);
                  }}
                  className="rounded-lg border border-gray-200 p-2 text-left hover:border-gold hover:bg-gold/5"
                >
                  {item.mime_type.startsWith('image/') ? (
                    <img src={item.url} alt={item.alt_text || item.title} className="mb-2 h-20 w-full rounded object-cover" />
                  ) : (
                    <div className="mb-2 flex h-20 items-center justify-center rounded bg-gray-100 text-xs text-gray-500">
                      {item.mime_type.split('/')[0]}
                    </div>
                  )}
                  <span className="block truncate text-xs font-medium text-gray-800">{item.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
