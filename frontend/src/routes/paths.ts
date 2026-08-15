export const adminPath = {
  root: '/admin',
  login: '/admin/login',
  pages: '/admin/pages',
  pageEdit: (slug: string) => `/admin/pages/${slug}`,
  articles: '/admin/articles',
  articleEdit: (slug: string) => `/admin/articles/${slug}`,
  articleNew: '/admin/articles/new',
  podcasts: '/admin/podcasts',
  media: '/admin/media',
  inquiries: '/admin/inquiries',
} as const;

export const publicPath = {
  home: '/',
  page: (slug: string) => (slug === 'home' ? '/' : `/${slug}`),
  articles: '/articles',
  article: (slug: string) => `/articles/${slug}`,
  contact: '/contact',
} as const;
