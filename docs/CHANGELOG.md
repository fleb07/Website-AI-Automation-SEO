# Changelog

Formato: [Keep a Changelog](https://keepachangelog.com/it/1.1.0/). Versioni: [SemVer](https://semver.org/lang/it/).

## [0.2.0] - 2026-12-06

Redesign premium, non pubblicato.

### Aggiunto

- Livello visivo `src/styles/premium.css` e `src/scripts/motion.ts`: sfondo animato, grana, vetro,
  rivelazioni allo scorrimento, parole giganti dietro le sezioni, transizioni tra le pagine, Lenis,
  cursore e bottoni magnetici, contatori. Titoli in Cormorant Garamond.
- Configuratore "Componi il tuo progetto" sulla home (porta a `/contatti` con il servizio scelto).
- Contenuti **fittizi** di anteprima in `src/data/demo.ts` (risultati, testimonianze, clienti, casi
  studio, team), dietro `features.demoContent`; `npm run check:launch` li blocca.
- Studio dei siti di riferimento in `.craft/FINDINGS.md`.

### Modificato

- Hero della home con titolo più grande, riflesso e pannello "flusso di esempio"; hero delle pagine
  interne con orbita di luce. Fondo più profondo.
- Testi "siamo una realtà nuova" mostrati solo quando i contenuti dimostrativi sono spenti.

## [0.1.0] - 2026-12-05

Prima versione completa, non pubblicata.

### Aggiunto

- Progetto Astro 7 con TypeScript, token CSS, adattatore Node portabile e `server.mjs` con header di
  sicurezza, compressione e cache.
- Identità: marchio "orchestra vista dall’alto", logo in tutte le varianti, favicon, immagine OG.
- Home con 13 sezioni e scena WebGL nell’hero; pagine servizi (indice e tre pilastri), chi siamo,
  progetti, contatti, privacy policy, cookie policy, 404, grazie, richiesta non inviata.
- Modulo di contatto con validazione client e server, antispam senza terzi, rate limit, token firmato
  per `/grazie`, driver `file`, `webhook` (firmato HMAC), `resend`, `none`. Funziona senza JavaScript.
- SEO: titoli e descrizioni unici, canonical, sitemap, robots per anteprima e produzione, Open Graph,
  JSON-LD veritiero, breadcrumb.
- Contenuti futuri in bozza: guida, pagina di nicchia, campagna, pagina locale.
- Componente prezzi configurabile e spento; piano di misurazione spento.
- Test unitari, test Playwright (pagine, navigazione, modulo, SEO, accessibilità, layout), script
  Lighthouse, controllo pre-lancio `npm run check:launch`.
- Documentazione in `docs/` e decisioni in `docs/decisions/`.
