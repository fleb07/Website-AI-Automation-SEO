# 0002. Consegna delle richieste tramite driver intercambiabili

Stato: accettata (dicembre 2026)

## Contesto

Nessun servizio email o CRM è attivo. Il modulo non deve mai mostrare un successo falso e non deve
richiedere servizi a pagamento senza approvazione.

## Decisione

Un’interfaccia `deliver()` con quattro driver scelti da `LEAD_DRIVER`: `file` (sviluppo), `webhook`
(JSON firmato HMAC-SHA256, per n8n o un CRM), `resend` (email), `none` (predefinito in produzione:
risposta 503 onesta). Il successo si mostra solo dopo una consegna riuscita; `/grazie` richiede un
token firmato.

## Conseguenze

- Attivare un canale è una questione di variabili d’ambiente, senza modifiche al codice.
- Finché nessun canale è configurato, il sito pubblicato direbbe che l’invio non è attivo:
  `npm run check:launch` lo segnala come bloccante.
