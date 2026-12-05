# Lista di controllo per il lancio

Da completare nell’ordine. Ogni punto con ⚙ è verificato da `npm run check:launch`.

## 1. Dati e decisioni

- [ ] ⚙ Ragione sociale, forma giuridica, partita IVA, sede legale in `src/config/site.ts`
- [ ] ⚙ Email di contatto su dominio aziendale in `site.contacts.email`
- [ ] Telefono, WhatsApp, prenotazione, social: inseriti solo se reali e attivi
- [ ] Dominio registrato; hosting scelto e approvato (`docs/DEPLOYMENT.md`)
- [ ] Testi riletti dal fondatore, in particolare servizi e FAQ

## 2. Privacy

- [ ] ⚙ Nessun segnaposto "[… da completare]" in privacy e cookie policy
- [ ] Fornitori indicati come responsabili del trattamento (hosting, email, CRM)
- [ ] Policy riviste da un consulente; data "Ultimo aggiornamento" (`site.legalUpdated`) aggiornata
- [ ] Il consenso marketing arriva nel CRM e viene rispettato

## 3. Configurazione

- [ ] ⚙ `SITE_URL` in https, presente anche durante la build
- [ ] ⚙ `LEAD_DRIVER` = `webhook` o `resend`, con tutte le sue variabili
- [ ] ⚙ `LEAD_SIGNING_SECRET` casuale, almeno 32 caratteri
- [ ] `TRUST_PROXY=true` solo se c’è un proxy che imposta `X-Forwarded-For`
- [ ] ⚙ `.env` e `.data/` non tracciati da git

## 4. Prima della pubblicazione

- [ ] `npm run build` senza errori
- [ ] `npm test` e `npm run test:e2e` verdi
- [ ] `npm run lighthouse` con tutte le categorie ≥ 95
- [ ] ⚙ `npm run check:launch` senza punti bloccanti
- [ ] Approvazione del fondatore

## 5. Subito dopo

- [ ] HTTPS attivo, redirect www ↔ senza www, HSTS verificato su tutti i sottodomini
- [ ] Invio di una richiesta vera dal dominio: arriva, `/grazie` si apre, risposta inviata
- [ ] Prova da telefono: menu, modulo, link WhatsApp/telefono se presenti
- [ ] `https://dominio/robots.txt` consente l’indicizzazione e indica la sitemap
- [ ] Search Console e Bing Webmaster Tools: dominio verificato, sitemap inviata
- [ ] Anteprima di condivisione controllata (LinkedIn, WhatsApp)
- [ ] Header di sicurezza verificati (per esempio con securityheaders.com)
- [ ] Backup: il repository è la fonte; le richieste vivono nel canale scelto (email/CRM)

## 6. Nel primo mese

- [ ] Search Console: pagine indicizzate, nessun errore di copertura
- [ ] Prime richieste: qualità, tempi di risposta, eventuale spam
- [ ] Decisione su analytics e su Google Business Profile
