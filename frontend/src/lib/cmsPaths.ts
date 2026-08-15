export function getByPath(source: Record<string, unknown>, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, key) => {
    if (acc && typeof acc === 'object' && key in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, source);
}

export function setByPath(source: Record<string, unknown>, path: string, value: unknown): Record<string, unknown> {
  const keys = path.split('.');
  const clone = structuredClone(source);
  let cursor: Record<string, unknown> = clone;

  keys.forEach((key, index) => {
    if (index === keys.length - 1) {
      cursor[key] = value;
      return;
    }
    if (!cursor[key] || typeof cursor[key] !== 'object') {
      cursor[key] = {};
    }
    cursor = cursor[key] as Record<string, unknown>;
  });

  return clone;
}

export function asString(value: unknown, fallback = ''): string {
  if (value == null) return fallback;
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);

  if (typeof value === 'object') {
    if (Array.isArray(value)) {
      return value
        .map((item) => asString(item, ''))
        .filter(Boolean)
        .join(', ');
    }

    const obj = value as Record<string, unknown>;
    if (typeof obj.body === 'string') return obj.body;
    if (typeof obj.text === 'string') return obj.text;
    if (typeof obj.label === 'string') return obj.label;
    if (typeof obj.title === 'string' && typeof obj.description === 'string') {
      return obj.description;
    }
    if (typeof obj.title === 'string') return obj.title;
    if (typeof obj.value === 'string') return obj.value;
    return fallback;
  }

  return fallback;
}

export function asArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

export function appendToPathArray(
  source: Record<string, unknown>,
  path: string,
  item: unknown,
): Record<string, unknown> {
  const existing = asArray(getByPath(source, path));
  return setByPath(source, path, [...existing, item]);
}

export function removeFromPathArray(
  source: Record<string, unknown>,
  path: string,
  index: number,
): Record<string, unknown> {
  const clone = structuredClone(source);
  const existing = asArray(getByPath(clone, path));
  if (index < 0 || index >= existing.length) return clone;
  return setByPath(clone, path, existing.filter((_, itemIndex) => itemIndex !== index));
}

export function moveArrayItem(
  source: Record<string, unknown>,
  path: string,
  fromIndex: number,
  toIndex: number,
): Record<string, unknown> {
  const existing = asArray(getByPath(source, path));
  if (
    fromIndex < 0
    || toIndex < 0
    || fromIndex >= existing.length
    || toIndex >= existing.length
    || fromIndex === toIndex
  ) {
    return source;
  }
  const next = [...existing];
  const [item] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, item);
  return setByPath(source, path, next);
}

export function duplicateArrayItem(
  source: Record<string, unknown>,
  path: string,
  index: number,
): Record<string, unknown> {
  const existing = asArray(getByPath(source, path));
  if (index < 0 || index >= existing.length) return source;
  const clone = structuredClone(existing[index]);
  const next = [...existing];
  next.splice(index + 1, 0, clone);
  return setByPath(source, path, next);
}
