/**
 * The three sellable pillars. Copy rules (docs/BRAND.md): outcomes before
 * technology, no guarantees, no prices, nothing presented as done that is not.
 */

export type ServiceId = 'web' | 'seo' | 'automation';

export interface Feature {
  title: string;
  text: string;
}

export interface Service {
  id: ServiceId;
  index: '01' | '02' | '03';
  brand: string;
  name: string;
  slug: string;
  href: string;
  pillar: string;
  /** The phrase of `pillar` lit in the accent by the statement moment. */
  pillarStrong: string;
  seo: { title: string; description: string };
  h1: string;
  lead: string;
  forWhom: string[];
  offers: Feature[];
  features: Feature[];
  notes: Feature[];
  serviceType: string;
}

export const services: Service[] = [
  {
    id: 'web',
    index: '01',
    brand: 'Orqestra Web',
    name: 'Siti web',
    slug: 'siti-web',
    href: '/servizi/siti-web',
    pillar:
      'Una presenza digitale progettata per rappresentare la tua impresa e trasformare i visitatori in potenziali clienti.',
    pillarStrong: 'potenziali clienti',
    seo: {
      title: 'Realizzazione siti web professionali per aziende e PMI',
      description:
        'Siti vetrina, restyling e landing page per piccole e medie imprese: veloci, curati, ottimizzati per smartphone e pensati per ricevere richieste. Perugia, Umbria e tutta Italia.',
    },
    h1: 'Siti web professionali per la tua impresa',
    lead: 'Progettiamo e realizziamo siti veloci, chiari e curati, pensati per far capire subito cosa fai e per ricevere richieste di contatto. Dopo la pubblicazione ce ne occupiamo noi, secondo il piano concordato.',
    forWhom: [
      'Non hai ancora un sito e i clienti ti cercano online.',
      'Il tuo sito è datato, lento o difficile da usare da smartphone.',
      'Il sito c’è, ma non arrivano richieste.',
      'Ti serve una pagina dedicata a un servizio o a una campagna.',
    ],
    offers: [
      {
        title: 'Sito vetrina professionale',
        text: 'Le pagine essenziali per presentare la tua attività, i servizi, la zona in cui lavori e il modo più semplice per contattarti.',
      },
      {
        title: 'Restyling di un sito esistente',
        text: 'Partiamo da ciò che hai: teniamo quello che funziona, riscriviamo e ridisegniamo il resto, senza perdere quanto già costruito.',
      },
      {
        title: 'Landing page commerciali',
        text: 'Una pagina con un solo obiettivo, per una campagna, un nuovo servizio o una promozione: chiara, veloce e misurabile.',
      },
    ],
    features: [
      {
        title: 'Design su misura e responsive',
        text: 'Disegnato per la tua attività e verificato su smartphone, tablet e computer.',
      },
      {
        title: 'Moduli di contatto che funzionano',
        text: 'Pochi campi, controlli sugli errori e protezione dallo spam. Ogni richiesta arriva dove la leggi davvero.',
      },
      {
        title: 'WhatsApp e telefono a portata di tocco',
        text: 'Da smartphone il cliente ti scrive o ti chiama con un tocco, quando questi canali sono attivi.',
      },
      {
        title: 'Mappa e indicazioni, quando servono',
        text: 'Se i clienti vengono da te, li aiutiamo a trovarti con Google Maps e indicazioni chiare.',
      },
      {
        title: 'Servizi e prodotti presentati bene',
        text: 'Testi chiari, struttura ordinata e immagini curate per far capire il valore di ciò che offri.',
      },
      {
        title: 'Velocità e ottimizzazione tecnica',
        text: 'Pagine leggere che si aprono in fretta anche con connessioni lente: i visitatori non aspettano.',
      },
      {
        title: 'SEO di base inclusa',
        text: 'Struttura corretta, titoli e descrizioni per ogni pagina, dati strutturati e sitemap, perché Google legga bene il sito.',
      },
      {
        title: 'Manutenzione, hosting e backup',
        text: 'Aggiornamenti, monitoraggio tecnico, protezione e copie di sicurezza secondo il piano scritto nel contratto.',
      },
    ],
    notes: [
      {
        title: 'Il modello: un abbonamento annuale',
        text: 'Invece di un grande costo iniziale e poi nessuno a cui rivolgerti, il sito e la sua cura sono compresi in un canone annuale. Cosa include, con quali limiti e come si rinnova lo trovi scritto nel preventivo, prima di decidere.',
      },
      {
        title: 'Cosa non è incluso',
        text: 'La SEO continuativa e le automazioni personalizzate sono servizi separati: le aggiungi solo se e quando ti servono.',
      },
    ],
    serviceType: 'Realizzazione siti web',
  },
  {
    id: 'seo',
    index: '02',
    brand: 'Orqestra SEO',
    name: 'SEO e visibilità',
    slug: 'seo',
    href: '/servizi/seo',
    pillar:
      'Strategie per migliorare la visibilità online e intercettare persone che cercano i tuoi servizi.',
    pillarStrong: 'cercano i tuoi servizi',
    seo: {
      title: 'SEO e visibilità locale per aziende: Perugia, Umbria e Italia',
      description:
        'SEO tecnica, on-page e locale, Google Business Profile e contenuti per farti trovare da chi cerca i tuoi servizi. Metodo trasparente, report chiari, nessuna promessa di primo posto.',
    },
    h1: 'SEO e visibilità locale per la tua impresa',
    lead: 'Aiutiamo chi cerca ciò che offri a trovare la tua impresa: su Google, su Google Maps e nelle ricerche della tua zona. Con analisi chiare, interventi concreti e report che capisci.',
    forWhom: [
      'Quando cercano il tuo servizio nella tua zona, compaiono i concorrenti.',
      'Il profilo Google della tua attività è incompleto o fermo.',
      'Hai un sito, ma da Google arrivano poche visite.',
      'Vuoi capire quali ricerche portano davvero clienti.',
    ],
    offers: [
      {
        title: 'SEO di base, inclusa nei nostri siti',
        text: 'La base tecnica: struttura corretta, titoli e descrizioni, velocità, versione mobile, dati strutturati e sitemap.',
      },
      {
        title: 'SEO continuativa, servizio separato',
        text: 'Il lavoro nel tempo: parole chiave, contenuti, presenza locale, monitoraggio e miglioramenti, mese dopo mese.',
      },
    ],
    features: [
      {
        title: 'Analisi delle parole chiave',
        text: 'Scopriamo come i tuoi clienti cercano ciò che offri, con le parole che usano davvero.',
      },
      {
        title: 'SEO tecnica',
        text: 'Velocità, indicizzazione, errori, versione mobile: sistemiamo ciò che impedisce a Google di leggere bene il sito.',
      },
      {
        title: 'SEO on-page',
        text: 'Titoli, testi, struttura e collegamenti interni di ogni pagina, scritti per le persone e chiari per i motori di ricerca.',
      },
      {
        title: 'Local SEO e Google Business Profile',
        text: 'Scheda dell’attività completa e curata, categorie corrette, foto e informazioni aggiornate per le ricerche nella tua zona.',
      },
      {
        title: 'Strategia dei contenuti',
        text: 'Pagine e articoli che rispondono alle domande dei clienti, pianificati con criterio e non a quantità.',
      },
      {
        title: 'Analisi della concorrenza',
        text: 'Guardiamo chi compare al posto tuo e perché, per capire dove puoi distinguerti.',
      },
      {
        title: 'Pagine dei servizi ottimizzate',
        text: 'Ogni servizio importante con una pagina dedicata, chiara e pensata per trasformare la visita in contatto.',
      },
      {
        title: 'Monitoraggio e report',
        text: 'Andamento di visite e ricerche spiegato in modo comprensibile, con le opportunità da cogliere dopo.',
      },
    ],
    notes: [
      {
        title: 'Nessuno può garantirti il primo posto su Google',
        text: 'Il posizionamento dipende da Google, dalla concorrenza e da molti fattori esterni. Diffida di chi lo promette. Noi ti garantiamo metodo, lavoro documentato e misure chiare.',
      },
      {
        title: 'Tempi realistici',
        text: 'La SEO di solito porta risultati in mesi, non in giorni, e molto dipende dal settore e dal punto di partenza. Te lo diciamo prima, non dopo.',
      },
    ],
    serviceType: 'Consulenza SEO',
  },
  {
    id: 'automation',
    index: '03',
    brand: 'Orqestra Automation',
    name: 'Automazioni e AI',
    slug: 'automazioni-ai',
    href: '/servizi/automazioni-ai',
    pillar:
      'Soluzioni intelligenti per semplificare i processi, ridurre le attività ripetitive e valorizzare il tempo.',
    pillarStrong: 'valorizzare il tempo',
    seo: {
      title: 'Automazioni e intelligenza artificiale per PMI',
      description:
        'Automazione dei processi aziendali e intelligenza artificiale per piccole e medie imprese: richieste, appuntamenti, comunicazioni e attività ripetitive. Progettate dopo un’analisi, con supervisione umana.',
    },
    h1: 'Automazioni e intelligenza artificiale per le PMI',
    lead: 'Partiamo da come lavori oggi. Individuiamo le attività ripetitive che ti tolgono tempo e progettiamo automazioni su misura, con l’intelligenza artificiale dove serve davvero e una persona a controllare i passaggi importanti.',
    forWhom: [
      'Copi gli stessi dati da un programma all’altro.',
      'Rispondi ogni giorno alle stesse domande.',
      'Le richieste dei clienti arrivano da canali diversi e qualcuna si perde.',
      'Vorresti usare l’intelligenza artificiale, ma non sai da dove iniziare.',
    ],
    offers: [
      {
        title: 'Richieste e contatti',
        text: 'Ogni richiesta dal sito, dall’email o da WhatsApp raccolta in un unico posto, ordinata per tipo e urgenza.',
      },
      {
        title: 'Comunicazioni e appuntamenti',
        text: 'Conferme, promemoria e risposte alle domande frequenti che partono da sole, con il tuo tono di voce.',
      },
      {
        title: 'Processi interni',
        text: 'Attività amministrative, raccolta di informazioni e passaggi tra i software che usi già, collegati tra loro.',
      },
    ],
    features: [
      {
        title: 'Gestione e qualificazione dei contatti',
        text: 'Le richieste arrivano complete e ordinate, con le informazioni che servono per rispondere bene.',
      },
      {
        title: 'Comunicazioni automatiche',
        text: 'Messaggi di conferma, aggiornamenti e promemoria inviati al momento giusto.',
      },
      {
        title: 'Gestione degli appuntamenti',
        text: 'Prenotazioni negli orari che scegli tu, con promemoria che riducono le assenze.',
      },
      {
        title: 'Assistenti AI aziendali',
        text: 'Un assistente che risponde partendo dai tuoi documenti e dalle tue regole, e passa a te i casi delicati.',
      },
      {
        title: 'Chatbot e assistenza clienti',
        text: 'Risposte immediate alle domande frequenti, a qualsiasi ora, con il passaggio a una persona quando serve.',
      },
      {
        title: 'Attività amministrative',
        text: 'Meno copia e incolla: dati raccolti, controllati e messi in ordine automaticamente.',
      },
      {
        title: 'Integrazione tra software e CRM',
        text: 'Gli strumenti che usi già parlano tra loro, invece di costringerti a fare da tramite.',
      },
      {
        title: 'Flussi di lavoro su misura',
        text: 'Quando nessuno strumento pronto basta, progettiamo il flusso adatto al tuo modo di lavorare.',
      },
    ],
    notes: [
      {
        title: 'Prima l’analisi, poi l’automazione',
        text: 'Ogni automazione nasce da un’analisi dei tuoi processi. Se un’attività funziona bene così com’è, te lo diciamo.',
      },
      {
        title: 'Supervisione umana nei passaggi critici',
        text: 'Prezzi, impegni con i clienti, decisioni delicate: lì decide sempre una persona. L’automazione prepara, tu confermi.',
      },
      {
        title: 'I tuoi dati, sotto controllo',
        text: 'Prima di usare un servizio di intelligenza artificiale o un fornitore esterno ti spieghiamo quali dati tratta e dove, e procediamo solo con il tuo consenso.',
      },
    ],
    serviceType: 'Automazione dei processi aziendali',
  },
];

export const serviceById = (id: ServiceId): Service => {
  const s = services.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown service ${id}`);
  return s;
};

/** Future division: vision only, never sold as operational. */
export const labs = {
  name: 'Orqestra Labs',
  status: 'In progettazione',
  text: 'La divisione con cui, nei prossimi anni, vogliamo sviluppare software proprietari, agenti AI e sistemi multiagente per bisogni specifici di settore. Oggi è una direzione di lavoro, non un servizio in vendita.',
};
