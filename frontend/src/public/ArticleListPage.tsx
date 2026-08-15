import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import { publicPath } from '../routes/paths';
import { getCmsArticles } from '../services/cmsService';

export default function ArticleListPage() {
  const [articles, setArticles] = useState<Awaited<ReturnType<typeof getCmsArticles>>>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCmsArticles().then(setArticles).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner label="Loading articles…" />;

  return (
    <div>
      <h1 className="font-display text-4xl font-semibold text-navy-900">Articles</h1>
      <p className="mt-2 text-navy-700/80">News and updates from the site.</p>
      <div className="mt-10 space-y-6">
        {(articles ?? []).map((article) => (
          <article key={article.slug} className="rounded-2xl border border-navy-900/10 bg-white/70 p-6">
            <p className="text-xs font-bold uppercase tracking-wide text-gold-dark">{article.category}</p>
            <h2 className="font-display mt-1 text-2xl font-semibold text-navy-900">
              <Link to={publicPath.article(article.slug)} className="hover:underline">{article.title}</Link>
            </h2>
            <p className="mt-2 text-sm text-navy-700/80">{article.excerpt}</p>
          </article>
        ))}
        {(articles ?? []).length === 0 && <p className="text-gray-500">No articles published yet.</p>}
      </div>
    </div>
  );
}
