# 0003. Nessun tracciamento e nessuna risorsa di terzi

Stato: accettata (dicembre 2026)

## Contesto

Non c’è ancora una base giuridica definita per analytics o pixel. Il sito di un’azienda che vende siti
web deve essere un esempio di privacy e prestazioni.

## Decisione

Nessun cookie, `localStorage`, script, font o immagine di terzi. Font e icone sono ospitati in locale.
La CSP ammette solo il dominio stesso. Gli eventi di conversione esistono nel codice ma restano
locali finché `features.analytics` è spento. WhatsApp e prenotazione sono semplici link.

## Conseguenze

- Nessun banner cookie necessario oggi; i test e2e verificano l’assenza di cookie, storage e
  richieste di terzi su ogni pagina.
- Attivare analytics richiede scelta dello strumento, aggiornamento delle policy e della CSP
  (`docs/ANALYTICS.md`).
