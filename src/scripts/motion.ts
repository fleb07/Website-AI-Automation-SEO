/**
 * Motion layer shared by every page (premium redesign, see .craft/FINDINGS.md).
 * - Smooth scroll (Lenis), only when the visitor has not asked for reduced motion.
 * - Scroll reveals: section heads rise word by word, blocks fade up in sequence.
 * - Pointer layer on fine pointers: ring cursor, magnetic primary buttons,
 *   spotlight that follows the pointer on cards.
 * - Count-up for [data-count] figures.
 * Nothing is hidden unless html.js-motion is set here, so content never depends
 * on this file. Styles live in src/styles/premium.css.
 */
import Lenis from 'lenis';

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const motionOk = !reduce.matches && 'IntersectionObserver' in window;

/* ---------- Smooth scroll ---------- */
let lenis: Lenis | null = null;
// Touch screens already scroll smoothly: Lenis runs only with a mouse or trackpad.
if (motionOk && finePointer.matches) {
  const header = parseInt(getComputedStyle(root).getPropertyValue('--header-h'), 10) || 72;
  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.1,
    anchors: { offset: -(header + 16) },
  });
  // Modal dialogs (mobile menu) scroll natively
  document.addEventListener(
    'toggle',
    () => {
      const open = document.querySelector('dialog[open]');
      if (open) lenis?.stop();
      else lenis?.start();
    },
    true,
  );
}

/* ---------- Reveals ---------- */
const SKIP = '[data-moment], .hero, .page-hero, [data-no-reveal]';

function splitWords(el: HTMLElement) {
  // Only plain-text headings: anything with markup inside keeps its structure.
  if (el.children.length || !el.textContent?.trim()) return false;
  const words = el.textContent.trim().split(/\s+/);
  el.setAttribute('aria-label', el.textContent.trim());
  el.textContent = '';
  words.forEach((w, i) => {
    const outer = document.createElement('span');
    outer.className = 'split-w';
    outer.setAttribute('aria-hidden', 'true');
    const inner = document.createElement('span');
    inner.textContent = w;
    inner.style.setProperty('--w', String(i));
    outer.append(inner);
    el.append(outer, i < words.length - 1 ? ' ' : '');
  });
  el.dataset.split = '';
  return true;
}

function setupReveals() {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );

  const sections = document.querySelectorAll<HTMLElement>('main > section, main > article > section');
  sections.forEach((section) => {
    if (section.matches(SKIP)) return;
    // Headings
    section.querySelectorAll<HTMLElement>('h2').forEach((h) => {
      if (h.closest(SKIP)) return;
      if (splitWords(h)) io.observe(h);
    });
    // Blocks: the section head's other children, cards and explicit targets
    const blocks = section.querySelectorAll<HTMLElement>(
      '.section-head > :not(h2), .card, [data-reveal], .reveal-group > *',
    );
    const seen = new Map<Element, number>();
    blocks.forEach((b) => {
      if (b.closest(SKIP) || b.closest('[data-reveal]:not(:scope)') || b.dataset.split !== undefined) return;
      const parent = b.parentElement!;
      const i = seen.get(parent) ?? 0;
      seen.set(parent, i + 1);
      b.dataset.reveal ??= '';
      b.style.setProperty('--i', String(Math.min(i, 6)));
      io.observe(b);
    });
  });
}

/* ---------- Count-up ---------- */
function setupCounters() {
  const fmt = new Intl.NumberFormat('it-IT');
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        const el = e.target as HTMLElement;
        const target = Number(el.dataset.count);
        const decimals = Number(el.dataset.decimals ?? 0);
        const out = el.querySelector<HTMLElement>('[data-count-value]') ?? el;
        const t0 = performance.now();
        const dur = 1800;
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / dur);
          const v = target * (1 - Math.pow(1 - p, 4));
          out.textContent =
            decimals > 0
              ? v.toLocaleString('it-IT', {
                  minimumFractionDigits: decimals,
                  maximumFractionDigits: decimals,
                })
              : fmt.format(Math.round(v));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    },
    { threshold: 0.6 },
  );
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => io.observe(el));
}

/* ---------- Pointer layer ---------- */
function setupPointer() {
  const ring = document.createElement('div');
  ring.className = 'cursor';
  ring.setAttribute('aria-hidden', 'true');
  const dot = document.createElement('div');
  dot.className = 'cursor__dot';
  dot.setAttribute('aria-hidden', 'true');
  const layer = document.createElement('div');
  layer.className = 'fx-layer fx-layer--cursor';
  layer.setAttribute('aria-hidden', 'true');
  layer.append(ring, dot);
  document.body.append(layer);

  let x = -100;
  let y = -100;
  let rx = x;
  let ry = y;
  const loop = () => {
    rx += (x - rx) * 0.18;
    ry += (y - ry) * 0.18;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  const interactive = 'a, button, summary, [role="button"], input, select, textarea, label';
  document.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      ring.classList.add('is-on');
      const t = e.target as Element;
      ring.classList.toggle('is-link', Boolean(t.closest?.(interactive)));

      // Spotlight on cards
      const card = t.closest?.<HTMLElement>('.card, .glass');
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${x - r.left}px`);
        card.style.setProperty('--my', `${y - r.top}px`);
      }
    },
    { passive: true },
  );
  document.documentElement.addEventListener('pointerleave', () => ring.classList.remove('is-on'));

  // Magnetic primary buttons
  document.querySelectorAll<HTMLElement>('.btn--primary, .btn--lg').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      btn.style.setProperty('--bx', `${(dx * 10).toFixed(1)}px`);
      btn.style.setProperty('--by', `${(dy * 8).toFixed(1)}px`);
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.setProperty('--bx', '0px');
      btn.style.setProperty('--by', '0px');
    });
  });
}

if (motionOk) {
  root.classList.add('js-motion', 'motion-ready');
  // Off the critical path: the hero is never hidden, the rest is below the fold.
  const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 1));
  idle(
    () => {
      setupReveals();
      setupCounters();
      if (finePointer.matches) setupPointer();
    },
    { timeout: 800 },
  );
}
