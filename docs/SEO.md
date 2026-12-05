# SEO

## Base tecnica (già fatta)

- **Titoli e descrizioni unici** per ogni pagina, descrizioni tra 70 e 165 caratteri (controllato dai
  test). Formato del titolo: `Argomento | Orqestra`; la home ha `Orqestra | Siti web, SEO e
automazioni AI per PMI`.
- **Canonical** assoluto su ogni pagina, costruito da `SITE_URL` senza `.html` né slash finale.
  Gli URL con slash finale ricevono un 301 alla versione senza.
- **Lingua** `it`, `og:locale it_IT`.
- **Open Graph e Twitter card** con `public/og/default.png` (1200×630).
- **Sitemap** (`/sitemap-index.xml`) generata alla build. Esclude `/grazie`, `/contatti/non-inviato`,
  `/404` e le bozze.
- **robots.txt** dinamico (`src/pages/robots.txt.ts`): in produzione consente tutto tranne `/api/`,
  `/grazie` e `/contatti/non-inviato` e indica la sitemap. **Una build senza `SITE_URL` è
  un’anteprima:** robots blocca tutto e ogni pagina ha `noindex`, così una copia di prova non finisce
  su Google.
- **Breadcrumb** visibili e in JSON-LD sulle pagine interne.
- **Un solo h1** per pagina, gerarchia dei titoli ordinata, testo alternativo sulle immagini.
- **Core Web Vitals in laboratorio:** LCP 0,2–1,1 s, CLS 0, TBT ≤ 176 ms (vedi `docs/TESTING.md`).

## Dati strutturati (JSON-LD, solo fatti veri)

| Tipo             | Dove                   | Contenuto                                                                                                                                                          |
| ---------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Organization`   | tutte le pagine        | nome, slogan, descrizione, logo, area servita, lingua. `legalName`, `vatID`, `email`, `telephone`, `sameAs` compaiono **solo** quando i dati esistono in `site.ts` |
| `WebSite`        | tutte le pagine        | nome, URL, editore                                                                                                                                                 |
| `Service`        | le tre pagine servizio | nome, descrizione, fornitore, area servita                                                                                                                         |
| `BreadcrumbList` | pagine interne         | percorso                                                                                                                                                           |
| `FAQPage`        | home e pagine servizio | le domande frequenti visibili nella pagina                                                                                                                         |

Non usiamo `LocalBusiness` con indirizzo, `AggregateRating`, `Review` né prezzi: non ci sono una sede
aperta al pubblico, recensioni o listini pubblici. I test e2e falliscono se compaiono campi inventati.

## Parole chiave e intenti (ipotesi da validare)

| Pagina                    | Intento principale                                            |
| ------------------------- | ------------------------------------------------------------- |
| `/`                       | partner tecnologico per PMI, siti web + SEO + automazioni AI  |
| `/servizi/siti-web`       | realizzazione siti web per aziende, restyling, Perugia/Umbria |
| `/servizi/seo`            | SEO locale, Google Business Profile, posizionamento Google    |
| `/servizi/automazioni-ai` | automazioni per PMI, assistenti AI, gestione richieste        |
| `/contatti`               | consulenza gratuita                                           |

Le ipotesi vanno verificate con dati reali (Search Console dopo il lancio, uno strumento di ricerca
parole chiave) prima di scrivere nuovi contenuti.

## Contenuti pronti ma non pubblicati

In `src/content/` ci sono bozze (`draft: true`), mai generate né in sitemap finché non sono pronte:

- `risorse/come-scegliere-un-sito-per-la-tua-impresa.md` → `/risorse/…` (guida)
- `landing/siti-web-per-artigiani.md` → `/soluzioni/…` (pagina di nicchia)
- `landing/consulenza-gratuita.md` → `/lp/…` (campagna, `noindex` di default)
- `landing/siti-web-perugia.md` → `/zone/…` (pagina locale)

Regola per le pagine locali: si pubblicano solo con contenuti specifici e veri per la zona. Una
pagina per città con lo stesso testo e il nome cambiato è contenuto duplicato e danneggia il sito.

## Dopo il lancio

1. Verifica del dominio in Google Search Console e Bing Webmaster Tools; invio della sitemap.
2. Profilo dell’attività su Google (Google Business Profile) come "attività al domicilio del cliente",
   senza indirizzo pubblico, se il fondatore lo decide.
3. Controllo mensile: copertura dell’indice, query, Core Web Vitals reali (CrUX).
4. Pubblicazione graduale di guide utili, una alla volta, con dati e casi reali.
