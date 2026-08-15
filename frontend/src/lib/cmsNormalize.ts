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
  if (c.secondary_label == null) c.secondary_label = 'Admin';
  if (c.secondary_to == null) c.secondary_to = '/admin';
}

/** Normalize CMS JSON for block rendering and legacy field paths. */
export function normalizeCmsPageData(slug: string, data: Record<string, unknown>): Record<string, unknown> {
  const next = clone(data);
  ensureHero(next);
  normalizeCta(next);

  if (slug === 'about') {
    if (!next.principles_title) next.principles_title = 'Principles';
    normalizePrinciples(next);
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
