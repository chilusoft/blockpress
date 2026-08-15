import { useEffect, useRef, useState } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  deleteCmsMedia,
  formatBytes,
  listCmsMedia,
  uploadCmsMedia,
  type CmsMediaItem,
} from '../services/cmsAdminService';

export default function SiteCmsMedia() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [items, setItems] = useState<CmsMediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const reload = () => {
    setLoading(true);
    listCmsMedia()
      .then(setItems)
      .catch(() => setError('Could not load media library.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    reload();
  }, []);

  const handleUpload = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploading(true);
    setError('');
    setMessage('');
    try {
      for (const file of Array.from(files)) {
        await uploadCmsMedia(file);
      }
      setMessage(`${files.length} file(s) uploaded.`);
      reload();
    } catch {
      setError('Upload failed.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const handleDelete = async (item: CmsMediaItem) => {
    if (!window.confirm(`Delete ${item.title}?`)) return;
    try {
      await deleteCmsMedia(item.id);
      reload();
    } catch {
      setError('Could not delete file.');
    }
  };

  const copyUrl = async (url: string) => {
    await navigator.clipboard.writeText(url);
    setMessage('URL copied to clipboard.');
  };

  if (loading) return <LoadingSpinner label="Loading media library…" />;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-dashed border-gray-300 bg-white p-6 text-center shadow-sm">
        <p className="text-sm text-gray-600">Upload images, audio, PDFs, and other public site assets.</p>
        <input
          ref={inputRef}
          type="file"
          multiple
          className="mt-4 block w-full text-sm"
          onChange={(e) => handleUpload(e.target.files)}
        />
        {uploading && <p className="mt-2 text-sm text-gray-500">Uploading…</p>}
      </div>

      {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      {message && <p className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">{message}</p>}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            {item.mime_type.startsWith('image/') ? (
              <img src={item.url} alt={item.alt_text || item.title} className="mb-3 h-40 w-full rounded-lg object-cover" />
            ) : (
              <div className="mb-3 flex h-40 items-center justify-center rounded-lg bg-gray-100 text-sm text-gray-500">
                {item.mime_type}
              </div>
            )}
            <div className="space-y-1">
              <p className="truncate font-medium text-navy-900">{item.title}</p>
              <p className="text-xs text-gray-500">{formatBytes(item.file_size)} · {item.uploaded_by_name || 'Unknown'}</p>
              <p className="truncate text-xs text-gray-400">{item.url}</p>
            </div>
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => copyUrl(item.url)} className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium hover:bg-gray-50">
                Copy URL
              </button>
              <button type="button" onClick={() => handleDelete(item)} className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
