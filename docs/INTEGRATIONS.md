# Integrazioni

Tutte **preparate e spente.** Nessuna si attiva senza approvazione del fondatore, perché ognuna
comporta un fornitore, un costo o un trattamento di dati da dichiarare nella privacy policy.

## Consegna delle richieste del modulo

Scegli il canale con `LEAD_DRIVER` (vedi `.env.example`). Un solo canale per volta.

### `webhook`: n8n, Make, un CRM

Variabili: `LEAD_WEBHOOK_URL` (https), `LEAD_WEBHOOK_SECRET` (≥ 32 caratteri casuali).

Richiesta inviata:

```http
POST <LEAD_WEBHOOK_URL>
Content-Type: application/json
X-Orqestra-Timestamp: 1767225600
X-Orqestra-Signature: sha256=<hex>
X-Orqestra-Lead-Id: <uuid>

{
  "type": "lead.created",
  "version": 1,
  "lead": {
    "id": "…", "receivedAt": "2027-01-15T09:30:00.000Z", "source": "sito:/contatti",
    "nome": "…", "azienda": "…", "email": "…", "telefono": "", "sito": "",
    "servizio": "Realizzazione sito web", "messaggio": "…", "marketing": false,
    "consents": { "privacyNoticeShown": true, "marketing": false }
  }
}
```

La firma è `HMAC-SHA256(secret, "<timestamp>.<body>")` in esadecimale. Il destinatario deve:

1. ricalcolare la firma sul corpo **grezzo** e confrontarla in tempo costante;
2. rifiutare richieste con timestamp più vecchio di 5 minuti (protezione dal replay);
3. rispondere 2xx solo dopo aver salvato la richiesta: ogni altra risposta, o nessuna risposta in
   8 secondi, fa vedere al visitatore "non siamo riusciti a inviare la richiesta".

Esempio n8n: nodo **Webhook** (POST, "Raw body" attivo) → nodo **Code** che verifica la firma con
`crypto.createHmac('sha256', secret).update(ts + '.' + rawBody).digest('hex')` → **IF** firma valida →
salvataggio (Google Sheets, Airtable, CRM) e notifica email → nodo **Respond to Webhook** con 200.

### `resend`: email diretta

Variabili: `RESEND_API_KEY`, `LEAD_EMAIL_TO`, `LEAD_EMAIL_FROM` (un mittente su un dominio verificato
in Resend). L’email arriva in testo semplice, con `Reply-To` impostato sull’indirizzo del visitatore.

### `file` e `none`

`file` scrive in `.data/leads.jsonl`: solo sviluppo. `none` (predefinito in produzione) risponde 503 e
il visitatore legge che l’invio non è attivo.

## CRM

Nessun CRM scelto. Il webhook è il punto d’ingresso: n8n può creare il contatto in HubSpot, Pipedrive,
Notion o un foglio. Il consenso marketing (`consents.marketing`) va riportato nel CRM: senza
consenso, solo la risposta alla richiesta.

## WhatsApp

`features.whatsapp` è attivo ma il pulsante compare solo quando `site.contacts.whatsapp` contiene un
numero (formato internazionale senza spazi). È un semplice link `wa.me`: nessuno script di terzi.

## Prenotazione della consulenza

`features.booking` è attivo ma il link compare su `/contatti` solo con `site.contacts.bookingUrl`
(Cal.com, Calendly…). È un link esterno, non un widget incorporato: niente cookie di terzi sul sito.
Un widget incorporato richiederebbe CSP, cookie policy e consenso.

## Analytics

Vedi `docs/ANALYTICS.md`.

## Antispam avanzato (se servirà)

Cloudflare Turnstile o Friendly Captcha. Richiedono: script e `connect-src` in CSP, verifica lato
server in `api/contact.ts`, aggiornamento della privacy policy.
