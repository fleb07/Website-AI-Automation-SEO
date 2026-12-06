/**
 * Homepage and shared content blocks. Edit copy here, not in components.
 * Every example is illustrative and labelled as such on the page.
 */
import type { ServiceId } from './services';
import { features } from '@/config/site';

export const problems = {
  title: 'La tecnologia dovrebbe semplificare il tuo lavoro. Non complicarlo.',
  intro:
    'Partiamo dalle tue esigenze, non dalla tecnologia. Guardiamo la situazione con te e ti proponiamo solo ciò che è proporzionato ai tuoi obiettivi e al tuo budget.',
  items: [
    {
      q: 'Il tuo sito non rappresenta la qualità della tua attività?',
      a: 'Un sito lento, datato o confuso fa perdere fiducia prima ancora del primo contatto.',
      service: 'web' as ServiceId,
    },
    {
      q: 'I tuoi clienti fanno fatica a trovarti online?',
      a: 'Se non compari quando cercano ciò che offri nella tua zona, chiamano qualcun altro.',
      service: 'seo' as ServiceId,
    },
    {
      q: 'Dedichi troppo tempo ad attività ripetitive?',
      a: 'Copiare dati, rispondere alle stesse domande, inviare promemoria: ore tolte al lavoro che conta.',
      service: 'automation' as ServiceId,
    },
    {
      q: 'Ricevi richieste che non riesci a gestire bene?',
      a: 'Email, telefonate e messaggi sparsi su canali diversi: qualcuna si perde, qualcuna aspetta troppo.',
      service: 'automation' as ServiceId,
    },
    {
      q: 'Vorresti usare l’intelligenza artificiale ma non sai da dove iniziare?',
      a: 'Tra mille strumenti e promesse serve qualcuno che ti dica cosa ha senso per la tua impresa. E cosa no.',
      service: 'automation' as ServiceId,
    },
  ],
};

export const system = {
  title: 'Non semplicemente un sito. Un sistema per far crescere la tua impresa.',
  intro:
    'Per noi il sito non è un oggetto isolato: può diventare il primo pezzo di un sistema digitale in cui ogni parte lavora con le altre.',
  steps: [
    { name: 'Visibilità', text: 'Ti trovano quando cercano ciò che offri.', via: 'Sito e SEO' },
    {
      name: 'Acquisizione',
      text: 'La visita diventa una richiesta di contatto.',
      via: 'Moduli, WhatsApp, chiamate',
    },
    {
      name: 'Gestione',
      text: 'Ogni richiesta arriva ordinata in un unico posto.',
      via: 'Raccolta richieste, CRM',
    },
    { name: 'Automazione', text: 'Conferme e promemoria partono da soli.', via: 'Flussi automatici, AI' },
    { name: 'Ottimizzazione', text: 'Misuri cosa funziona e migliori.', via: 'Dati e report' },
  ],
  note: 'Non devi acquistare tutto. Puoi iniziare dal sito e aggiungere il resto quando ha senso: ogni parte è progettata per collegarsi alle altre.',
};

export const method = {
  title: 'Un metodo chiaro, in cinque passaggi.',
  intro:
    'Sai sempre a che punto siamo, cosa ricevi e cosa devi decidere tu. Nessun passaggio importante avviene senza la tua approvazione.',
  steps: [
    {
      n: '1',
      name: 'Discover',
      title: 'Ascoltiamo e analizziamo',
      text: 'Capiamo come lavori, chi sono i tuoi clienti e cosa vuoi ottenere. Guardiamo ciò che hai già.',
      you: 'Decidi se proseguire',
    },
    {
      n: '2',
      name: 'Design',
      title: 'Progettiamo la soluzione',
      text: 'Ti proponiamo la soluzione più adatta, con perimetro, tempi e costi messi per iscritto.',
      you: 'Approvi la proposta',
    },
    {
      n: '3',
      name: 'Build',
      title: 'Realizziamo e testiamo',
      text: 'Sviluppiamo e verifichiamo su smartphone e computer. Vedi l’anteprima e chiedi modifiche.',
      you: 'Provi l’anteprima',
    },
    {
      n: '4',
      name: 'Launch',
      title: 'Pubblichiamo, dopo il tuo ok',
      text: 'Mettiamo online e configuriamo ciò che serve solo dopo la tua approvazione finale.',
      you: 'Dai il via libera',
    },
    {
      n: '5',
      name: 'Optimize',
      title: 'Miglioriamo nel tempo',
      text: 'Monitoriamo e miglioriamo la soluzione secondo il servizio concordato.',
      you: 'Ricevi aggiornamenti chiari',
    },
  ],
};

