# Analytics e misurazione

Stato: **spento** (`features.analytics = false`). Nessun cookie, nessuno script di terzi, nessun dato
inviato. Si attiva solo dopo aver scelto lo strumento e definito la base giuridica.

## Che cosa misurare

L’obiettivo del sito è una cosa sola: richieste qualificate dal modulo. Gli eventi sono già nel codice
(`src/lib/analytics.ts`, attributi `data-track`) e oggi restano locali (evento DOM `orqestra:track`).

| Evento                                                          | Quando                                   |
| --------------------------------------------------------------- | ---------------------------------------- |
| `cta_hero`                                                      | Click sul bottone principale dell’hero   |
| `cta_hero_secondary`                                            | Click sul link secondario dell’hero      |
| `cta_nav`, `cta_nav_mobile`                                     | Click sul bottone della navigazione      |
| `cta_service`                                                   | Click sul bottone di una pagina servizio |
| `cta_final`                                                     | Click sul bottone della chiusura         |
| `cta_footer`                                                    | Click sul contatto nel footer            |
| `form_start`                                                    | Prima interazione con il modulo          |
| `form_submit_success`                                           | Invio riuscito (la richiesta è arrivata) |
| `form_submit_error`                                             | Invio non riuscito                       |
| `whatsapp_click`, `phone_click`, `email_click`, `booking_click` | Contatti diretti                         |

KPI: richieste al mese, tasso di conversione della pagina `/contatti`, pagina di provenienza delle
richieste, abbandono del modulo (`form_start` senza `form_submit_success`).

## Strumento consigliato

Uno strumento senza cookie e senza dati personali, ospitato in UE: **Plausible** (UE, a pagamento) o
**Umami** (ospitabile sulla stessa VPS). Con uno strumento così, configurato senza cookie e con IP
anonimizzati, il Garante consente in genere l’uso senza banner di consenso, ma va comunque
descritto nella cookie e privacy policy: **la verifica spetta al consulente privacy.**

Google Analytics 4 e i pixel pubblicitari richiedono invece un banner di consenso preventivo
(gestore dei consensi, blocco degli script prima del consenso) e non sono consigliati per ora.

## Come attivarlo

1. Scegli lo strumento; aggiorna privacy e cookie policy.
2. In `src/config/site.ts`: `analytics.provider`, `analytics.domain`, `analytics.scriptUrl`,
   poi `features.analytics = true`.
3. In `astro.config.mjs` aggiungi l’origine dello script a `script-src` e `connect-src` della CSP.
4. Aggiorna il test e2e "nessuna richiesta di terzi" con l’origine ammessa.
5. Verifica in anteprima che gli eventi arrivino.
