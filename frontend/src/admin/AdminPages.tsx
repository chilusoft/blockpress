import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import { adminPath, publicPath } from '../routes/paths';
import { listCmsAdminPages, type CmsAdminPage } from '../services/cmsAdminService';

export default function AdminPages() {
  const [pages, setPages] = useState<CmsAdminPage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listCmsAdminPages().then(setPages).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner label="Loading pages…" />;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {pages.map((page) => (
        <div key={page.slug} className="flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500">{page.slug}</p>
          <h3 className="mt-1 text-lg font-semibold text-navy-900">{page.title}</h3>
          <p className="mt-2 flex-1 text-sm text-gray-600">
            {page.is_published ? 'Published' : 'Draft'} · updated {new Date(page.updated_at).toLocaleDateString()}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to={adminPath.pageEdit(page.slug)} className="rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800">
              Block editor
            </Link>
            <a href={publicPath.page(page.slug)} target="_blank" rel="noreferrer" className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
              View live
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
