# Registro delle informazioni mancanti

Il sito non inventa nulla: ciò che manca è nascosto o segnato come "[… da completare]". Questa tabella
dice cosa serve, chi lo decide, dove va inserito e cosa succede finché manca.
`npm run check:launch` verifica in automatico i punti marcati **B** (bloccanti per il lancio).
Per gli adempimenti dell’attività (partita IVA, contratti, AI Act) vedi `docs/GUIDA-AVVIO.md`.

## Identità legale e contatti

| #   | Informazione                              | Dove va                                       | Finché manca                                             | B   |
| --- | ----------------------------------------- | --------------------------------------------- | -------------------------------------------------------- | --- |
| 1   | Ragione sociale o nome del titolare       | `site.legal.companyName`                      | Footer senza dati legali, privacy in bozza               | B   |
| 2   | Forma giuridica                           | `site.legal.legalForm`                        | Segnaposto in privacy policy                             | B   |
| 3   | Partita IVA (e codice fiscale se diverso) | `site.legal.vatNumber`, `taxCode`             | Obbligatoria sul sito di un’impresa                      | B   |
| 4   | Sede legale                               | `site.legal.registeredOffice`                 | Segnaposto in privacy policy                             | B   |
| 5   | REA, capitale sociale, PEC (se società)   | `site.legal.rea`, `shareCapital`, `pec`       | Nascosti                                                 |     |
| 6   | Email di contatto (dominio aziendale)     | `site.contacts.email`                         | Segnaposto in privacy e cookie policy; nessun link email | B   |
| 7   | Telefono                                  | `site.contacts.phone`                         | Nascosto                                                 |     |
| 8   | Numero WhatsApp Business                  | `site.contacts.whatsapp`                      | Pulsante nascosto                                        |     |
| 9   | Link di prenotazione (Cal.com…)           | `site.contacts.bookingUrl`                    | Nascosto                                                 |     |
| 10  | Profili social attivi                     | `site.social`                                 | Sezione nascosta                                         |     |
| 11  | Indirizzo per segnalazioni di sicurezza   | `public/.well-known/security.txt` (da creare) | Nessun canale dichiarato                                 |     |

## Decisioni tecniche e commerciali

| #   | Decisione                                | Dove                          | Note                                               | B   |
| --- | ---------------------------------------- | ----------------------------- | -------------------------------------------------- | --- |
| 12  | Dominio                                  | `SITE_URL`                    | Senza, il sito è un’anteprima `noindex`            | B   |
| 13  | Hosting                                  | `docs/DEPLOYMENT.md`          | Rimandato dal fondatore                            | B   |
| 14  | Canale delle richieste (email o n8n/CRM) | `LEAD_DRIVER` e variabili     | Il modulo risponde "invio non attivo"              | B   |
| 15  | Segreto di firma                         | `LEAD_SIGNING_SECRET`         | `openssl rand -hex 32`                             | B   |
| 16  | Prezzi e piani pubblici                  | `pricing`, `features.pricing` | Restano privati; l’ipotesi interna non si pubblica |     |
| 17  | Analytics (strumento e base giuridica)   | `docs/ANALYTICS.md`           | Spento                                             |     |
| 18  | Condizioni contrattuali, tempi, garanzie | Pagine servizio               | Il sito non ne parla                               |     |

## Privacy (con un consulente)

| #   | Informazione                                       | Dove                             | B   |
| --- | -------------------------------------------------- | -------------------------------- | --- |
| 19  | Responsabili del trattamento (hosting, email, CRM) | `src/pages/privacy-policy.astro` | B   |
| 20  | Trasferimenti extra UE                             | idem                             | B   |
| 21  | Tempo di conservazione delle richieste             | idem                             | B   |
| 22  | Tempo di conservazione dei log del server          | idem                             | B   |
| 23  | Revisione finale di privacy e cookie policy        | —                                | B   |

## Contenuti fittizi da sostituire (bloccanti)

Per l’anteprima del design il sito mostra dati **inventati** in `src/data/demo.ts`, accesi da
`features.demoContent`. Pubblicare recensioni, clienti o risultati inventati è una pratica commerciale
scorretta (Codice del consumo, art. 23; direttiva UE 2019/2161): `npm run check:launch` blocca il
lancio finché ce n’è uno.

| #   | Blocco                        | Dove compare          | Che cosa serve                          | B   |
| --- | ----------------------------- | --------------------- | --------------------------------------- | --- |
| 29  | Numeri (62+, 34, 4,9/5, 11 h) | Home, pagine servizio | Dati reali e verificabili               | B   |
| 30  | Testimonianze (6)             | Home, pagine servizio | Citazioni vere con consenso scritto     | B   |
| 31  | Nomi dei clienti (8)          | Home, pagine servizio | Clienti veri che accettano di comparire | B   |
| 32  | Casi studio (3)               | Home, `/progetti`     | Progetti veri con risultati misurati    | B   |
| 33  | Team (3 persone)              | `/chi-siamo`          | Nomi, ruoli e foto reali (o solo tu)    | B   |

Per ogni blocco: sostituisci i dati e metti `fictitious: false`, oppure spegni tutto con
`features.demoContent: false` (tornano i testi "siamo una realtà nuova").

## Contenuti e prove (mai inventati)

| #   | Contenuto                                              | Quando                                                         |
| --- | ------------------------------------------------------ | -------------------------------------------------------------- |
| 24  | Progetto demo terminato: link, schermate, misure reali | `src/data/portfolio.ts` (`measured`, `demoUrl`), quando pronto |
| 25  | Primi clienti, con consenso scritto                    | Portfolio e, se vorranno, testimonianze                        |
| 26  | Foto del fondatore e breve biografia                   | `/chi-siamo`, solo se il fondatore lo desidera                 |
| 27  | Contenuti locali veri per le pagine di zona            | `src/content/landing/`                                         |
| 28  | Guide e articoli                                       | `src/content/risorse/`                                         |
