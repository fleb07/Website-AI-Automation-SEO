/**
 * FAQ. Answers must stay prudent while prices, terms and timings are not
 * defined: point to the written quote instead of inventing conditions.
 */
export interface Faq {
  q: string;
  a: string;
  /** Pages where the question is also relevant. */
  tags?: Array<'web' | 'seo' | 'automation' | 'contatti'>;
}

export const faqs: Faq[] = [
  {
    q: 'Quanto costa realizzare un sito web?',
    a: 'Dipende dalle pagine, dalle funzionalità e dai contenuti che servono. Stiamo definendo un’offerta standard in abbonamento annuale pensata per le piccole imprese. Per ogni progetto prepariamo un preventivo scritto e personalizzato dopo il primo confronto, che è gratuito e senza impegno.',
    tags: ['web'],
  },
  {
    q: 'Come funziona l’abbonamento annuale?',
    a: 'Invece di un unico costo iniziale elevato, il sito e la sua manutenzione sono compresi in un canone annuale. Cosa include esattamente, cioè pagine, interventi, hosting, durata e rinnovo, viene scritto nel preventivo prima di qualsiasi impegno.',
    tags: ['web'],
  },
  {
    q: 'La manutenzione è inclusa?',
    a: 'Nell’abbonamento sì, entro i limiti scritti nel contratto: aggiornamenti tecnici, controlli di sicurezza, backup e piccole modifiche concordate. Interventi più ampi, come nuove sezioni o funzionalità, vengono preventivati a parte.',
    tags: ['web'],
  },
  {
    q: 'Posso richiedere soltanto un sito web?',
    a: 'Certo. Molte imprese partono dal sito. SEO e automazioni sono servizi separati che puoi aggiungere quando, e se, ti servono.',
    tags: ['web'],
  },
  {
    q: 'Posso migliorare un sito già esistente?',
    a: 'Sì. Analizziamo il sito attuale e ti diciamo con franchezza se conviene un restyling o un progetto nuovo, spiegandoti il perché.',
    tags: ['web'],
  },
  {
    q: 'L’ottimizzazione SEO è inclusa?',
    a: 'Ogni sito include la SEO di base: struttura corretta, titoli e descrizioni, velocità, versione mobile, dati strutturati e sitemap. La SEO continuativa, che lavora nel tempo su contenuti, parole chiave e presenza locale, è un servizio separato.',
    tags: ['web', 'seo'],
  },
  {
    q: 'Potete garantire la prima posizione su Google?',
    a: 'No, e nessuno può farlo onestamente: il posizionamento dipende da Google, dalla concorrenza e da molti fattori esterni. Possiamo garantirti un lavoro serio, documentato e misurato con report chiari.',
    tags: ['seo'],
  },
  {
    q: 'Come funzionano le automazioni AI?',
    a: 'Prima analizziamo come lavori, poi individuiamo le attività ripetitive che si possono automatizzare: smistare le richieste, inviare conferme e promemoria, mettere in ordine i dati. Usiamo l’intelligenza artificiale dove porta un vantaggio concreto, con una persona che controlla i passaggi importanti.',
    tags: ['automation'],
  },
  {
    q: 'Devo avere competenze tecnologiche?',
    a: 'No. Della parte tecnica ci occupiamo noi e ti spieghiamo tutto con parole semplici. A te serve solo conoscere bene la tua attività: è da lì che partiamo.',
    tags: ['automation', 'web'],
  },
  {
    q: 'Quanto tempo richiede un progetto?',
    a: 'Dipende dalla complessità e da quando sono pronti i contenuti, come testi, foto e informazioni. La tempistica stimata è indicata nel preventivo, dopo aver capito cosa serve davvero.',
    tags: ['web', 'automation'],
  },
  {
    q: 'Lavorate anche con aziende fuori dall’Umbria?',
    a: 'Sì. Seguiamo con particolare attenzione le imprese di Perugia, Bastia Umbra e dell’Umbria, ma lavoriamo con imprese di tutta Italia: confronti, revisioni e consegne si possono fare anche a distanza.',
    tags: ['contatti'],
  },
  {
    q: 'Come funziona la consulenza iniziale?',
    a: 'È un primo confronto gratuito e senza impegno: ci racconti la tua attività e i tuoi obiettivi, noi facciamo domande e ti diamo un primo parere. Se ha senso proseguire, prepariamo una proposta scritta. Per richiederla basta compilare il modulo di contatto.',
    tags: ['contatti'],
  },
  {
    q: 'Chi possiede il sito e il dominio?',
    a: 'Il nostro orientamento è che il dominio sia intestato alla tua impresa. Proprietà di contenuti e codice, e cosa succede se interrompi l’abbonamento, vengono indicati per iscritto nel contratto prima della firma.',
    tags: ['web'],
  },
  {
    q: 'Come vengono gestiti i dati aziendali?',
    a: 'Trattiamo solo i dati necessari al progetto, con accessi limitati e strumenti scelti anche per la loro sicurezza. Se un’automazione usa servizi di intelligenza artificiale o fornitori esterni, te lo diciamo prima, ti spieghiamo quali dati vengono trattati e dove, e procediamo solo con il tuo consenso e le garanzie contrattuali necessarie.',
    tags: ['automation', 'contatti'],
  },
];

export const faqsFor = (tag: NonNullable<Faq['tags']>[number]) => faqs.filter((f) => f.tags?.includes(tag));
