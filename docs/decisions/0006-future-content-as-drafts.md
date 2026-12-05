# 0006. Contenuti futuri come bozze non pubblicate

Stato: accettata (dicembre 2026)

## Contesto

Il brief chiede di preparare blog, pagine di nicchia, campagne e pagine locali senza pubblicare pagine
vuote o generiche.

## Decisione

Due collezioni Astro (`risorse`, `landing`) con `draft: true` predefinito. Le rotte generano pagine
solo per le voci con `draft: false`; le bozze non entrano nella sitemap. Le campagne hanno `noindex`
di default.

## Conseguenze

- Pubblicare una pagina significa scrivere contenuti veri e cambiare un campo.
- Nessun contenuto sottile o duplicato finisce indicizzato per errore.
