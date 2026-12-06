# Brand

## Nome e frasi

- **Nome:** Orqestra (mai "Orqestra Agency" né "web agency").
- **Tagline:** Many intelligences. One direction.
- **Claim italiano:** Orchestriamo la tecnologia. Trasformiamo il tuo business.
- **Linee di servizio:** Orqestra Web, Orqestra SEO, Orqestra Automation. **Orqestra Labs** esiste solo
  come visione futura e va sempre presentato così.

## Voce

Italiano, seconda persona singolare. Competente, chiara, diretta, rassicurante, concreta.

- Si vende il risultato (più richieste, meno tempo perso), si traduce la tecnologia.
- Niente parole di moda senza significato concreto ("rivoluzionario", "all’avanguardia", "sinergie").
- Niente sigle non spiegate (LLM, API, RAG, MCP): se servono, una frase dice cosa fanno.
- Niente promesse che non si possono mantenere oggi: nessun numero, cliente o risultato inventato.
- Pulsanti con verbo e oggetto: "Richiedi una consulenza gratuita", "Invia la richiesta".
- Errori che spiegano cosa è successo e cosa fare, senza scuse generiche.

## Marchio

Un’orchestra vista dall’alto: archi di punti (le tante intelligenze) seduti intorno a un punto (la
direzione), aperti verso destra, il senso del cammino. Geometria pura in `src/brand/mark.mjs`, che
alimenta sia il componente `Logo.astro` sia `npm run brand`.

| File (in `public/brand/`)                     | Uso                                         |
| --------------------------------------------- | ------------------------------------------- |
| `orqestra-logo-dark.svg` / `-light.svg`       | Simbolo + nome, su fondo scuro / chiaro     |
| `orqestra-logo-mono-white.svg` / `-black.svg` | Monocromo (stampa, timbri, un colore)       |
| `orqestra-symbol-*.svg`                       | Solo simbolo (avatar, icone, spazi stretti) |
| `orqestra-symbol-tile.svg`                    | Simbolo su tessera (app, social)            |
| `orqestra-wordmark-*.svg`                     | Solo nome                                   |

Favicon (`public/favicon.svg`, PNG 32, 192, 512, Apple touch) usano la variante semplificata del
simbolo, leggibile a 16 px. Immagine di condivisione: `public/og/default.png` (1200×630).

Regole: spazio libero intorno al marchio almeno pari all’altezza della "O"; non deformare, ruotare,
ombreggiare o ricolorare fuori palette; sotto i 24 px usare solo il simbolo.

## Palette

Palette del fondatore, rifinita per il contrasto. Nei componenti si usano i token semantici.

| Token          | Hex       | Ruolo                                | Contrasto su `--bg` |
| -------------- | --------- | ------------------------------------ | ------------------- |
| `--bg`         | `#07080C` | Fondo principale                     |                     |
| `--bg-2`       | `#0D0F16` | Fondo alternato                      |                     |
| `--surface`    | `#141722` | Pannelli, campi                      |                     |
| `--line`       | `#272C38` | Bordi                                |                     |
| `--ink`        | `#F5F7FA` | Testo principale                     | 18,1:1              |
| `--muted`      | `#A0A7B5` | Testo secondario e corpo lungo       | 8,0:1               |
| `--faint`      | `#7D8596` | Note, metadati (mai corpo del testo) | 5,3:1               |
| `--accent`     | `#9692FF` | Azione principale, focus, dettagli   | 7,3:1               |
| `--accent-2`   | `#C6C3FF` | Accento chiaro                       | 11,7:1              |
| `--accent-ink` | `#0B0D12` | Testo sui bottoni accento            | 7,3:1 sull’accento  |

Banda chiara (una per pagina al massimo): fondo `#F2F3F7`, testo `#0B0D12` (17,5:1), secondario
`#4A5161` (7,2:1), accento `#5A52DB` (5,2:1). Errore `#FF8A8A` (8,6:1), successo `#7EE2B8`.

Dal redesign di dicembre 2026 (`src/styles/premium.css`) il fondo è più profondo e ci sono tre luci
di sfondo: iris `#5B4FE0`, orchidea `#B48CFF`, bagliore `#7C74FF`. Si usano solo nello sfondo animato,
negli aloni e nei gradienti dei bottoni, mai come colore del testo.

## Tipografia

- **Cormorant Garamond** (variabile) per h1, h2, citazioni e cifre grandi: il tono "su misura".
  **Geist** (variabile) per tutto il resto, **Geist Mono** per piccoli dati tecnici. Tutti serviti dal
  sito stesso, licenza SIL OFL 1.1.
- Scala fluida: display `clamp(3rem … 6.25rem)` (hero della home fino a 7,25 rem), h2 `clamp(2.5rem …
4.25rem)`, h3 `clamp(1.25rem … 1.5rem)`, corpo 17 px, interlinea 1,6. Serif in peso 500, spaziatura
  −0,012 em; h3 in Geist 500.
- Niente maiuscolo spaziato per le etichette; frasi in maiuscolo/minuscolo normale.

## Layout

- Griglia a 12 colonne, contenitore 1280 px, margini laterali uguali (`--gutter`).
- **Una sezione per schermata:** a 1440×900 ogni sezione della home è alta esattamente una schermata;
  sul telefono almeno una. L’hero è da solo nella prima schermata, sotto l’header fisso.
- Titoli di sezione a sinistra (colonne 1–7), testo di accompagnamento allineato alla colonna 8.

## Immagini e movimento

- Niente foto di repertorio con persone finte. Le illustrazioni mostrano il lavoro: la bozza di una
  pagina, una scheda di Google Maps, un flusso di automazione, tutti in HTML e SVG.
- **Hero:** scena WebGL "tante corsie, una direzione": le corsie convergono in un nodo da cui parte una
  sola linea lavanda. Ferma con movimento ridotto, sostituita da SVG.
- **Moments** (uno o due per pagina): `word-highlight` (le parole di una frase si accendono durante lo
  scorrimento) e `iris-opens` (un’apertura circolare). Libreria in `public/assets/moments/`.
- Micro-interazioni: le schede con link salgono di 2 px, le sottolineature si disegnano, i bottoni
  rispondono al passaggio e alla pressione. Tutto rispetta `prefers-reduced-motion`.
- **Livello premium** (`premium.css`, `src/scripts/motion.ts`), dallo studio dei siti di riferimento
  in `.craft/FINDINGS.md`:
  - sfondo animato fisso: tre luci che si muovono lente, griglia sottile, campo che ruota con lo
    scorrimento; grana fotografica sopra tutto; barra di avanzamento della lettura;
  - vetro: header sfocato dopo lo scorrimento, schede con luce che segue il puntatore;
  - titoli che salgono parola per parola, blocchi che entrano in sequenza, cifre che contano;
  - parola gigante in contorno dietro alcune sezioni, che scorre di lato;
  - transizioni tra le pagine (View Transitions), scorrimento fluido con il mouse (Lenis), cursore ad
    anello e bottoni principali "magnetici" sui dispositivi con puntatore;
  - hero: titolo con riflesso, pannello "flusso di esempio" con ora di Perugia; pagine interne con
    un’orbita di luce dietro il titolo.
    Con movimento ridotto tutto è fermo e visibile; senza JavaScript niente resta nascosto.

## Accessibilità

WCAG 2.2 AA: contrasto ≥ 4,5:1 (corpo del testo ≥ 7:1), focus sempre visibile, bersagli tattili
≥ 44 px per i bottoni, navigazione da tastiera, menu mobile come dialog, link "Salta al contenuto".
