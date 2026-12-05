# 0001. Astro statico con un solo endpoint server

Stato: accettata (dicembre 2026)

## Contesto

Il sito è una vetrina con un modulo di contatto. Deve essere velocissimo (Lighthouse ≥ 95), accessibile,
economico da ospitare e facile da modificare. Il fondatore ha delegato le scelte tecniche reversibili.

## Decisione

Astro 7 con output statico; solo `/api/contact`, `/grazie` e `/contatti/non-inviato` girano sul server
tramite `@astrojs/node` in modalità `middleware`, dietro un piccolo `server.mjs` che aggiunge header di
sicurezza, compressione e cache. Niente framework client: script TypeScript piccoli dove servono.

## Conseguenze

- HTML statico, JavaScript minimo, punteggi Lighthouse 98–100.
- Serve un processo Node in produzione (vedi 0004); il passaggio a una piattaforma serverless richiede
  solo il cambio di adattatore.
- I testi stanno in file TypeScript e Markdown: si modificano nel repository, senza CMS.
