# Pubblicazione

Stato: **non pubblicato.** La scelta dell’hosting è rimandata dal fondatore ("decidi più avanti").
Il progetto è pronto per qualunque piattaforma che esegua Node.js 22; per piattaforme serverless
basta cambiare l’adattatore di Astro. Ogni pubblicazione richiede l’approvazione del fondatore.

## Che cosa serve all’hosting

- Node.js ≥ 22.12, un processo sempre attivo (`npm start`), HTTPS.
- Variabili d’ambiente (vedi `.env.example`): `SITE_URL`, `LEAD_DRIVER` e le variabili del driver,
  `LEAD_SIGNING_SECRET`, `TRUST_PROXY=true` se c’è un proxy davanti, `PORT` se la piattaforma lo impone.
- Circa 100 MB di RAM. Nessun database.

## Opzioni a confronto

| Opzione                                                                           | Pro                                                                 | Contro                                                                                                                          |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| **A. Piattaforma Node gestita** (Render, Railway, Fly.io, Northflank; regione UE) | Deploy da GitHub, HTTPS automatico, nessuna manutenzione del server | Costo mensile fisso; i piani gratuiti spesso sospendono il processo                                                             |
| **B. VPS** (Hetzner, OVHcloud, Aruba; UE) con Caddy o Nginx                       | Costo più basso, controllo completo, ci può girare anche n8n        | Aggiornamenti e sicurezza del server a tuo carico                                                                               |
| **C. Serverless** (Netlify, Vercel, Cloudflare)                                   | Gratuito o quasi per questo traffico, CDN globale                   | Cambio di adattatore (`@astrojs/netlify` ecc.), header da riportare nella loro configurazione, rate limit in memoria inefficace |

**Raccomandazione:** A per partire (meno lavoro operativo), B se si decide di ospitare n8n in proprio.
In ogni caso dati e server nell’Unione Europea, per semplificare la privacy policy.

## Passi (opzione A o B)

1. Scegli il dominio e registralo (vedi `docs/COSTS.md`).
2. Crea il servizio collegato al repository, ramo principale.
3. Comando di build: `npm ci && npm run build`. Comando di avvio: `npm start`.
4. Imposta le variabili d’ambiente. `SITE_URL` deve essere presente **anche durante la build**
   (canonical, sitemap, robots).
5. Collega il dominio, attiva HTTPS, reindirizza la versione senza `www` (o con) sull’altra.
6. Configura il canale delle richieste (`docs/INTEGRATIONS.md`) e prova un invio reale.
7. Esegui `npm run check:launch` con le stesse variabili: deve finire senza punti bloccanti.
8. Segui `docs/LAUNCH-CHECKLIST.md`.

Per la VPS: un utente senza privilegi, il servizio gestito da `systemd` con `Restart=always`,
Caddy come proxy (HTTPS automatico) verso `127.0.0.1:4321`, `HOST=127.0.0.1`, `TRUST_PROXY=true`,
aggiornamenti automatici di sicurezza, firewall con solo le porte 80, 443 e SSH.

## Opzione C: cambio di adattatore

1. `npm i @astrojs/netlify` (o `vercel`, `cloudflare`) e sostituisci `node()` in `astro.config.mjs`.
2. Riporta `SECURITY_HEADERS` di `server.mjs` nel file di header della piattaforma.
3. Il rate limit in memoria non vale tra istanze: usa la protezione della piattaforma o un archivio
   condiviso.
4. Riesegui `npm run test:e2e` contro l’anteprima della piattaforma.

## Lovable

Esiste un prototipo parallelo nello spazio Lovable del fondatore (progetto separato). La fonte di
verità per il sito di produzione è questo repository. Il prototipo non va pubblicato senza
approvazione.

## Ritorno a una versione precedente

Ogni build è riproducibile da un commit. Per tornare indietro: ridistribuisci il commit precedente
dalla piattaforma (A, C) o `git checkout <commit> && npm ci && npm run build` e riavvio (B).
