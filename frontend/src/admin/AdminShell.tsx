import { NavLink, Outlet, Navigate, useMatch } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { adminPath, publicPath } from '../routes/paths';

const tabs = [
  { to: adminPath.root, label: 'Overview', end: true },
  { to: adminPath.pages, label: 'Pages' },
  { to: adminPath.articles, label: 'Articles' },
  { to: adminPath.podcasts, label: 'Podcasts' },
  { to: adminPath.media, label: 'Media' },
  { to: adminPath.inquiries, label: 'Inquiries' },
];

export default function AdminShell() {
  const { user, logout } = useAuth();
  const livePageEdit = useMatch('/admin/pages/:slug');
  const liveArticleEdit = useMatch('/admin/articles/:slug');

  if (!user?.is_staff) {
    return <Navigate to={adminPath.login} replace />;
  }

  if (livePageEdit || liveArticleEdit) {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen bg-[#eef2f6]">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-gold-dark">Blockpress</p>
            <h1 className="text-lg font-semibold text-navy-900">Site Admin</h1>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <a href={publicPath.home} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-navy-900">View site</a>
            <button type="button" onClick={logout} className="rounded-lg border border-gray-300 px-3 py-1.5 hover:bg-gray-50">Sign out</button>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-wrap gap-2 border-b border-gray-200 pb-3">
          {tabs.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive ? 'bg-navy-900 text-white' : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              {tab.label}
            </NavLink>
          ))}
        </div>
        <Outlet />
      </div>
    </div>
  );
}
