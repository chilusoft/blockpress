import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import { adminPath } from '../routes/paths';
import { deleteCmsAdminArticle, listCmsAdminArticles, type CmsAdminArticle } from '../services/cmsAdminService';

export default function SiteCmsArticles() {
  const [articles, setArticles] = useState<CmsAdminArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const reload = () => {
    setLoading(true);
    listCmsAdminArticles()
      .then(setArticles)
      .catch(() => setError('Could not load articles.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    reload();
  }, []);

  const handleDelete = async (slug: string) => {
    if (!window.confirm('Delete this article?')) return;
    try {
      await deleteCmsAdminArticle(slug);
      reload();
    } catch {
      setError('Could not delete article.');
    }
  };

  if (loading) return <LoadingSpinner label="Loading articles…" />;

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Link
          to={adminPath.articleNew}
          className="rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
        >
          New article
        </Link>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
        {error && <p className="border-b border-gray-200 px-4 py-3 text-sm text-red-600">{error}</p>}
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-left text-gray-500">
              <tr>
                <th className="px-4 py-3 font-medium">Title</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Published</th>
                <th className="px-4 py-3 font-medium" />
              </tr>
            </thead>
            <tbody>
              {articles.map((article) => (
                <tr key={article.slug} className="border-t border-gray-100">
                  <td className="px-4 py-3">
                    <div className="font-medium text-navy-900">{article.title}</div>
                    <div className="text-xs text-gray-500">{article.slug}</div>
                  </td>
                  <td className="px-4 py-3">{article.category}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs ${article.is_published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                      {article.is_published ? 'Yes' : 'Draft'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right space-x-3">
                    <Link to={adminPath.articleEdit(article.slug)} className="font-medium text-navy-900 hover:text-gold">
                      Edit
                    </Link>
                    <button type="button" onClick={() => handleDelete(article.slug)} className="text-red-600 hover:text-red-800">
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
