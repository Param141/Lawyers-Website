const svg = (paths: string, size = 20) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;

export const icons = {
  pin: svg('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.4"/>'),
  phone: svg(
    '<path d="M5 3.5h3.2l1.6 4.2-2.1 1.3a11 11 0 0 0 7.3 7.3l1.3-2.1 4.2 1.6V19a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5Z"/>',
  ),
  mail: svg('<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="m3.5 6 8.5 7 8.5-7"/>'),
  clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
  scale: svg('<path d="M12 4v16M7 20h10M5 7h14"/><path d="m5 7-3 6a3 3 0 0 0 6 0L5 7ZM19 7l-3 6a3 3 0 0 0 6 0l-3-6Z"/>'),
  close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
};

/**
 * Arched window filled with a jaali (pierced-stone lattice) of overlapping
 * circles, after the screens of Lucknow's Nawabi buildings. Pure SVG.
 */
export function jaaliArch(): string {
  return `<svg class="jaali" viewBox="0 0 200 260" role="presentation" aria-hidden="true" focusable="false">
  <defs>
    <pattern id="jaali-cell" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="0" cy="0" r="12" />
      <circle cx="24" cy="0" r="12" />
      <circle cx="0" cy="24" r="12" />
      <circle cx="24" cy="24" r="12" />
      <circle cx="12" cy="12" r="12" />
      <circle cx="12" cy="12" r="2.2" class="jaali__dot" />
    </pattern>
    <clipPath id="jaali-arch">
      <path d="M8 252V122C8 72 58 52 100 10c42 42 92 62 92 112v130Z" />
    </clipPath>
  </defs>
  <path class="jaali__frame" d="M2 258V120C2 66 54 46 100 2c46 44 98 64 98 118v138Z" />
  <rect class="jaali__fill" width="200" height="260" clip-path="url(#jaali-arch)" />
  <rect width="200" height="260" fill="url(#jaali-cell)" class="jaali__lattice" clip-path="url(#jaali-arch)" />
</svg>`;
}
