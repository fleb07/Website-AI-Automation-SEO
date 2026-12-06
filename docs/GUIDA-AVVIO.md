# Guida per l’avvio di Orqestra

Cosa devi decidere, preparare e inserire prima di aprire l’attività e pubblicare il sito, e tutto ciò
che serve sapere per gestirlo. Le indicazioni fiscali e legali sono un promemoria, non una consulenza:
**ogni punto segnato ⚖ va confermato con il commercialista o con un consulente privacy/legale.**

## 1. Avvio dell’attività

### Fiscale e amministrativo ⚖

- **Forma dell’attività.** Libero professionista (gestione separata INPS) o impresa iscritta alla
  Camera di Commercio (ditta individuale, poi eventualmente SRL/SRLS). Cambia contributi, obblighi e
  costi fissi: decidilo prima di tutto il resto.
- **Partita IVA e codice ATECO.** Per siti web, SEO e automazioni si usano codici delle divisioni 62
  (programmazione e consulenza informatica) e 63 (servizi di informazione). Dal 2025 è in vigore la
  classificazione ATECO 2025: scegli il codice esatto con il commercialista.
- **Regime fiscale.** Forfettario, se hai i requisiti (oggi soglia di ricavi di 85.000 €, da
  verificare), oppure ordinario. Il regime decide anche come scrivere i prezzi nei preventivi (con o
  senza IVA).
- **Fatturazione elettronica** obbligatoria per tutti, forfettari compresi: scegli il software o usa
  il servizio gratuito dell’Agenzia delle Entrate.
- **PEC** (domicilio digitale): obbligatoria per le imprese iscritte al Registro delle imprese, utile
  comunque per i rapporti con la pubblica amministrazione.
- **Conto corrente dedicato** all’attività.
- **Assicurazione** di responsabilità civile professionale, meglio se con copertura per incidenti
  informatici (cyber): non sempre obbligatoria, ma consigliata perché gestirai siti e dati dei clienti.

### Nome e marchio

- Verifica che "Orqestra" non sia già un marchio registrato per servizi simili (banche dati UIBM ed
  EUIPO, classi 35 e 42). Meglio saperlo prima di stampare e investire sul nome.
- Valuta la registrazione del marchio (nazionale o UE) quando l’attività parte.
- Registra il dominio (vedi sezione 3) e, se ti interessano, i profili social con lo stesso nome,
  anche solo per riservarli.

### Contratti e documenti per i clienti ⚖

Il sito promette già alcune cose nelle FAQ: i contratti devono rispettarle.

| Promessa sul sito                                                                  | Che cosa serve                                                                                       |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Primo confronto gratuito e senza impegno                                           | Uno script della call e un modello di proposta scritta                                               |
| Preventivo scritto e personalizzato                                                | Modello di preventivo: pagine, funzioni, tempi, prezzo, IVA, validità                                |
| Abbonamento annuale con sito e manutenzione                                        | Condizioni: cosa è incluso, durata, rinnovo, disdetta, cosa succede al sito se l’abbonamento finisce |
| Manutenzione: aggiornamenti, sicurezza, backup, piccole modifiche                  | Limiti scritti (quante modifiche, tempi di intervento) e procedura di backup reale                   |
| Dominio intestato all’impresa del cliente                                          | Procedura di registrazione a nome del cliente                                                        |
| Proprietà di contenuti e codice indicata nel contratto                             | Clausola su proprietà e licenze, anche dei componenti di terze parti                                 |
| SEO senza promesse di posizionamento, con report chiari                            | Modello di report mensile                                                                            |
| Prima di usare AI o fornitori esterni, il cliente viene informato e dà il consenso | Scheda fornitori/dati per ogni automazione; accordi con i fornitori                                  |

Documenti da preparare:

- **Condizioni generali di servizio** (B2B). Se lavorerai anche con privati servono anche le
  informazioni e il diritto di recesso del Codice del consumo.
- **Accordo sul trattamento dei dati** (art. 28 GDPR) con ogni cliente: quando gestisci il suo sito,
  i suoi moduli o le sue automazioni, tratti dati per suo conto.
- **Registro dei trattamenti** semplice per la tua attività e per i clienti.
- **Accordi con i tuoi fornitori** (hosting, email, strumenti di automazione, servizi di AI): dove
  stanno i dati, se escono dall’UE, se vengono usati per addestrare modelli.

### Intelligenza artificiale ⚖

- **AI Act (Regolamento UE 2024/1689).** Chi usa sistemi di AI deve garantire un’adeguata
  alfabetizzazione del personale (art. 4, in vigore da febbraio 2025). Per chatbot e assistenti che
  realizzi per i clienti, le persone devono sapere che stanno parlando con un sistema di AI (obblighi
  di trasparenza, art. 50).
- **Legge italiana sull’intelligenza artificiale (L. 132/2025):** verifica con il consulente gli
  obblighi di informazione verso i clienti sull’uso dell’AI nella tua attività.
- Per ogni automazione: supervisione umana sui passaggi critici (lo promette il sito), nessun dato
  personale inviato a servizi di AI senza base giuridica e accordo con il fornitore.

## 2. Dati da inserire nel sito

Tutto in `src/config/site.ts`. Un campo vuoto resta nascosto; quando lo compili compare da solo nel
footer, nelle policy e nei dati strutturati.

