export type CmsStat = { value: string; label: string; source?: string };

export const cmsPageDefaults: Record<string, {
  meta: { title: string; description: string };
  data: Record<string, unknown>;
}> = {
  home: {
    meta: {
      title: 'Blockpress — Block-based CMS',
      description: 'Publish pages, articles, and media with a modern block editor.',
    },
    data: {
      hero: {
        title: 'Build your site with blocks',
        description: 'Blockpress is a standalone content management system with a WordPress-style admin and visual page editor.',
      },
      blocks: [],
    },
  },
  about: {
    meta: {
      title: 'About',
      description: 'About this Blockpress site.',
    },
    data: {
      hero: {
        title: 'About',
        description: 'Pages, articles, podcasts, media, and contact inquiries — all in one CMS.',
      },
      blocks: [],
    },
  },
  contact: {
    meta: {
      title: 'Contact',
      description: 'Get in touch.',
    },
    data: {
      hero: {
        eyebrow: 'Contact',
        title: 'Send a message',
        description: 'Use the form on this page. Messages appear in the admin Inquiries inbox.',
      },
    },
  },
};

export const cmsPageSlugs = Object.keys(cmsPageDefaults);

export function getCmsDefault(slug: string) {
  return cmsPageDefaults[slug] ?? { meta: { title: slug, description: '' }, data: {} };
}
