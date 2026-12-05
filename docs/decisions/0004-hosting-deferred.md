# 0004. Hosting rimandato, build portabile

Stato: accettata (dicembre 2026)

## Contesto

Il fondatore ha chiesto di decidere l’hosting più avanti.

## Decisione

Build portabile su qualsiasi piattaforma con Node.js 22 (`npm start`), senza dipendenze da servizi di
una piattaforma specifica. Le opzioni (piattaforma Node gestita, VPS, serverless) e la
raccomandazione sono in `docs/DEPLOYMENT.md`. Una build senza `SITE_URL` è un’anteprima `noindex`.

## Conseguenze

- Nessun lock-in; il cambio verso serverless richiede un adattatore diverso e la copia degli header.
- Il rate limit è in memoria: adeguato a una sola istanza, da rivedere con più istanze.
