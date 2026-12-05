# Architettura

## In breve

- **Astro 7** genera tutte le pagine come HTML statico al momento della build.
- Tre percorsi girano sul server, tramite l’adattatore `@astrojs/node` in modalità `middleware`:
  `POST /api/contact`, `/grazie`, `/contatti/non-inviato`.
- `server.mjs` è il server di produzione. Serve i file di `dist/client` con compressione e cache,
  aggiunge gli header di sicurezza a ogni risposta, reindirizza gli URL con slash finale e passa il
  resto ad Astro.
- **Nessun framework client.** Gli script sono moduli TypeScript piccoli, caricati solo dove servono:
  menu, modulo, FAQ, la scena WebGL della home e i "moments".
- **Nessuna dipendenza esterna a runtime.** Font, icone e immagini sono serviti dal dominio stesso.

```
browser ──► server.mjs ──► file statico in dist/client  (quasi tutto)
                 │
                 └──► handler Astro ──► /api/contact ──► driver: file | webhook | resend | none
                                     ├► /grazie               (token firmato, noindex)
                                     └► /contatti/non-inviato (motivo dell’errore, noindex)
```

## Cartelle

| Percorso                 | Contenuto                                                                                            |
| ------------------------ | ---------------------------------------------------------------------------------------------------- |
| `src/config/site.ts`     | Unica fonte dei dati aziendali, interruttori (`features`), prezzi, analytics                         |
| `src/data/`              | Testi: servizi, FAQ, contenuti della home, navigazione, progetti                                     |
| `src/content/`           | Pagine future (guide, nicchie, campagne, zone), tutte `draft: true`                                  |
| `src/layouts/`           | `BaseLayout` (head, SEO, header, footer), `ServiceLayout`, `LegalLayout`, `LandingLayout`            |
| `src/components/`        | Componenti condivisi; `home/` per le sezioni della home; `visuals/` per le illustrazioni dei servizi |
| `src/lib/seo.ts`         | Titoli, `pagePath`, JSON-LD (Organization, WebSite, Service, BreadcrumbList, FAQPage)                |
| `src/lib/leads/`         | Validazione, antispam, rate limit, token, firma webhook, driver di consegna                          |
| `src/lib/analytics.ts`   | Piano di misurazione (eventi locali, nessun invio finché è spento)                                   |
| `src/brand/`             | Geometria del marchio, sorgente di logo, favicon e immagine OG                                       |
| `src/styles/global.css`  | Token, reset, griglia, tipografia, bottoni, sezioni                                                  |
| `public/assets/moments/` | Libreria MIT delle animazioni "word-highlight" e "iris-opens" (non modificare)                       |
| `scripts/`               | `build-brand`, `lighthouse`, `launch-check`, `screenshots`                                           |
| `tests/unit/`            | Test `node --test` della logica del modulo                                                           |
| `tests/e2e/`             | Test Playwright: pagine, navigazione, modulo, SEO, accessibilità, layout                             |

## Pagine

| URL                                                            | Tipo     | Note                                                                |
| -------------------------------------------------------------- | -------- | ------------------------------------------------------------------- |
| `/`                                                            | statica  | 13 sezioni, scena WebGL nell’hero                                   |
| `/servizi`                                                     | statica  | I tre pilastri e come lavorano insieme                              |
| `/servizi/siti-web`, `/servizi/seo`, `/servizi/automazioni-ai` | statiche | `ServiceLayout`, dati da `src/data/services.ts`                     |
| `/chi-siamo`, `/progetti`                                      | statiche | Nessun team o risultato inventato; il progetto demo è "in sviluppo" |
| `/contatti`                                                    | statica  | Modulo; funziona anche senza JavaScript                             |
| `/privacy-policy`, `/cookie-policy`                            | statiche | Bozze con segnaposto visibili finché mancano i dati                 |
| `/grazie`                                                      | server   | Mostrata solo con un token valido (30 minuti)                       |
| `/contatti/non-inviato`                                        | server   | Ripiego senza JavaScript, spiega il motivo                          |
| `/404`                                                         | statica  | Pagina personalizzata                                               |
| `/risorse`, `/soluzioni/*`, `/lp/*`, `/zone/*`                 | statiche | Generate solo per le voci con `draft: false`                        |

## Il modulo di contatto

1. **Client** (`ContactForm.astro`): validazione con gli stessi limiti del server, riepilogo errori
   con link ai campi, focus sul primo errore, `aria-invalid` e messaggi collegati, stato di invio.
   Senza JavaScript il form fa un normale POST.
2. **Server** (`src/pages/api/contact.ts`), in quest’ordine: dimensione (max 20 KB) → rate limit
   per IP (in memoria, `LEAD_RATE_LIMIT` ogni 10 minuti) → segnali di spam (campo nascosto
   `fax_aziendale`, invio in meno di 3 secondi) → validazione → driver pronto → consegna.
   L’origine è verificata da Astro (`security.checkOrigin`).
3. **Esito**: successo solo dopo una consegna riuscita. Il client riceve JSON
   `{ ok, redirect }`; il browser senza JS riceve un 303 verso `/grazie?t=<token>` o
   `/contatti/non-inviato?motivo=…`.
4. **Driver** (`src/lib/leads/deliver.ts`): `file` (solo sviluppo), `webhook` (JSON firmato
   HMAC-SHA256), `resend` (email), `none` (503 onesto). Dettagli in `docs/INTEGRATIONS.md`.

I consensi: l’informativa privacy è un link accanto al pulsante (base giuridica: misure
precontrattuali, non serve una spunta); le comunicazioni commerciali hanno una casella separata, non
spuntata e facoltativa, registrata nel campo `consents.marketing`.

## Prestazioni

- Pagine statiche, CSS critico in linea dove piccolo, font variabili in WOFF2 con `font-display: swap`.
- La scena WebGL della home parte dopo il primo disegno, si ferma fuori schermo e nelle schede
  nascoste, non parte con `prefers-reduced-motion`. Sotto c’è sempre un SVG statico.
- Asset con hash in `/_astro/` in cache per un anno; il resto per un giorno; l’HTML si rivalida.

## Test

Vedi `docs/TESTING.md`.
