/** Escapes text for safe insertion into HTML templates. */
export function esc(value: string | number): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Joins a list of rendered fragments. */
export const each = <T>(items: readonly T[], render: (item: T, index: number) => string): string =>
  items.map(render).join('');

export const telHref = (phone: string): string => `tel:${phone.replace(/\s/g, '')}`;