| Dato                                      | Campo                              | Obbligatorio per il lancio |
| ----------------------------------------- | ---------------------------------- | -------------------------- |
| Ragione sociale o nome e cognome          | `legal.companyName`                | Sì                         |
| Forma giuridica                           | `legal.legalForm`                  | Sì                         |
| Partita IVA (e codice fiscale se diverso) | `legal.vatNumber`, `taxCode`       | Sì, va sul sito            |
| Sede legale                               | `legal.registeredOffice`           | Sì (solo footer e privacy) |
| REA, capitale sociale, PEC                | `legal.rea`, `shareCapital`, `pec` | Se sei una società         |
| Email di contatto sul dominio             | `contacts.email`                   | Sì                         |
| Telefono                                  | `contacts.phone`                   | No                         |
| WhatsApp Business                         | `contacts.whatsapp`                | No                         |
| Link per prenotare la call (Cal.com…)     | `contacts.bookingUrl`              | No                         |
| Profili social attivi                     | `social`                           | No                         |

Nella privacy policy (`src/pages/privacy-policy.astro`) completa anche: fornitori che trattano i dati
(hosting, email, CRM), eventuali trasferimenti fuori dall’UE, per quanto tempo conservi le richieste e
i log del server. Poi falla rivedere ⚖ e aggiorna la data in `site.legalUpdated`.

## 3. Decisioni e account da creare

1. **Dominio** (`.it`, eventualmente anche `.com`): diventa `SITE_URL`.
2. **Email sul dominio** (per esempio `info@` e un indirizzo per le richieste).
3. **Hosting**: consigliata una piattaforma Node gestita in UE; una VPS se vuoi ospitare anche n8n
   (`docs/DEPLOYMENT.md`).
4. **Canale delle richieste**: email con Resend, oppure n8n verso un CRM o un foglio
   (`docs/INTEGRATIONS.md`). Genera i segreti con `openssl rand -hex 32`.
5. **Google Search Console** e Bing Webmaster Tools dopo la pubblicazione.
6. **Google Business Profile**, se vuoi comparire su Maps, come attività che serve i clienti a
   domicilio, senza indirizzo pubblico.
7. **Analytics**: solo dopo aver scelto uno strumento senza cookie e aggiornato le policy
   (`docs/ANALYTICS.md`).
8. **Prezzi pubblici**: quando avrai un listino approvato, si accendono con `features.pricing`.

## 4. Contenuti da preparare

> **Attenzione:** oggi il sito mostra testimonianze, clienti, numeri, casi studio e un team
> **inventati**, per farti vedere l’aspetto finale. Stanno tutti in `src/data/demo.ts` e il controllo
> pre-lancio blocca la pubblicazione finché ci sono. Vanno sostituiti con dati veri (con il consenso
> scritto delle persone citate) o spenti con `features.demoContent: false`. Dettaglio in
> `docs/MISSING-INFO.md`, righe 29–33.

- **Progetto dimostrativo** (assistenza elettrodomestici vicino a Perugia): quando è pronto, aggiungi
  link, schermate e solo risultati misurati davvero in `src/data/portfolio.ts`.
- **Primi clienti**: casi studio e testimonianze solo con consenso scritto.
- **Chi siamo**: una tua foto e una breve biografia, se vuoi metterci la faccia (consigliato per la
  fiducia di una realtà nuova).
- **Guide** in `src/content/risorse/`, a partire dalle domande vere che ricevi.
- **Pagine locali e di nicchia** in `src/content/landing/`: solo con contenuti veri e specifici.

## 5. Come funziona il sito, in pratica

- **Modificare un testo**: file in `src/data/` (servizi, FAQ, home) o nelle pagine in `src/pages/`.
- **Vederlo in locale**: `npm install`, poi `npm run dev` → http://localhost:4321.
- **Prima di pubblicare una modifica**: `npm run build`, `npm test`, `npm run test:e2e`.
- **Prima del lancio**: `npm run check:launch` deve finire senza punti bloccanti, poi
  `docs/LAUNCH-CHECKLIST.md`.
- **Le richieste dei clienti** arrivano nel canale scelto (email o CRM). Il sito non le conserva.
  Rispondi entro un tempo che puoi mantenere e che, se vuoi, puoi scrivere su `/contatti`.
- **Manutenzione** (circa un’ora al mese): aggiornare le dipendenze (`npm outdated`,
  `npm run audit:deps`), rifare i test, controllare Search Console.
- **Sicurezza**: mai segreti nel codice (solo `.env`), aggiornamenti regolari, accesso a hosting e
  dominio con autenticazione a due fattori.

## 6. Il prototipo su Lovable

È una versione parallela costruita con Lovable nel tuo spazio di lavoro, utile per sperimentare e
mostrare idee. Il sito da pubblicare è quello di questo repository. Il prototipo non è pubblicato:
pubblicarlo è una tua decisione, e se lo fai le regole sono le stesse (niente dati inventati, policy
completate prima).

## 7. Ordine consigliato fino al lancio di gennaio 2027

1. Commercialista: forma, partita IVA, regime, PEC, conto. Verifica del marchio.
2. Dominio, email, hosting; canale delle richieste.
3. Dati in `site.ts`; privacy e cookie policy completate e riviste.
4. Contratto, preventivo, accordo sui dati; listino interno.
5. `npm run check:launch` verde, pubblicazione, Search Console, prova di una richiesta reale.
6. Progetto dimostrativo completato e mostrato; primi contenuti.
