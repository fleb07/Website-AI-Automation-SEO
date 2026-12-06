/**
 * FICTITIOUS CONTENT. Every name, quote, figure and company below is invented,
 * at the founder's request, to show how the finished site will look.
 * Shown only while features.demoContent is true; each rendered block carries
 * data-demo and `npm run check:launch` blocks the launch while any is present.
 * Replace with real, consented material and set `fictitious: false` on that
 * dataset. Never copy these into JSON-LD.
 */
import type { ServiceId } from '@/data/services';

export interface Stat {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export const stats = {
  fictitious: true,
  items: [
    { value: 62, suffix: '+', label: 'processi automatizzati per le imprese clienti' },
    { value: 34, label: 'siti e landing page pubblicati' },
    { value: 4.9, decimals: 1, suffix: '/5', label: 'valutazione media dei clienti' },
    { value: 11, suffix: ' h', label: 'risparmiate in media ogni settimana, per impresa' },
  ] as Stat[],
};

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  place: string;
  service: ServiceId;
}

export const testimonials = {
  fictitious: true,
  items: [
    {
      quote:
        'Prima rispondevamo alle richieste dopo due giorni. Ora il cliente riceve una risposta in pochi minuti e noi troviamo tutto già ordinato nel gestionale.',
      name: 'Laura Bettini',
      role: 'Titolare',
      company: 'Lumen Ottica',
      place: 'Perugia',
      service: 'automation',
    },
    {
      quote:
        'Il nuovo sito spiega finalmente cosa facciamo. Le telefonate sono diminuite, le richieste di preventivo con tutti i dati sono aumentate.',
      name: 'Marco Fioriti',
      role: 'Direttore tecnico',
      company: 'Meccanica Tevere',
      place: 'Bastia Umbra',
      service: 'web',
    },
    {
      quote:
        'In sei mesi siamo passati dalla terza pagina di Google ai primi risultati per “agriturismo vicino Assisi”. Con report chiari, senza promesse.',
      name: 'Giulia Santucci',
      role: 'Socia',
      company: 'Agriturismo Le Querciole',
      place: 'Assisi',
      service: 'seo',
    },
    {
      quote:
        'Ci hanno spiegato ogni passaggio senza paroloni. Le prenotazioni arrivano da sole e il promemoria parte in automatico il giorno prima.',
      name: 'Andrea Proietti',
      role: 'Medico veterinario',
      company: 'Clinica Veterinaria Colle Verde',
      place: 'Foligno',
      service: 'automation',
    },
    {
      quote:
        'Sito, schede prodotto e scheda Google sistemati in un unico progetto. Un solo referente e scadenze rispettate.',
      name: 'Silvia Ranieri',
      role: 'Responsabile marketing',
      company: 'Cantine Nove Colli',
      place: 'Montefalco',
      service: 'web',
    },
    {
      quote:
        'Le recensioni e le pagine per ogni zona ci hanno portato clienti da comuni dove prima non ci conosceva nessuno.',
      name: 'Paolo Cecchetti',
      role: 'Titolare',
      company: 'Ortoflor Bastia',
      place: 'Bastia Umbra',
      service: 'seo',
    },
  ] satisfies Testimonial[],
};

/** Client wordmarks (invented companies, set in type: no logos). */
export const clients = {
  fictitious: true,
  items: [
    'Lumen Ottica',
    'Meccanica Tevere',
    'Le Querciole',
    'Colle Verde',
    'Cantine Nove Colli',
    'Ortoflor',
    'Fornace Aurelia',
    'Studio Dentale Fioriti',
  ],
};

export interface CaseStudy {
  client: string;
  sector: string;
  place: string;
  service: ServiceId;
  title: string;
  summary: string;
  results: { value: string; label: string }[];
}

export const caseStudies = {
  fictitious: true,
  items: [
    {
      client: 'Meccanica Tevere',
      sector: 'Officina meccanica di precisione',
      place: 'Bastia Umbra',
      service: 'web',
      title: 'Un sito che qualifica le richieste di preventivo',
      summary:
        'Nuovo sito con schede lavorazioni e un modulo guidato che chiede materiali, quantità e disegni prima della telefonata.',
      results: [
        { value: '+68%', label: 'richieste di preventivo complete' },
        { value: '1,1 s', label: 'tempo di caricamento su telefono' },
      ],
    },
    {
      client: 'Agriturismo Le Querciole',
      sector: 'Ospitalità rurale',
      place: 'Assisi',
      service: 'seo',
      title: 'Prima pagina per le ricerche che contano',
      summary:
        'Pagine per stagione ed esperienza, scheda Google curata, raccolta di recensioni dopo il soggiorno.',
      results: [
        { value: '×3,4', label: 'visite da Google in sei mesi' },
        { value: '41%', label: 'prenotazioni dirette sul totale' },
      ],
    },
    {
      client: 'Clinica Veterinaria Colle Verde',
      sector: 'Sanità animale',
      place: 'Foligno',
      service: 'automation',
      title: 'Prenotazioni e promemoria che girano da soli',
      summary:
        'Assistente che risponde alle domande frequenti, prenota le visite e invia i promemoria; i casi urgenti passano subito al personale.',
      results: [
        { value: '−9 h', label: 'telefonate a settimana' },
        { value: '−37%', label: 'appuntamenti mancati' },
      ],
    },
  ] satisfies CaseStudy[],
};

export interface Member {
  name: string;
  role: string;
  bio: string;
}

export const team = {
  fictitious: true,
  items: [
    {
      name: 'Nome del fondatore',
      role: 'Fondatore, strategia e sviluppo',
      bio: 'Segue ogni progetto dal primo confronto alla consegna: un solo referente per sito, SEO e automazioni.',
    },
    {
      name: 'Elena Marchetti',
      role: 'Design e contenuti',
      bio: 'Trasforma quello che fai in pagine chiare: struttura, testi, immagini e identità visiva.',
    },
    {
      name: 'Davide Rossi',
      role: 'Automazioni e integrazioni',
      bio: 'Collega moduli, email, gestionali e strumenti di AI, con controlli umani dove servono.',
    },
  ] satisfies Member[],
};

/** Tools we work with (real products, names only: no logos, no partnership claimed). */
export const tools = [
  'Astro',
  'WordPress',
  'Shopify',
  'n8n',
  'Make',
  'Zapier',
  'Google Search Console',
  'Google Business Profile',
  'HubSpot',
  'Brevo',
  'WhatsApp Business',
  'Cal.com',
];
