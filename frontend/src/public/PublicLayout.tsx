import { Link, Outlet } from 'react-router-dom';
import { publicPath } from '../routes/paths';

export default function PublicLayout() {
  return (
    <div className="public-site min-h-screen">
      <header className="border-b border-navy-900/10 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link to={publicPath.home} className="font-display text-xl font-semibold text-navy-900">
            Blockpress
          </Link>
          <nav className="flex flex-wrap items-center gap-4 text-sm font-medium text-navy-700">
            <Link to={publicPath.page('about')} className="hover:text-navy-900">About</Link>
            <Link to={publicPath.articles} className="hover:text-navy-900">Articles</Link>
            <Link to={publicPath.contact} className="hover:text-navy-900">Contact</Link>
            <Link to="/admin" className="rounded-lg bg-navy-900 px-3 py-1.5 text-white hover:bg-navy-800">Admin</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <Outlet />
      </main>
      <footer className="border-t border-navy-900/10 bg-white/60 py-8 text-center text-sm text-gray-500">
        Blockpress CMS — standalone block-based content management
      </footer>
    </div>
  );
}
