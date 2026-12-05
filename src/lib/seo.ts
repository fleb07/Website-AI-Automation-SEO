/**
 * Structured data builders. Only facts that are true today: no address,
 * no phone, no rating, no founding date until the founder confirms them.
 */
import { site, has } from '@/config/site';
import type { Faq } from '@/data/faq';
import type { Service } from '@/data/services';

export interface Crumb {
  name: string;
  path: string;
}

export const absolute = (path: string, base: URL | string) => new URL(path, base).toString();

/**
 * The public path of a page. With build.format 'file' a prerendered page sees
 * its own file name (/servizi/seo.html) in Astro.url: strip it, along with a
 * trailing slash and /index, so canonical URLs and the active menu item match
 * the URLs people and the sitemap use (/servizi/seo).
 */
export const pagePath = (pathname: string): string =>
  pathname
    .replace(/\.html$/, '')
    .replace(/\/index$/, '/')
    .replace(/(.)\/$/, '$1') || '/';

export function organizationLd(base: URL | string) {
  const sameAs = site.social.map((s) => s.url);
  return {
    '@type': 'Organization',
    '@id': absolute('/#organization', base),
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    url: absolute('/', base),
    logo: absolute('/brand/orqestra-symbol-tile.svg', base),
    areaServed: site.areaServed.map((name) => ({ '@type': 'Place', name })),
    knowsLanguage: 'it',
    ...(has.legalIdentity() ? { legalName: site.legal.companyName, vatID: site.legal.vatNumber } : {}),
    ...(site.contacts.email ? { email: site.contacts.email } : {}),
    ...(site.contacts.phone ? { telephone: site.contacts.phone } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteLd(base: URL | string) {
  return {
    '@type': 'WebSite',
    '@id': absolute('/#website', base),
    url: absolute('/', base),
    name: site.name,
    inLanguage: 'it-IT',
    publisher: { '@id': absolute('/#organization', base) },
  };
}

export function breadcrumbLd(crumbs: Crumb[], base: URL | string) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absolute(c.path, base),
    })),
  };
}

export function serviceLd(service: Service, base: URL | string) {
  return {
    '@type': 'Service',
    '@id': absolute(`${service.href}#service`, base),
    name: service.brand,
    serviceType: service.serviceType,
    description: service.seo.description,
    url: absolute(service.href, base),
    provider: { '@id': absolute('/#organization', base) },
    areaServed: site.areaServed.map((name) => ({ '@type': 'Place', name })),
    availableLanguage: 'it',
  };
}

export function faqLd(items: Faq[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/** Wrap several nodes in one @graph document. */
export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });

/** Serialise JSON-LD safely for inline <script type="application/ld+json">. */
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c');
