import { apiFetch } from '../api/client';

export interface CmsAdminOverview {
  pages: number;
  articles: number;
  podcasts: number;
  inquiries: number;
  media: number;
}

export interface CmsAdminPage {
  slug: string;
  title: string;
  meta_title: string;
  meta_description: string;
  data: Record<string, unknown>;
  is_published: boolean;
  updated_at: string;
}

export interface CmsAdminArticle {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  read_time: string;
  accent: string;
  image_url: string;
  body: CmsArticleBodySection[];
  tags: string[];
  published_at: string | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export type CmsArticleBodySection = {
  heading?: string;
  paragraphs?: string[];
  columns?: 1 | 2 | 3 | 4;
  cells?: { title?: string; body: string }[];
};

export interface CmsAdminPodcast {
  id: number;
  episode: string;
  title: string;
  excerpt: string;
  guest: string;
  duration: string;
  audio_url: string;
  published_at: string | null;
  is_published: boolean;
  created_at: string;
}

export interface CmsAdminInquiry {
  id: number;
  name: string;
  email: string;
  company: string;
  role: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface CmsMediaItem {
  id: number;
  title: string;
  url: string;
  alt_text: string;
  mime_type: string;
  file_size: number;
  uploaded_by_name: string;
  created_at: string;
}

export const getCmsAdminOverview = () => apiFetch<CmsAdminOverview>('/cms/admin/overview/');
export const listCmsAdminPages = () => apiFetch<CmsAdminPage[]>('/cms/admin/pages/');
export const getCmsAdminPage = (slug: string) => apiFetch<CmsAdminPage>(`/cms/admin/pages/${encodeURIComponent(slug)}/`);
export const createCmsAdminPage = (data: Partial<CmsAdminPage>) =>
  apiFetch<CmsAdminPage>('/cms/admin/pages/', { method: 'POST', body: JSON.stringify(data) });
export const updateCmsAdminPage = (slug: string, data: Partial<CmsAdminPage>) =>
  apiFetch<CmsAdminPage>(`/cms/admin/pages/${encodeURIComponent(slug)}/`, { method: 'PATCH', body: JSON.stringify(data) });

export const listCmsAdminArticles = () => apiFetch<CmsAdminArticle[]>('/cms/admin/articles/');
export const getCmsAdminArticle = (slug: string) => apiFetch<CmsAdminArticle>(`/cms/admin/articles/${encodeURIComponent(slug)}/`);
export const createCmsAdminArticle = (data: Partial<CmsAdminArticle>) =>
  apiFetch<CmsAdminArticle>('/cms/admin/articles/', { method: 'POST', body: JSON.stringify(data) });
export const updateCmsAdminArticle = (slug: string, data: Partial<CmsAdminArticle>) =>
  apiFetch<CmsAdminArticle>(`/cms/admin/articles/${encodeURIComponent(slug)}/`, { method: 'PATCH', body: JSON.stringify(data) });
export const deleteCmsAdminArticle = (slug: string) =>
  apiFetch<void>(`/cms/admin/articles/${encodeURIComponent(slug)}/`, { method: 'DELETE' });

export const listCmsAdminPodcasts = () => apiFetch<CmsAdminPodcast[]>('/cms/admin/podcasts/');
export const createCmsAdminPodcast = (data: Partial<CmsAdminPodcast>) =>
  apiFetch<CmsAdminPodcast>('/cms/admin/podcasts/', { method: 'POST', body: JSON.stringify(data) });
export const updateCmsAdminPodcast = (id: number, data: Partial<CmsAdminPodcast>) =>
  apiFetch<CmsAdminPodcast>(`/cms/admin/podcasts/${id}/`, { method: 'PATCH', body: JSON.stringify(data) });
export const deleteCmsAdminPodcast = (id: number) =>
  apiFetch<void>(`/cms/admin/podcasts/${id}/`, { method: 'DELETE' });

export const listCmsAdminInquiries = () => apiFetch<CmsAdminInquiry[]>('/cms/admin/inquiries/');
export const updateCmsAdminInquiry = (id: number, data: Partial<CmsAdminInquiry>) =>
  apiFetch<CmsAdminInquiry>(`/cms/admin/inquiries/${id}/`, { method: 'PATCH', body: JSON.stringify(data) });
export const deleteCmsAdminInquiry = (id: number) =>
  apiFetch<void>(`/cms/admin/inquiries/${id}/`, { method: 'DELETE' });

export const listCmsMedia = () => apiFetch<CmsMediaItem[]>('/cms/admin/media/');
export const uploadCmsMedia = (file: File, title?: string, altText?: string) => {
  const form = new FormData();
  form.append('file', file);
  if (title) form.append('title', title);
  if (altText) form.append('alt_text', altText);
  return apiFetch<CmsMediaItem>('/cms/admin/media/', { method: 'POST', body: form });
};
export const deleteCmsMedia = (id: number) => apiFetch<void>(`/cms/admin/media/${id}/`, { method: 'DELETE' });

export function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
