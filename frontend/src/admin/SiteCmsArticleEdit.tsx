import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ArticlePreview from '../components/cms/ArticlePreview';
import CmsEditPreviewFrame from '../components/cms/CmsEditPreviewFrame';
import MediaPicker from '../components/cms/MediaPicker';
import LoadingSpinner from '../components/LoadingSpinner';
import { CmsArticleEditProvider, useCmsArticleEdit } from '../context/CmsArticleEditContext';
import { adminPath } from '../routes/paths';
import {
  createCmsAdminArticle,
  getCmsAdminArticle,
  slugify,
  updateCmsAdminArticle,
  type CmsAdminArticle,
} from '../services/cmsAdminService';
import type { CmsArticle } from '../services/cmsService';

function toPreviewArticle(article: CmsAdminArticle): CmsArticle {
  return {
    slug: article.slug,
    category: article.category,
    title: article.title,
    excerpt: article.excerpt,
    author: article.author,
    readTime: article.read_time,
    accent: article.accent,
    imageUrl: article.image_url,
    body: article.body,
    tags: article.tags,
    publishedAt: article.published_at || '',
  };
}

function ArticleEditorInner({ isNew }: { isNew: boolean }) {
  const navigate = useNavigate();
  const { slug } = useParams();
  const ctx = useCmsArticleEdit();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleSave = async () => {
    setSaving(true);
    setError('');
    setMessage('');
    const payload = { ...ctx.draft };
    if (isNew && !payload.slug) {
      payload.slug = slugify(payload.title);
    }
    try {
      if (isNew) {
        const created = await createCmsAdminArticle(payload);
        ctx.markClean();
        navigate(adminPath.articleEdit(created.slug), { replace: true });
      } else {
        await updateCmsAdminArticle(slug!, payload);
        ctx.markClean();
        setMessage('Article saved.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="-mx-4 flex flex-col sm:-mx-6 lg:-mx-8">
      <div className="sticky top-0 z-[60] border-b border-gray-200 bg-white/95 px-4 py-3 shadow-sm backdrop-blur sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <Link to={adminPath.articles} className="text-sm font-medium text-gray-600 hover:text-navy-900">
            ← Articles
          </Link>
          <span className="text-sm font-medium text-navy-900">{isNew ? 'New article' : ctx.draft.title}</span>
          <span className="hidden text-xs text-gray-500 sm:inline">
            Rich text with Source Sans 3 & Fraunces — select text for formatting
          </span>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={ctx.draft.is_published}
                onChange={(e) => ctx.updateField('is_published', e.target.checked)}
              />
              Published
            </label>
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60"
            >
              {saving ? 'Saving…' : ctx.dirty ? 'Save changes' : 'Saved'}
            </button>
          </div>
        </div>
        {(message || error) && (
          <p className={`mt-2 text-sm ${error ? 'text-red-600' : 'text-green-700'}`}>{error || message}</p>
        )}
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block text-xs">
            <span className="font-medium text-gray-600">Slug</span>
            <input
              value={ctx.draft.slug}
              onChange={(e) => ctx.updateField('slug', e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm font-mono"
            />
          </label>
          <label className="block text-xs">
            <span className="font-medium text-gray-600">Published date</span>
            <input
              type="date"
              value={ctx.draft.published_at || ''}
              onChange={(e) => ctx.updateField('published_at', e.target.value || null)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block text-xs sm:col-span-2">
            <span className="font-medium text-gray-600">Accent gradient classes</span>
            <input
              value={ctx.draft.accent}
              onChange={(e) => ctx.updateField('accent', e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm font-mono"
            />
          </label>
          <div className="sm:col-span-2 lg:col-span-4">
            <MediaPicker
              value={ctx.draft.image_url}
              onChange={(url) => ctx.updateField('image_url', url)}
              label="Featured image"
            />
          </div>
        </div>
      </div>
      <CmsEditPreviewFrame className="min-h-0">
        <ArticlePreview article={toPreviewArticle(ctx.draft)} previewMode />
      </CmsEditPreviewFrame>
    </div>
  );
}

const emptyArticle = (): CmsAdminArticle => ({
  slug: '',
  category: 'General',
  title: 'New insight article',
  excerpt: 'Write a short summary that appears in listings and the article header.',
  author: 'TrustStar',
  read_time: '5 min read',
  accent: 'from-navy-900 via-navy-700 to-blue-700',
  image_url: '',
  body: [{ paragraphs: ['Start writing your article here.'] }],
  tags: [],
  published_at: null,
  is_published: false,
  created_at: '',
  updated_at: '',
});

export default function SiteCmsArticleEdit() {
  const { slug } = useParams();
  const isNew = slug === 'new';
  const [loading, setLoading] = useState(!isNew);
  const [initial, setInitial] = useState<CmsAdminArticle | null>(isNew ? emptyArticle() : null);

  useEffect(() => {
    if (isNew) return;
    getCmsAdminArticle(slug!)
      .then(setInitial)
      .catch(() => setInitial(emptyArticle()))
      .finally(() => setLoading(false));
  }, [isNew, slug]);

  if (loading || !initial) return <LoadingSpinner label="Loading article editor…" />;

  return (
    <CmsArticleEditProvider initial={initial}>
      <ArticleEditorInner isNew={isNew} />
    </CmsArticleEditProvider>
  );
}
