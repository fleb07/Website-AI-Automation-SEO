# CLAUDE.md, istruzioni per chi lavora su questo repository

Sito ufficiale di Orqestra (Astro 7, TypeScript, CSS a token, un endpoint server per il modulo).
Contesto di prodotto in `PRODUCT.md`, struttura in `docs/ARCHITECTURE.md`.

## Regole che non si negoziano

1. **Niente fatti inventati.** Testimonianze, clienti, loghi, numeri, risultati, anni di esperienza,
   team, certificazioni, partnership, prezzi, indirizzi, telefoni, email, P.IVA, profili social: si
   pubblicano solo se il fondatore li fornisce. Tutti i dati aziendali stanno in `src/config/site.ts`;
   un campo `null` si nasconde da solo.
   **Eccezione voluta dal fondatore:** i contenuti FITTIZI di anteprima (testimonianze, clienti,
   numeri, casi studio, team) stanno solo in `src/data/demo.ts`, si accendono con
   `features.demoContent`, ogni blocco porta `data-demo` e `npm run check:launch` blocca il lancio
   finché ce n’è uno. Mai copiarli in JSON-LD, metadati o altri file.
2. **I prezzi non si pubblicano** finché `features.pricing` è `false`. L’ipotesi interna di prezzo non
   va scritta in pagine, metadati, JSON-LD o commenti HTML.
3. **Orqestra Labs** è solo una visione futura: mai presentato come servizio attivo.
4. **Il modulo non mostra mai un successo che non c’è stato.** Senza driver configurato risponde 503
   e lo dice.
5. **Nessun tracciamento** (analytics, pixel, font o script esterni) senza base giuridica e via libera:
   `features.analytics` resta `false`. La CSP blocca le origini esterne.
6. **Nessun segreto nel codice.** Solo `.env` (ignorato da git) e `.env.example` con chiavi vuote. Le
   richieste di prova (`.data/`) contengono dati personali e non vanno mai su git.
7. **Nessuna pubblicazione o spesa senza approvazione** del fondatore (deploy, domini, servizi a
   pagamento, Lovable).
8. Copy in italiano, seconda persona singolare, chiaro e concreto. Niente gergo tecnico non spiegato.

## Convenzioni tecniche

- Componenti in `src/components`, dati in `src/data`, pagine in `src/pages`, contenuti futuri in
  `src/content` (sempre `draft: true` finché non sono pronti).
- Solo token semantici nei componenti (`--bg`, `--ink`, `--muted`, `--line`, `--accent`), mai hex.
- Niente attributi `style=""` inline né script inline nuovi: la CSP usa gli hash generati da Astro.
- Gli URL non hanno slash finale; usa `pagePath()` di `src/lib/seo.ts` per confrontare percorsi.
- I file in `public/assets/moments/` sono una libreria di terzi (MIT): non modificarli.
- Ogni sezione della home è alta una schermata a 1440×900 (vedi `docs/BRAND.md`, Layout).
- Movimento: `src/styles/premium.css` e `src/scripts/motion.ts`. Le animazioni nascondono contenuto
  solo con `html.js-motion` (mai con movimento ridotto); i titoli `h2` in testo semplice si animano da
  soli, i blocchi con `.card`, `[data-reveal]` o dentro `.reveal-group`.

## Prima di consegnare una modifica

```bash
npm run check && npm run lint && npm run format:check && npm test
npm run build:fast && npm run test:e2e
```

Per le modifiche visive guarda la pagina a 390, 768, 1024 e 1440 px. Prima del lancio:
`npm run check:launch` e `docs/LAUNCH-CHECKLIST.md`.

## Git

Commit piccoli e descrittivi. Mai committare `.env`, `.data/`, `dist/`, report HTML di Lighthouse.
