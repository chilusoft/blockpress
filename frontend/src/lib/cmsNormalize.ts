import { getByPath } from './cmsPaths';
import { normalizePageBlocks } from '../data/cmsBlocks';

type PrincipleItem = { title?: string; body?: string };

function clone<T>(value: T): T {
  return structuredClone(value);
}

function ensureHero(data: Record<string, unknown>) {
  const hero = data.hero;
  if (hero && typeof hero === 'object') return;

  if (data.eyebrow || data.title || data.description) {
    data.hero = {
      eyebrow: data.eyebrow ?? '',
      title: data.title ?? '',
      description: data.description ?? '',
    };
  }
}

function normalizePrinciples(data: Record<string, unknown>) {
  if (!Array.isArray(data.principles)) return;

  data.principles = data.principles.map((item) => {
    if (typeof item === 'string') return { title: '', body: item };
    if (item && typeof item === 'object') {
      const obj = item as PrincipleItem;
      return { title: obj.title ?? '', body: obj.body ?? '' };
    }
    return { title: '', body: '' };
  });
}

function normalizeCta(data: Record<string, unknown>) {
  const cta = data.cta;
  if (!cta || typeof cta !== 'object') return;
  const c = cta as Record<string, unknown>;
  if (c.primary_label == null && c.label != null) c.primary_label = c.label;
  if (c.primary_to == null && c.to != null) c.primary_to = c.to;
  if (c.secondary_label == null) c.secondary_label = 'Sign in';
  if (c.secondary_to == null) c.secondary_to = '/login';
}

/** Align legacy/seed CMS JSON with the field paths used by public page components. */
export function normalizeCmsPageData(slug: string, data: Record<string, unknown>): Record<string, unknown> {
  const next = clone(data);
  ensureHero(next);
  normalizeCta(next);

  if (slug === 'about') {
    if (!next.intro && next.mission) {
      next.intro = { paragraph1: next.mission, paragraph2: '' };
    }
    if (!next.principles_title) next.principles_title = 'Operating principles';
    normalizePrinciples(next);
  }

  if (slug === 'developers') {
    if (!next.principles_title) next.principles_title = 'Integration principles';
    normalizePrinciples(next);
  }

  if (slug === 'how-it-works') {
    if (!next.stats_section) {
      next.stats_section = {
        eyebrow: 'Why reusable trust matters',
        title: 'Paperwork still consumes global trade',
        description:
          'Independent research cited in the TrustStar investor deck shows the scale of repeated verification and document delay.',
      };
    }
    if (Array.isArray(next.stats)) {
      const statsSection = (next.stats_section ?? {}) as Record<string, unknown>;
      if (!statsSection.stats) statsSection.stats = next.stats;
      next.stats_section = statsSection;
    }
  }

  if (slug === 'products' && !next.cta) {
    next.cta = {
      title: 'See the products in your corridor',
      description:
        'We’ll walk through Passport issuance, verification APIs, exchange discovery, and monitoring for your institution type.',
      primary_label: 'Request demo',
      secondary_label: 'How it works',
    };
  }

  if (slug === 'solutions' && !next.cta) {
    next.cta = {
      title: 'Match TrustStar to your institution',
      description:
        'Tell us whether you issue identity, finance trade, procure, insure, or oversee corridors — we’ll tailor the walkthrough.',
      primary_label: 'Request demo',
      secondary_label: 'View products',
    };
  }

  const blocks = normalizePageBlocks(next);
  if (blocks.length > 0) {
    next.blocks = blocks;
  }

  return next;
}

export function getPrincipleCount(data: Record<string, unknown>) {
  const principles = getByPath(data, 'principles');
  return Array.isArray(principles) ? principles.length : 0;
}

export function getStatCount(data: Record<string, unknown>, prefix = 'stats') {
  const stats = getByPath(data, prefix);
  return Array.isArray(stats) ? stats.length : 0;
}
