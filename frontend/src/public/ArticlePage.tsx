import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import ArticleBodySectionView from '../components/cms/ArticleBodySectionView';
import LoadingSpinner from '../components/LoadingSpinner';
import { publicPath } from '../routes/paths';
import { getCmsArticle } from '../services/cmsService';

export default function ArticlePage() {
  const { slug = '' } = useParams();
  const [article, setArticle] = useState<Awaited<ReturnType<typeof getCmsArticle>>>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    getCmsArticle(slug).then(setArticle).finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <LoadingSpinner label="Loading article…" />;
  if (!article) {
    return (
      <div>
        <p className="text-red-600">Article not found.</p>
        <Link to={publicPath.articles} className="mt-4 inline-block text-sm underline">Back to articles</Link>
      </div>
    );
  }

  return (
    <article>
      <p className="text-xs font-bold uppercase tracking-wide text-gold-dark">{article.category}</p>
      <h1 className="font-display mt-2 text-4xl font-semibold text-navy-900">{article.title}</h1>
      <p className="mt-2 text-sm text-gray-500">{article.author} · {article.readTime}</p>
      <p className="mt-6 text-lg leading-relaxed text-navy-700/80">{article.excerpt}</p>
      <div className="mt-10 space-y-10">
        {article.body.map((section, index) => (
          <ArticleBodySectionView key={index} section={section} />
        ))}
      </div>
    </article>
  );
}
