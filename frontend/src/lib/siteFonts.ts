export const SITE_BODY_FONT = "'Source Sans 3', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
export const SITE_DISPLAY_FONT = "'Fraunces', Georgia, 'Times New Roman', serif";

export const siteFontOptions = [
  { id: 'body', label: 'Body · Source Sans 3', value: SITE_BODY_FONT },
  { id: 'display', label: 'Display · Fraunces', value: SITE_DISPLAY_FONT },
] as const;

export function fontClassForValue(fontFamily: string | undefined) {
  if (!fontFamily) return '';
  if (fontFamily.includes('Fraunces')) return 'font-display';
  return '';
}
