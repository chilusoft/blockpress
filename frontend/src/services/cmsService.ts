import { publicFetch } from '../api/client';

export interface CmsPageData {
  slug: string;
  title: string;
  meta_title: string;
  meta_description: string;
  data: Record<string, unknown>;
  updated_at: string;
}

export interface CmsArticle {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  author?: string;
  readTime: string;
  accent: string;
  imageUrl?: string;
  body: {
    heading?: string;
    paragraphs?: string[];
    columns?: 1 | 2 | 3 | 4;
    cells?: { title?: string; body: string }[];
  }[];
  tags?: string[];
  publishedAt: string;
}

export async function getCmsPage(slug: string): Promise<CmsPageData | null> {
  return publicFetch<CmsPageData>(`/cms/pages/${encodeURIComponent(slug)}/`);
}

export async function getCmsPages(): Promise<Array<{ slug: string; title: string; updated_at: string }> | null> {
  return publicFetch('/cms/pages/');
}

export async function getCmsArticles(): Promise<CmsArticle[] | null> {
  const result = await publicFetch<Array<{
    slug: string; category: string; title: string; excerpt: string; author: string;
    read_time: string; accent: string; published_at: string;
  }>>('/cms/articles/');
  if (!result) return null;
  return result.map((item) => ({
    slug: item.slug,
    category: item.category,
    title: item.title,
    excerpt: item.excerpt,
    author: item.author,
    readTime: item.read_time,
    accent: item.accent,
    body: [],
    publishedAt: item.published_at,
  }));
}

export async function getCmsArticle(slug: string): Promise<CmsArticle | null> {
  const item = await publicFetch<{
    slug: string; category: string; title: string; excerpt: string; author: string;
    read_time: string; accent: string; image_url?: string; body: CmsArticle['body'];
    tags?: string[]; published_at: string;
  }>(`/cms/articles/${encodeURIComponent(slug)}/`);
  if (!item) return null;
  return {
    slug: item.slug,
    category: item.category,
    title: item.title,
    excerpt: item.excerpt,
    author: item.author,
    readTime: item.read_time,
    accent: item.accent,
    imageUrl: item.image_url,
    body: item.body,
    tags: item.tags,
    publishedAt: item.published_at,
  };
}

export async function submitCmsInquiry(data: {
  name: string;
  email: string;
  company?: string;
  role?: string;
  message: string;
}): Promise<{ success: boolean; error?: string }> {
  try {
    const res = await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8002/api'}/cms/inquiries/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (res.ok) return { success: true };
    const err = await res.json().catch(() => ({}));
    return { success: false, error: err.error || 'Submission failed' };
  } catch {
    return { success: false, error: 'Network error' };
  }
}
