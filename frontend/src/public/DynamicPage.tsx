import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import { CmsPageEditProvider } from '../context/CmsPageEditContext';
import { normalizeCmsPageData } from '../lib/cmsNormalize';
import { getCmsPage } from '../services/cmsService';
import { PageContent } from './PageContent';

export default function DynamicPage({ slug: slugProp }: { slug?: string }) {
  const { slug: paramSlug } = useParams();
  const slug = slugProp ?? paramSlug ?? 'home';
  const [data, setData] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getCmsPage(slug)
      .then((page) => setData(page?.data ?? {}))
      .catch(() => setData({}))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <LoadingSpinner label="Loading page…" />;

  const normalized = normalizeCmsPageData(slug, data ?? {});

  return (
    <CmsPageEditProvider slug={slug} initialData={normalized} initialMeta={{ title: '', description: '' }} initialPublished editing={false}>
      <PageContent slug={slug} data={normalized} />
    </CmsPageEditProvider>
  );
}
