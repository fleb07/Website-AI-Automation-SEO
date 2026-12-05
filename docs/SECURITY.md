# Sicurezza e privacy

## Header HTTP (server.mjs, su ogni risposta)

| Header                         | Valore                                                                              |
| ------------------------------ | ----------------------------------------------------------------------------------- |
| `Content-Security-Policy`      | `frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'`    |
| `Strict-Transport-Security`    | `max-age=31536000; includeSubDomains` (attivo solo su HTTPS)                        |
| `X-Frame-Options`              | `DENY`                                                                              |
| `X-Content-Type-Options`       | `nosniff`                                                                           |
| `Referrer-Policy`              | `strict-origin-when-cross-origin`                                                   |
| `Permissions-Policy`           | fotocamera, microfono, posizione, pagamenti, sensori, `browsing-topics` disattivati |
| `Cross-Origin-Opener-Policy`   | `same-origin`                                                                       |
| `Cross-Origin-Resource-Policy` | `same-origin`                                                                       |

La CSP per script e stili è un `<meta>` generato da Astro con gli hash SHA-256 di ogni script e stile
in linea: `default-src 'self'`, `img-src 'self' data:`, `font-src 'self'`, `connect-src 'self'`,
`form-action 'self'`, `upgrade-insecure-requests`. Nessuna origine esterna è ammessa: un analytics o un
widget futuro richiede di aggiornare `astro.config.mjs`.

Attenzione a HSTS con `includeSubDomains`: prima di pubblicare, verifica che tutti i sottodomini del
dominio scelto siano in HTTPS.

## Modulo di contatto

- **Origine:** Astro rifiuta i POST da altre origini (`security.checkOrigin`, test 403).
- **Dimensione:** corpo oltre 20 KB rifiutato (413).
- **Rate limit:** `LEAD_RATE_LIMIT` invii per IP ogni 10 minuti (429). In memoria, per istanza: con
  più istanze serve un archivio condiviso. Dietro un proxy imposta `TRUST_PROXY=true` per usare il
  primo IP di `X-Forwarded-For`; senza proxy lascialo `false`, altrimenti l’IP si falsifica.
- **Antispam senza servizi esterni:** campo nascosto `fax_aziendale` e tempo minimo di compilazione
  (3 s). Nessun CAPTCHA, quindi nessun cookie o servizio di terzi. Se lo spam cresce:
  Cloudflare Turnstile o Friendly Captcha, con aggiornamento di privacy policy e CSP.
- **Validazione** lato server con limiti di lunghezza, normalizzazione degli spazi, rimozione dei
  caratteri di controllo, email e URL verificati. Il client usa gli stessi limiti.
- **Nessun falso successo:** la pagina `/grazie` richiede un token HMAC firmato con
  `LEAD_SIGNING_SECRET`, valido 30 minuti; un token falso o scaduto mostra la pagina neutra.
- **Webhook firmati:** `X-Orqestra-Signature: sha256=<HMAC del testo "timestamp.body">`, con
  `X-Orqestra-Timestamp`. Il destinatario deve verificare firma e finestra temporale (5 minuti).
- **Log:** l’endpoint non scrive dati personali nei log, solo l’esito e l’identificativo.

## Segreti

- Solo variabili d’ambiente lette sul server (`astro:env`, `access: 'secret'`): mai incluse nel
  bundle del browser.
- `.env` è ignorato da git; `.env.example` ha solo chiavi vuote. `npm run check:launch` verifica che
  `.env` e `.data/` non siano tracciati.
- Segreti lunghi almeno 32 caratteri casuali: `openssl rand -hex 32`.

## Dati personali (GDPR)

- Dati raccolti: quelli del modulo, più i dati tecnici dei log del server.
- Nessun cookie, `localStorage` o tracciamento: verificato dai test e2e su ogni pagina.
- Nessuna risorsa di terzi caricata dal browser (font, icone e immagini sono locali): verificato
  dai test e2e.
- Le richieste del driver `file` (`.data/leads.jsonl`, permessi 600) sono solo per lo sviluppo.
- Privacy e cookie policy sono bozze strutturate: vanno completate con i dati del titolare e i
  fornitori scelti, e riviste da un consulente prima del lancio.

## Dipendenze

`npm run audit:deps` (npm audit sulle dipendenze di produzione): 0 vulnerabilità al 5 dicembre 2026.
Versioni fissate in `package.json` e `package-lock.json`.

## Segnalare un problema

Prima del lancio va indicato un indirizzo per le segnalazioni di sicurezza (anche in
`/.well-known/security.txt`). Vedi `docs/MISSING-INFO.md`.
