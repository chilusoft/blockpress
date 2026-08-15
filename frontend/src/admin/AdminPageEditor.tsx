import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import CmsEditPreviewFrame from '../components/cms/CmsEditPreviewFrame';
import LoadingSpinner from '../components/LoadingSpinner';
import { CmsPageEditProvider, useCmsPageEdit } from '../context/CmsPageEditContext';
import { normalizeCmsPageData } from '../lib/cmsNormalize';
import { PageContent } from '../public/PageContent';
import { adminPath } from '../routes/paths';
import { getCmsAdminPage, listCmsAdminPages, updateCmsAdminPage } from '../services/cmsAdminService';

function LiveEditorInner({ slug, pageTitle }: { slug: string; pageTitle: string }) {
  const navigate = useNavigate();
  const ctx = useCmsPageEdit();
  const [pages, setPages] = useState<Array<{ slug: string; title: string }>>([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    listCmsAdminPages().then((items) => setPages(items.map((p) => ({ slug: p.slug, title: p.title }))));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setError('');
    setMessage('');
    try {
      await updateCmsAdminPage(slug, {
        meta_title: ctx.meta.title,
        meta_description: ctx.meta.description,
        is_published: ctx.isPublished,
        data: ctx.data,
      });
      ctx.markClean();
      setMessage('Changes saved.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="cms-live-editor flex flex-col">
      <div className="sticky top-0 z-[60] border-b border-gray-200 bg-white/95 px-4 py-3 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3">
          <button type="button" onClick={() => navigate(adminPath.pages)} className="text-sm font-medium text-gray-600 hover:text-navy-900">
            ← Pages
          </button>
          <select
            value={slug}
            onChange={(e) => navigate(adminPath.pageEdit(e.target.value))}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-navy-900"
          >
            {pages.map((page) => (
              <option key={page.slug} value={page.slug}>{page.title}</option>
            ))}
          </select>
          <span className="hidden text-xs text-gray-500 sm:inline">{pageTitle}</span>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" checked={ctx.isPublished} onChange={(e) => ctx.setIsPublished(e.target.checked)} />
              Published
            </label>
            <button type="button" disabled={saving} onClick={handleSave} className="rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60">
              {saving ? 'Saving…' : ctx.dirty ? 'Save changes' : 'Saved'}
            </button>
          </div>
        </div>
        {(message || error) && <p className={`mx-auto mt-2 max-w-6xl text-sm ${error ? 'text-red-600' : 'text-green-700'}`}>{error || message}</p>}
        <div className="mx-auto mt-3 grid max-w-6xl gap-3 sm:grid-cols-2">
          <label className="block text-xs">
            <span className="font-medium text-gray-600">SEO title</span>
            <input value={ctx.meta.title} onChange={(e) => ctx.setMeta({ title: e.target.value })} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" />
          </label>
          <label className="block text-xs">
            <span className="font-medium text-gray-600">SEO description</span>
            <input value={ctx.meta.description} onChange={(e) => ctx.setMeta({ description: e.target.value })} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" />
          </label>
        </div>
      </div>
      <CmsEditPreviewFrame>
        <div className="public-site">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <PageContent slug={slug} data={ctx.data} />
          </div>
        </div>
      </CmsEditPreviewFrame>
    </div>
  );
}

export default function AdminPageEditor() {
  const { slug = 'home' } = useParams();
  const [loading, setLoading] = useState(true);
  const [initial, setInitial] = useState<{
    data: Record<string, unknown>;
    meta: { title: string; description: string };
    isPublished: boolean;
    title: string;
  } | null>(null);

  useEffect(() => {
    setLoading(true);
    getCmsAdminPage(slug)
      .then((page) => {
        setInitial({
          data: normalizeCmsPageData(slug, page.data ?? {}),
          meta: { title: page.meta_title || page.title, description: page.meta_description || '' },
          isPublished: page.is_published,
          title: page.title,
        });
      })
      .catch(() => {
        setInitial(null);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <LoadingSpinner label="Loading editor…" />;
  if (!initial) {
    return (
      <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
        Page not found. <Link to={adminPath.pages} className="underline">Back to pages</Link>
      </div>
    );
  }

  return (
    <CmsPageEditProvider
      slug={slug}
      initialData={initial.data}
      initialMeta={initial.meta}
      initialPublished={initial.isPublished}
      editing
    >
      <LiveEditorInner slug={slug} pageTitle={initial.title} />
    </CmsPageEditProvider>
  );
}
