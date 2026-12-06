# Report dei test e delle prestazioni

Ultima esecuzione: 6 dicembre 2026 (dopo il redesign premium), build di produzione servita da `server.mjs` in locale
(Chromium headless). Per rieseguire tutto vedi i comandi in fondo.

## Riepilogo

| Controllo                        | Esito                                                                            |
| -------------------------------- | -------------------------------------------------------------------------------- |
| Test unitari (`npm test`)        | 20 superati, 0 falliti                                                           |
| Test end-to-end (Playwright)     | 101 superati, 0 falliti, 27 saltati per scelta (sotto)                           |
| Accessibilità (axe, WCAG 2.2 AA) | 0 violazioni su 12 pagine, desktop e telefono, più lo stato di errore del modulo |
| Lighthouse (20 misure)           | Performance 95–100, Accessibilità 100, Best practice 100, SEO 100                |
| Tipi (`astro check`)             | 0 errori, 0 avvisi                                                               |
| ESLint, Prettier                 | Puliti                                                                           |
| `npm audit --omit=dev`           | 0 vulnerabilità                                                                  |

## Test end-to-end

Due profili: **desktop** (1440×900) e **telefono** (Pixel 7). I test che non dipendono dal dispositivo
(API, SEO, larghezze multiple) girano una volta sola, sul desktop: sono i 27 "saltati".

| File                 | Che cosa verifica                                                                                                                                                                                                                                                                                                                                                                  |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pages.spec.ts`      | Ogni pagina: stato 200, un solo h1, titolo, descrizione 70–165 caratteri, canonical, `lang="it"`, `og:image`, JSON-LD valido, link "Salta al contenuto", testo alternativo. Nessun errore in console, **nessuna richiesta a terzi, nessun cookie, nessun dato salvato nel browser**. 404 personalizzata, 301 sugli URL con slash finale, header di sicurezza, `noindex` dove serve |
| `navigation.spec.ts` | Tutti i link interni rispondono, le ancore esistono, menu desktop con Esc, menu mobile come dialog, skip link, `aria-current`, FAQ apribili                                                                                                                                                                                                                                        |
| `contact.spec.ts`    | Errori lato client e riepilogo, consensi, servizio preselezionato dall’URL. Senza driver: 503 e messaggio "non è stata inviata". Con driver `file`: arrivo su `/grazie`, record scritto (e cancellato dal test), token falso rifiutato. Flussi senza JavaScript. API: 405, 403 da altra origine, 400 honeypot e invio troppo rapido, 422 campi errati, 413 corpo troppo grande     |
| `seo.spec.ts`        | Sitemap senza pagine private, robots (anteprima e produzione), titoli e descrizioni unici, nessun campo inventato nel JSON-LD, `Service`/`BreadcrumbList`/`FAQPage`, immagine OG                                                                                                                                                                                                   |
| `a11y.spec.ts`       | axe-core WCAG 2.0/2.1/2.2 A e AA, con movimento ridotto; nessun contenuto lasciato invisibile da un’animazione                                                                                                                                                                                                                                                                     |
| `layout.spec.ts`     | Nessuno scorrimento orizzontale a 375, 390, 768, 1024, 1440 e 1920 px; bersagli tattili ≥ 24 px (bottoni ≥ 44 px)                                                                                                                                                                                                                                                                  |

## Lighthouse (laboratorio)

Dettaglio per pagina in `reports/lighthouse/REPORT.md` (i report HTML si rigenerano con
`npm run lighthouse` e non sono su git).

| Dispositivo | Performance | LCP         | CLS | TBT      |
| ----------- | ----------- | ----------- | --- | -------- |
| Telefono    | 95–100      | 0,76–1,09 s | 0   | 0–238 ms |
| Desktop     | 100         | 0,20–0,28 s | 0   | 0–25 ms  |

Il valore più basso è la home su telefono (95–98 a seconda della misura): la scena WebGL dell’hero e
l’avvio delle animazioni occupano il thread principale dopo il caricamento. Le animazioni partono
quando il browser è libero e lo scorrimento fluido gira solo con mouse o trackpad. Avvisi informativi residui: la libreria
"moments" non è minificata (è un file di terzi tenuto identico all’originale) e i file in `/assets/`
hanno una cache di un giorno.

Queste sono misure di laboratorio. I Core Web Vitals reali arriveranno dai visitatori (Search
Console, CrUX) dopo il lancio.

## Animazioni e accessibilità

La suite axe gira con movimento ridotto. Dopo il redesign è stata ripetuta anche **con le animazioni
attive** (home, `/servizi/seo`, `/chi-siamo`, `/progetti`, pagina scorsa fino in fondo): 0 violazioni,
nessun elemento rimasto nascosto.

## Revisione visiva

Pagine controllate a 375, 390, 768, 1024, 1440 e 1920 px. A 1440×900 ogni sezione della home è alta
esattamente una schermata. Il controllo automatico di design (taste-skill gate) ha chiuso con 21 punti
aperti, quasi tutti scelte deliberate: il titolo dell’hero e i titoli di sezione sono il testo
richiesto dal fondatore, alcune sezioni non hanno un’immagine perché sono elenchi di testo, e sul
telefono due sezioni superano l’altezza di due schermate (schede impilate). La segnalazione sul focus
del primo link della sezione Problemi è stata verificata a mano: l’anello di focus è visibile, il
controllo misurava durante lo scorrimento fluido della pagina.

## Comandi

```bash
npm test                                   # unitari
npm run build:fast && npm run test:e2e     # end-to-end (avvia i server da solo)
SITE_URL=http://127.0.0.1:4321 npm run build:fast && npm start   # in un terminale
npm run lighthouse                         # in un altro
```
