# Orqestra, sito ufficiale

**Many intelligences. One direction.** Il sito vetrina di Orqestra, partner tecnologico AI-first per le
piccole e medie imprese italiane: siti web, SEO e automazioni intelligenti.

Stato: **pronto per la revisione, non pubblicato.** Mancano i dati aziendali e le decisioni elencate in
[docs/MISSING-INFO.md](docs/MISSING-INFO.md); `npm run check:launch` dice cosa blocca ancora il lancio.

## Vederlo in locale

Serve Node.js 22.12 o successivo.

```bash
npm install
npm run dev            # sviluppo con ricarica automatica → http://localhost:4321
```

Per vedere la versione di produzione (pagine statiche e server del modulo):

```bash
npm run build          # controllo dei tipi e build in dist/
npm start              # → http://localhost:4321
```

In sviluppo il modulo di contatto salva le richieste di prova in `.data/leads.jsonl` (ignorato da git:
contiene dati personali, cancellalo dopo l’uso). In produzione, senza un canale configurato, il modulo
dice onestamente che l’invio non è attivo e non mostra mai un falso successo.

## Comandi

| Comando                | Che cosa fa                                                             |
| ---------------------- | ----------------------------------------------------------------------- |
| `npm run dev`          | Server di sviluppo                                                      |
| `npm run build`        | `astro check` e build di produzione in `dist/`                          |
| `npm start`            | Avvia `server.mjs` (pagine, header di sicurezza, endpoint del modulo)   |
| `npm run lint`         | ESLint                                                                  |
| `npm run format:check` | Prettier                                                                |
| `npm test`             | Test unitari (validazione, sicurezza, consegna delle richieste)         |
| `npm run test:e2e`     | Test Playwright su desktop e telefono (build richiesta)                 |
| `npm run lighthouse`   | Lighthouse su tutte le pagine, report in `reports/lighthouse/REPORT.md` |
| `npm run check:launch` | Elenco di ciò che blocca ancora il lancio                               |
| `npm run audit:deps`   | `npm audit` sulle dipendenze di produzione                              |
| `npm run brand`        | Rigenera logo, favicon e immagine di condivisione da `src/brand/`       |

## Dove cambiare le cose

- **Dati aziendali, contatti, social, interruttori** (prezzi, WhatsApp, analytics): `src/config/site.ts`.
  Un campo vuoto viene nascosto ovunque: non inventare valori.
- **Testi**: `src/data/` (servizi, FAQ, contenuti della home, navigazione, progetti).
- **Contenuti fittizi di anteprima** (testimonianze, clienti, numeri, casi studio, team):
  `src/data/demo.ts`, accesi da `features.demoContent`. Vanno sostituiti prima del lancio.
- **Animazioni e sfondo**: `src/styles/premium.css` e `src/scripts/motion.ts`.
- **Pagine future** (guide, pagine di nicchia, campagne, pagine locali): `src/content/`, tutte in bozza.
- **Stile**: token in `src/styles/global.css`, regole in [docs/BRAND.md](docs/BRAND.md).
- **Variabili d’ambiente**: copia `.env.example` in `.env` (mai su git).

## Documentazione

| Documento                                    | Argomento                                      |
| -------------------------------------------- | ---------------------------------------------- |
| [ARCHITECTURE](docs/ARCHITECTURE.md)         | Struttura del codice e flusso del modulo       |
| [BRAND](docs/BRAND.md)                       | Identità, palette, tipografia, voce            |
| [SEO](docs/SEO.md)                           | Metadati, dati strutturati, sitemap, contenuti |
| [SECURITY](docs/SECURITY.md)                 | Header, CSP, modulo, segreti, privacy          |
| [DEPLOYMENT](docs/DEPLOYMENT.md)             | Opzioni di hosting e passi di pubblicazione    |
| [INTEGRATIONS](docs/INTEGRATIONS.md)         | Email, n8n, CRM, WhatsApp, prenotazioni        |
| [ANALYTICS](docs/ANALYTICS.md)               | Piano di misurazione (spento)                  |
| [GUIDA-AVVIO](docs/GUIDA-AVVIO.md)           | Cosa preparare prima di avviare l’attività     |
| [MISSING-INFO](docs/MISSING-INFO.md)         | Registro delle informazioni mancanti           |
| [LAUNCH-CHECKLIST](docs/LAUNCH-CHECKLIST.md) | Lista di controllo per il lancio               |
| [TESTING](docs/TESTING.md)                   | Report dei test e delle prestazioni            |
| [COSTS](docs/COSTS.md)                       | Stima dei costi ricorrenti                     |
| [ROADMAP](docs/ROADMAP.md)                   | Prossimi passi                                 |
| [CHANGELOG](docs/CHANGELOG.md)               | Storia delle versioni                          |
| [THIRD-PARTY](docs/THIRD-PARTY.md)           | Licenze di terze parti                         |
| [decisions/](docs/decisions/)                | Decisioni architetturali (ADR)                 |
