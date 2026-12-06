# Reverse engineering dei siti di riferimento (metodo craft-anything, solo osservazione)

Fonte: pagine live a 1440×900, `.craft/inspect.mjs`, dati grezzi in `findings.json`, fogli di contatto in `shots/`.

| Sito | Tecnica osservata | Evidenza | Come la usiamo |
|---|---|---|---|
| Atelier Veil | Hero cinematografico a tutto schermo (video + 4 canvas), serif display (Cormorant) + Inter | `canvas: 4`, `video: 1`, font | Hero a tutto schermo con scena WebGL + titoli in serif display |
| Atelier Veil | Grana fissa su tutta la pagina | `.noise-overlay {position:fixed; mix-blend-mode:overlay; opacity:.025}` | Grana SVG fissa, overlay |
| Atelier Veil | Pannelli "liquid glass" | `.liquid-glass {backdrop-filter: blur(24px) saturate(140%)}` + bordo a gradiente | Header e pannelli in vetro |
| Atelier Veil | Vetrina orizzontale bloccata con testo gigante sullo sfondo | screenshot 15–45% | Servizi in scorrimento orizzontale bloccato |
| Tutti e 5 | Scorrimento fluido Lenis | classe `lenis` su `<html>` | Lenis |
| Kestrelwind | Hero con quadrante vivo + letture tecniche in monospace | screenshot 0%, JetBrains Mono | Cruscotto "dal vivo" del sistema Orqestra |
| Kestrelwind | Sezione "Twelve layers" che si scompone allo scorrimento | screenshot 60% | "Cinque livelli" del sistema, bloccati e svelati allo scorrimento |
| Kestrelwind | Configuratore con riepilogo vivo | screenshot 45% | "Componi il tuo progetto" → modulo precompilato |
| Kestrelwind | Easing easeOutCirc | `cubic-bezier(0.075,0.82,0.165,1)` | Easing delle entrate |
| ScjdohcdipC | Oggetto 3D nell'hero, serif display sottile, cursore personalizzato, `light-sweep` | `.ss-cursor`, keyframe `light-sweep`, easing `cubic-bezier(0.19,1,0.22,1)` | Cursore ad anello, riflesso sui bottoni, easing expo |
| ScjdohcdipC | Sezione "Nothing claimed that isn't true" | heading | Sezione trasparenza |
| Duskroast | Builder di abbonamento, trame a righe (`barista-grid`) | CSS | Trame di sfondo nei pannelli |
| Groovehaven | Marquee (`marquee-x`), elementi rotanti | keyframes | Marquee degli strumenti |

Font esterni (Google Fonts) non li copiamo: i nostri sono self-hosted (CSP, privacy).
