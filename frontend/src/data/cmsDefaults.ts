export type CmsStat = { value: string; label: string; source?: string };

export const cmsPageDefaults: Record<string, {
  meta: { title: string; description: string };
  data: Record<string, unknown>;
}> = {
  home: {
    meta: {
      title: 'TrustStar — Commercial Trust Infrastructure',
      description: 'Portable commercial identity, verification, discovery, trade, and continuous monitoring for global commerce.',
    },
    data: {
      hero: {
        title: 'Commercial trust infrastructure for global commerce',
        description: 'Issue once. Verify everywhere. A living commercial identity that banks, buyers, insurers, and chambers can trust without rebuilding due diligence from scratch.',
        cta_primary_label: 'Request a demo',
        cta_primary_to: '/contact',
        cta_secondary_label: 'See how it works',
        cta_secondary_to: '/how-it-works',
      },
      stats: [
        { value: '$33T', label: 'Global trade', source: 'UNCTAD / WTO, 2024' },
        { value: '$2.5T', label: 'Trade-finance gap', source: 'ADB, 2025' },
        { value: '36 / 240', label: 'Documents / copies per trade', source: 'WTO / ICC' },
        { value: '10 of 34', label: 'Days waiting on documents', source: 'WTO corridor study' },
      ],
      problem: {
        eyebrow: 'The problem',
        title: 'Global commerce still rebuilds trust for every deal',
        description: 'Supplier packs expire. Banking attestations sit in email. Risk screening is disconnected from the identity that started the trade. Institutions waste weeks re-proving what another trusted party already knows.',
        body: 'TrustStar turns commercial identity into infrastructure: portable credentials, institution attestations, and continuous monitoring that stay current after onboarding.',
        quote: 'A living passport means our members stop re-uploading the same registry extract for every lender.',
        attribution: 'Chamber operations lead, West African chamber network',
      },
      insights_teaser: {
        eyebrow: 'Articles & podcast',
        title: 'Explore the ideas behind reusable trust',
        description: 'Read field notes on commercial identity and follow Trust Signals, our forthcoming podcast with trade institutions and operators.',
      },
      products_section: {
        eyebrow: 'Products',
        title: 'One network. Six connected products.',
        description: 'From identity issuance to verification, discovery, trade execution, monitoring, and graph intelligence.',
      },
      how_it_works: {
        title: 'Verify once. Reuse trust across every institution.',
        description: 'Trusted issuers attest commercial evidence into one portable Passport. Banks, buyers, insurers, and governments can then verify it without repeating the same document chase.',
        cta_label: 'See how TrustStar works →',
        cta_to: '/how-it-works',
        steps: [
          { title: 'Issue', body: 'A trusted institution verifies the business' },
          { title: 'Reuse', body: 'The Passport travels across commercial workflows' },
          { title: 'Monitor', body: 'Material changes trigger fresh trust signals' },
        ],
      },
      final_cta: {
        title: 'Bring commercial trust into your institution',
        description: 'Request a demo for chambers, banks, buyers, insurers, or government teams — or sign in to the workspace.',
        primary_label: 'Request demo',
        primary_to: '/contact',
        secondary_label: 'Sign in',
        secondary_to: '/login',
      },
    },
  },
  about: {
    meta: { title: 'About', description: 'TrustStar builds commercial trust infrastructure so identity created once can be reused across global trade.' },
    data: {
      hero: {
        eyebrow: 'About TrustStar',
        title: 'Making commercial trust portable',
        description: 'TrustStar is infrastructure for institutions that issue, rely on, and monitor commercial identity across borders.',
      },
      intro: {
        paragraph1: 'Cross-border commerce still treats trust as a document pack. Each bank, buyer, and insurer rebuilds the same identity story, while the evidence that mattered yesterday quietly goes stale.',
        paragraph2: 'We believe commercial identity should behave like infrastructure: issued by the institutions that own the source of truth, reusable by relying parties, and continuously monitored as reality changes.',
      },
      principles_title: 'Operating principles',
      principles: [
        'Evidence stays with the issuer that can revoke or refresh it',
        'Passports are living profiles, not PDFs frozen at onboarding',
        'Institution-backed evidence remains auditable — scores never replace source records',
        'Institutions collaborate without sharing sensitive account credentials',
      ],
      cta: {
        title: 'Build with us',
        description: 'Talk to the TrustStar team about chamber issuance, banking integration, or corridor pilots.',
        primary_label: 'Contact us',
        secondary_label: 'Institution sign in',
      },
    },
  },
  products: {
    meta: { title: 'Products', description: 'Trust Passport, TrustVerify, Trust Exchange, TrustTrade, TrustMonitor, and the Commercial Trust Graph.' },
    data: {
      hero: {
        eyebrow: 'Products',
        title: 'The TrustStar product suite',
        description: 'Six connected products that turn commercial identity into reusable infrastructure across institutions and corridors.',
      },
      cta: {
        title: 'See the products in your corridor',
        description: 'We’ll walk through Passport issuance, verification APIs, exchange discovery, and monitoring for your institution type.',
        primary_label: 'Request demo',
        secondary_label: 'How it works',
      },
    },
  },
  'how-it-works': {
    meta: { title: 'How it works', description: 'How TrustStar turns institution-backed commercial evidence into portable, reusable trust.' },
    data: {
      hero: {
        eyebrow: 'How it works',
        title: 'One verification. A network of reusable trust.',
        description: 'TrustStar connects the institutions that hold commercial evidence with the banks, buyers, insurers, and governments that need to rely on it.',
      },
      steps: [
        { step: '01', title: 'Issue', body: 'Chambers, registries, banks, and authorities attest the commercial evidence they already own.' },
        { step: '02', title: 'Reuse', body: 'Banks, buyers, and insurers consume the same verified profile through TrustVerify™ and Exchange.' },
        { step: '03', title: 'Monitor', body: 'TrustMonitor™ keeps the profile current as ownership, policies, credentials, and risk signals change.' },
      ],
      stats_section: {
        eyebrow: 'Why reusable trust matters',
        title: 'Paperwork still consumes global trade',
        description: 'Independent research cited in the TrustStar investor deck shows the scale of repeated verification and document delay.',
      },
      cta: {
        title: 'Ready to make commercial trust reusable?',
        description: 'Request a demo or sign in to explore the institution workspace.',
        primary_label: 'Request demo',
        secondary_label: 'Sign in',
      },
    },
  },
  solutions: {
    meta: { title: 'Solutions', description: 'TrustStar solutions for chambers, banks, buyers, insurers, and government institutions.' },
    data: {
      hero: {
        eyebrow: 'Solutions',
        title: 'Built for every institution in the trade corridor',
        description: 'Role-specific workspaces share the same Passport evidence — so trust created once can be reused everywhere it is needed.',
      },
      cta: {
        title: 'Match TrustStar to your institution',
        description: 'Tell us whether you issue identity, finance trade, procure, insure, or oversee corridors — we’ll tailor the walkthrough.',
        primary_label: 'Request demo',
        secondary_label: 'View products',
      },
    },
  },
  developers: {
    meta: { title: 'Developers', description: 'TrustStar API endpoints for verify, passport, exchange search, trade, and graph query.' },
    data: {
      hero: {
        eyebrow: 'Developers',
        title: 'APIs for commercial trust',
        description: 'Integrate verification, passport retrieval, exchange discovery, trade initiation, and graph queries into your institution systems.',
      },
      principles_title: 'Integration principles',
      principles: [
        'Never expose raw banking credentials — publish attestations only',
        'Bind evidence to the Passport identity, not to a single trade file',
        'Prefer issuer-signed status over uploaded PDFs alone',
        'Subscribe to TrustMonitor events when credentials change',
      ],
      cta: {
        title: 'Need sandbox access?',
        description: 'Request a developer walkthrough or sign in to the institution workspace to explore the Developer Console.',
        primary_label: 'Request access',
        secondary_label: 'Sign in',
      },
    },
  },
  insights: {
    meta: { title: 'Insights', description: 'TrustStar articles and podcast conversations about commercial identity, verification, and global trade.' },
    data: {
      hero: {
        eyebrow: 'Insights',
        title: 'Ideas for a more trusted commercial internet',
        description: 'Research, field notes, and conversations about portable identity, institutional verification, and the infrastructure behind global commerce.',
      },
    },
  },
  contact: {
    meta: { title: 'Contact', description: 'Request a TrustStar demo for your institution.' },
    data: {
      hero: {
        eyebrow: 'Contact',
        title: 'Request a demo',
        description: 'Tell us about your institution and corridor. We\'ll get back to you within one business day.',
      },
    },
  },
};

export const cmsPageSlugs = Object.keys(cmsPageDefaults);

export function getCmsDefault(slug: string) {
  return cmsPageDefaults[slug] ?? { meta: { title: '', description: '' }, data: {} };
}
