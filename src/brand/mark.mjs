/**
 * The Orqestra mark: an orchestra seen from above.
 * Arcs of dots (the many intelligences) are seated around one point (the
 * direction), open toward the right: the way forward. Pure geometry so the
 * same source feeds the site component and scripts/build-brand.mjs.
 */

const CENTER = { x: 0, y: 0 };

/** Arcs for the full mark and for small sizes (favicon). Angles in degrees, 180 = left. */
const ARCS = {
  full: [
    { r: 9.5, angles: [128, 180, 232], dot: 2.6 },
    { r: 18, angles: [114, 147, 180, 213, 246], dot: 2.3 },
    { r: 26.5, angles: [106, 131, 155.5, 180, 204.5, 229, 254], dot: 2.0 },
  ],
  small: [
    { r: 10.5, angles: [125, 180, 235], dot: 3.5 },
    { r: 22, angles: [110, 145, 180, 215, 250], dot: 3.1 },
  ],
};

const CORE = { full: 3.8, small: 4.6 };

/**
 * @param {'full'|'small'} variant
 * @returns {{ dots: {cx:number, cy:number, r:number}[], core: {cx:number, cy:number, r:number}, viewBox: string, size: number }}
 */
export function markGeometry(variant = 'full') {
  const arcs = ARCS[variant];
  const dots = [];
  for (const arc of arcs) {
    for (const a of arc.angles) {
      const rad = (a * Math.PI) / 180;
      dots.push({
        cx: +(CENTER.x + arc.r * Math.cos(rad)).toFixed(2),
        cy: +(CENTER.y - arc.r * Math.sin(rad)).toFixed(2),
        r: arc.dot,
      });
    }
  }
  const core = { cx: CENTER.x, cy: CENTER.y, r: CORE[variant] };
  // Square viewBox around the optical centre of the whole mark, with even padding.
  const all = [...dots, core];
  const minX = Math.min(...all.map((d) => d.cx - d.r));
  const maxX = Math.max(...all.map((d) => d.cx + d.r));
  const minY = Math.min(...all.map((d) => d.cy - d.r));
  const maxY = Math.max(...all.map((d) => d.cy + d.r));
  const pad = variant === 'small' ? 2 : 3;
  const size = Math.max(maxX - minX, maxY - minY) + pad * 2;
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const viewBox = [cx - size / 2, cy - size / 2, size, size].map((n) => +n.toFixed(2)).join(' ');
  return { dots, core, viewBox, size: +size.toFixed(2) };
}

/**
 * SVG markup for the mark.
 * @param {{ variant?: 'full'|'small', ink?: string, accent?: string, tile?: string|null, title?: string|null }} [opts]
 */
export function markSvg({
  variant = 'full',
  ink = '#F5F7FA',
  accent = '#9692FF',
  tile = null,
  title = 'Orqestra',
} = {}) {
  const g = markGeometry(variant);
  const [x, y, s] = g.viewBox.split(' ').map(Number);
  const tileRect = tile
    ? `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${(s * 0.22).toFixed(2)}" fill="${tile}"/>`
    : '';
  const circles = g.dots.map((d) => `<circle cx="${d.cx}" cy="${d.cy}" r="${d.r}"/>`).join('');
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${g.viewBox}" role="img"${title ? ` aria-label="${title}"` : ''}>` +
    (title ? `<title>${title}</title>` : '') +
    tileRect +
    `<g fill="${ink}">${circles}</g>` +
    `<circle cx="${g.core.cx}" cy="${g.core.cy}" r="${g.core.r}" fill="${accent}"/>` +
    `</svg>`
  );
}