export const examples = {
  title: 'Soluzioni concrete, per imprese come la tua.',
  intro:
    'Alcuni esempi di come possiamo aiutare. Sono scenari illustrativi, non casi reali: servono a capire che tipo di problemi risolviamo.',
  label: 'Esempio illustrativo',
  items: [
    {
      who: 'Un’impresa di riparazioni',
      icon: 'wrench',
      situation: 'Lavora bene, ma i clienti arrivano quasi solo col passaparola: online compare poco.',
      solution:
        'Un sito con zone servite e servizi chiari, la scheda Google dell’attività curata e la richiesta di intervento da smartphone in pochi passaggi.',
      services: ['web', 'seo'] as ServiceId[],
    },
    {
      who: 'Un’attività che vuole richieste dal sito',
      icon: 'store',
      situation: 'Il sito esiste, ma è una vetrina ferma: quasi nessuno compila il modulo.',
      solution:
        'Pagine dei servizi più chiare, inviti all’azione visibili, un modulo breve e il contatto WhatsApp sempre a portata di mano.',
      services: ['web'] as ServiceId[],
    },
    {
      who: 'Un’azienda con richieste sparse',
      icon: 'inbox',
      situation: 'Le richieste commerciali arrivano da email, telefono e sito e finiscono in posti diversi.',
      solution:
        'Ogni richiesta raccolta in un unico elenco, ordinata per tipo e urgenza, con conferma automatica al cliente e avviso a chi deve rispondere.',
      services: ['automation'] as ServiceId[],
    },
    {
      who: 'Un professionista con l’agenda piena',
      icon: 'calendar-clock',
      situation: 'Passa ore al telefono per fissare, spostare e ricordare appuntamenti.',
      solution:
        'Prenotazione online negli orari scelti, promemoria automatici ai clienti e un’agenda sempre aggiornata.',
      services: ['automation'] as ServiceId[],
    },
  ],
};

export const principles = {
  title: 'Perché scegliere Orqestra.',
  // With the fictitious demo content on, the "we are new" line would contradict it.
  intro: features.demoContent
    ? 'Impegni precisi, che puoi verificare dal primo incontro, e risultati che misuriamo con te.'
    : 'Non abbiamo una storia lunga da raccontare: abbiamo impegni precisi, che puoi verificare dal primo incontro.',
  items: [
    {
      title: 'Approccio AI-first',
      text: 'Usiamo l’intelligenza artificiale ogni giorno come strumento di lavoro, per dedicare più tempo a ciò che conta nel tuo progetto.',
    },
    {
      title: 'Esigenze reali',
      text: 'Ti proponiamo ciò che serve alla tua impresa, non il pacchetto più grande.',
    },
    {
      title: 'Pensato per le PMI',
      text: 'Linguaggio semplice, soluzioni proporzionate, tempi compatibili con chi manda avanti un’attività.',
    },
    {
      title: 'Trasparenza commerciale',
      text: 'Preventivi scritti, voci chiare, condizioni spiegate prima della firma.',
    },
    {
      title: 'Semplicità operativa',
      text: 'Strumenti che usi senza competenze tecniche. La complessità resta da parte nostra.',
    },
    {
      title: 'Flessibilità',
      text: 'Parti da ciò che serve oggi e aggiungi il resto quando ha senso.',
    },
    {
      title: 'Sicurezza e responsabilità',
      text: 'Proteggiamo i tuoi dati e quelli dei tuoi clienti. Le decisioni importanti restano a una persona.',
    },
    {
      title: 'Cura della qualità',
      text: 'Ogni lavoro viene provato su smartphone e computer prima di andare online.',
    },
    {
      title: 'Miglioramento continuo',
      text: 'Misuriamo, impariamo e miglioriamo. Anche il nostro metodo.',
    },
  ],
};

export const vision = {
  title: 'Many intelligences. One direction.',
  statement:
    'Strumenti, informazioni, persone e intelligenze artificiali danno il meglio quando lavorano insieme. Orqestra li coordina verso un unico obiettivo: il tuo.',
  strong: 'un unico obiettivo',
  body: 'Il nome viene da qui: come in un’orchestra, strumenti diversi suonano la stessa musica. Vogliamo rendere questa capacità accessibile alle piccole e medie imprese, trasformando sistemi complessi in soluzioni semplici da usare. Nel tempo costruiremo ecosistemi sempre più integrati e autonomi, con la supervisione e la responsabilità che restano alle persone.',
};

/** What happens after a request: shown on the contact page and in the closing call. */
export const nextSteps = [
  { title: 'Leggiamo la tua richiesta', text: 'La legge una persona, non un sistema automatico.' },
  { title: 'Ti ricontattiamo', text: 'Per fissare un primo confronto gratuito, anche a distanza.' },
  {
    title: 'Ricevi una proposta scritta',
    text: 'Solo se ha senso proseguire: perimetro, tempi e costi chiari.',
  },
];

export const finalCta = {
  title: 'Il prossimo passo della tua impresa inizia da una conversazione.',
  text: 'Raccontaci come lavori e quali obiettivi vuoi raggiungere. Individueremo insieme le soluzioni digitali più adatte alle tue esigenze.',
};
