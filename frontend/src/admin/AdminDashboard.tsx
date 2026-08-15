import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import { adminPath } from '../routes/paths';
import { getCmsAdminOverview, type CmsAdminOverview } from '../services/cmsAdminService';

const cards = [
  { key: 'pages', label: 'Pages', to: adminPath.pages },
  { key: 'articles', label: 'Articles', to: adminPath.articles },
  { key: 'podcasts', label: 'Podcasts', to: adminPath.podcasts },
  { key: 'media', label: 'Media files', to: adminPath.media },
  { key: 'inquiries', label: 'Unread inquiries', to: adminPath.inquiries },
] as const;

export default function AdminDashboard() {
  const [stats, setStats] = useState<CmsAdminOverview | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getCmsAdminOverview()
      .then(setStats)
      .catch(() => setError('Could not load CMS overview.'));
  }, []);

  if (!stats && !error) return <LoadingSpinner label="Loading dashboard…" />;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {error && <p className="col-span-full text-sm text-red-600">{error}</p>}
      {stats && cards.map((card) => (
        <Link key={card.key} to={card.to} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-gold/40 hover:shadow-md">
          <p className="text-sm text-gray-500">{card.label}</p>
          <p className="mt-2 text-3xl font-bold text-navy-900">{stats[card.key]}</p>
        </Link>
      ))}
    </div>
  );
}
