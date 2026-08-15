import { useEffect, useState } from 'react';
import MediaPicker from '../components/cms/MediaPicker';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  createCmsAdminPodcast,
  deleteCmsAdminPodcast,
  listCmsAdminPodcasts,
  updateCmsAdminPodcast,
  type CmsAdminPodcast,
} from '../services/cmsAdminService';

const emptyPodcast = (): Partial<CmsAdminPodcast> => ({
  episode: '',
  title: '',
  excerpt: '',
  guest: '',
  duration: '',
  audio_url: '',
  published_at: '',
  is_published: false,
});

export default function SiteCmsPodcasts() {
  const [podcasts, setPodcasts] = useState<CmsAdminPodcast[]>([]);
  const [draft, setDraft] = useState<Partial<CmsAdminPodcast> | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const reload = () => {
    setLoading(true);
    listCmsAdminPodcasts()
      .then(setPodcasts)
      .catch(() => setError('Could not load podcasts.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    reload();
  }, []);

  const handleSave = async () => {
    if (!draft) return;
    setSaving(true);
    setError('');
    try {
      if (draft.id) {
        await updateCmsAdminPodcast(draft.id, draft);
      } else {
        await createCmsAdminPodcast(draft);
      }
      setDraft(null);
      reload();
    } catch {
      setError('Could not save podcast.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this episode?')) return;
    try {
      await deleteCmsAdminPodcast(id);
      reload();
    } catch {
      setError('Could not delete podcast.');
    }
  };

  if (loading) return <LoadingSpinner label="Loading podcasts…" />;

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setDraft(emptyPodcast())}
          className="rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
        >
          New episode
        </button>
      </div>

      {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      {draft && (
        <div className="grid gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h4 className="font-semibold text-navy-900">{draft.id ? 'Edit episode' : 'New episode'}</h4>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Episode</span>
              <input value={draft.episode || ''} onChange={(e) => setDraft({ ...draft, episode: e.target.value })} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Duration</span>
              <input value={draft.duration || ''} onChange={(e) => setDraft({ ...draft, duration: e.target.value })} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" />
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="font-medium text-gray-700">Title</span>
              <input value={draft.title || ''} onChange={(e) => setDraft({ ...draft, title: e.target.value })} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" />
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="font-medium text-gray-700">Excerpt</span>
              <textarea value={draft.excerpt || ''} onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })} rows={3} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Guest</span>
              <input value={draft.guest || ''} onChange={(e) => setDraft({ ...draft, guest: e.target.value })} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Published date</span>
              <input type="date" value={draft.published_at || ''} onChange={(e) => setDraft({ ...draft, published_at: e.target.value })} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" />
            </label>
            <div className="sm:col-span-2">
              <MediaPicker value={draft.audio_url || ''} onChange={(url) => setDraft({ ...draft, audio_url: url })} accept="audio/*" label="Audio file" />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={Boolean(draft.is_published)} onChange={(e) => setDraft({ ...draft, is_published: e.target.checked })} />
              <span className="font-medium text-gray-700">Published</span>
            </label>
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={handleSave} disabled={saving} className="rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60">
              {saving ? 'Saving…' : 'Save episode'}
            </button>
            <button type="button" onClick={() => setDraft(null)} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-left text-gray-500">
              <tr>
                <th className="px-4 py-3 font-medium">Episode</th>
                <th className="px-4 py-3 font-medium">Title</th>
                <th className="px-4 py-3 font-medium">Guest</th>
                <th className="px-4 py-3 font-medium">Published</th>
                <th className="px-4 py-3 font-medium" />
              </tr>
            </thead>
            <tbody>
              {podcasts.map((podcast) => (
                <tr key={podcast.id} className="border-t border-gray-100">
                  <td className="px-4 py-3">{podcast.episode}</td>
                  <td className="px-4 py-3">{podcast.title}</td>
                  <td className="px-4 py-3">{podcast.guest}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs ${podcast.is_published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                      {podcast.is_published ? 'Yes' : 'Draft'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right space-x-3">
                    <button type="button" onClick={() => setDraft(podcast)} className="font-medium text-navy-900 hover:text-gold">
                      Edit
                    </button>
                    <button type="button" onClick={() => handleDelete(podcast.id)} className="text-red-600 hover:text-red-800">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
