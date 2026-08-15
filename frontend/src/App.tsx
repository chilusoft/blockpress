import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import LoginPage from './auth/LoginPage';
import AdminShell from './admin/AdminShell';
import AdminDashboard from './admin/AdminDashboard';
import AdminPages from './admin/AdminPages';
import AdminPageEditor from './admin/AdminPageEditor';
import SiteCmsArticles from './admin/SiteCmsArticles';
import SiteCmsArticleEdit from './admin/SiteCmsArticleEdit';
import SiteCmsPodcasts from './admin/SiteCmsPodcasts';
import SiteCmsMedia from './admin/SiteCmsMedia';
import SiteCmsInquiries from './admin/SiteCmsInquiries';
import PublicLayout from './public/PublicLayout';
import DynamicPage from './public/DynamicPage';
import ArticleListPage from './public/ArticleListPage';
import ArticlePage from './public/ArticlePage';
import ContactPage from './public/ContactPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route index element={<DynamicPage slug="home" />} />
            <Route path="about" element={<DynamicPage slug="about" />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="articles" element={<ArticleListPage />} />
            <Route path="articles/:slug" element={<ArticlePage />} />
            <Route path=":slug" element={<DynamicPage />} />
          </Route>

          <Route path="/admin/login" element={<LoginPage />} />
          <Route path="/admin" element={<AdminShell />}>
            <Route index element={<AdminDashboard />} />
            <Route path="pages" element={<AdminPages />} />
            <Route path="pages/:slug" element={<AdminPageEditor />} />
            <Route path="articles" element={<SiteCmsArticles />} />
            <Route path="articles/:slug" element={<SiteCmsArticleEdit />} />
            <Route path="podcasts" element={<SiteCmsPodcasts />} />
            <Route path="media" element={<SiteCmsMedia />} />
            <Route path="inquiries" element={<SiteCmsInquiries />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
