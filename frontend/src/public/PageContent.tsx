import CmsPageBlocks from '../components/cms/CmsPageBlocks';
import { useCmsPageEditOptional } from '../context/CmsPageEditContext';
import { normalizeCmsPageData } from '../lib/cmsNormalize';

function PageHero({ data }: { data: Record<string, unknown> }) {
  const hero = (data.hero ?? {}) as Record<string, string>;
  if (!hero.title && !hero.description) return null;
  return (
    <section className="mb-12 max-w-3xl">
      {hero.eyebrow && <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-dark">{hero.eyebrow}</p>}
      {hero.title && <h1 className="font-display mt-2 text-4xl font-semibold text-navy-900 sm:text-5xl">{hero.title}</h1>}
      {hero.description && <p className="mt-4 text-lg leading-relaxed text-navy-700/80">{hero.description}</p>}
    </section>
  );
}

export function PageContent({ slug, data }: { slug: string; data: Record<string, unknown> }) {
  const edit = useCmsPageEditOptional();
  const normalized = edit?.data ?? normalizeCmsPageData(slug, data);
  return (
    <>
      <PageHero data={normalized} />
      <CmsPageBlocks data={normalized} />
    </>
  );
}
