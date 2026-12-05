/**
 * Global client behaviour shared by every page.
 * - Conversion events: elements with data-track="event_name" emit a
 *   CustomEvent "orqestra:track" and, only when analytics is enabled, are
 *   forwarded to the provider. No cookies, no storage, nothing sent by default.
 */
import { track } from '@/lib/analytics';

document.addEventListener(
  'click',
  (e) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>('[data-track]');
    if (!el) return;
    const name = el.dataset.track;
    if (name) track(name, { href: el.getAttribute('href') ?? undefined, page: location.pathname });
  },
  { capture: true },
);
