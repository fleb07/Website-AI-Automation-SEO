/** No horizontal overflow and usable tap targets at every width from 375 to 1920. */
import { expect, test } from '@playwright/test';
import { ROUTES, WIDTHS } from './routes';

test.skip(() => test.info().project.name !== 'desktop', 'widths are set explicitly');

for (const width of WIDTHS) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 900 });
    for (const path of ROUTES) {
      await page.goto(path);
      const overflow = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const wide = [...document.querySelectorAll<HTMLElement>('body *')]
          .filter((el) => {
            const r = el.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) return false;
            // Elements inside a clipping ancestor (e.g. decorative scenes) do not scroll the page
            let p = el.parentElement;
            while (p && p !== document.body) {
              const s = getComputedStyle(p);
              if (s.overflowX !== 'visible' || s.overflow === 'hidden' || s.overflow === 'clip') return false;
              p = p.parentElement;
            }
            return r.right > vw + 1 || r.left < -1;
          })
          .slice(0, 3)
          .map((el) => `${el.tagName.toLowerCase()}.${el.className}`);
        return { scroll: document.documentElement.scrollWidth - vw, wide };
      });
      expect(overflow.scroll, `${path} scrollWidth`).toBeLessThanOrEqual(0);
      expect(overflow.wide, `${path} elements outside the viewport`).toEqual([]);
    }
  });
}

test('tap targets on mobile are at least 24px (WCAG 2.5.8), buttons 44px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ROUTES) {
    await page.goto(path);
    const small = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('a.btn, button, summary, select, input:not([type=hidden])')]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          if (!r.width || el.closest('[hidden], dialog:not([open])') || el.id === 'f-hp') return false;
          if (el.matches('input[type=checkbox]')) return false; // its label is the target
          return r.height < (el.matches('a.btn, button') ? 44 : 24);
        })
        .map((el) => `${el.tagName.toLowerCase()} "${el.textContent?.trim().slice(0, 30)}"`),
    );
    expect(small, path).toEqual([]);
  }
});
