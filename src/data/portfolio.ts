/**
 * Portfolio. Never add screenshots, results or links that do not exist.
 * When a project ships, fill `preview`, `demoUrl`, `stack` and only
 * `measured` results that were really measured (with date and method).
 */
import type { ServiceId } from './services';

export type ProjectStatus = 'in-sviluppo' | 'pubblicato';

export interface Project {
  slug: string;
  title: string;
  kind: 'Progetto dimostrativo' | 'Progetto cliente';
  status: ProjectStatus;
  sector: string;
  area: string;
  fictional: boolean;
  summary: string;
  goals: string[];
  features: string[];
  services: ServiceId[];
  /** Path under /public or an imported image. Leave null until a real capture exists. */
  preview: string | null;
  demoUrl: string | null;
  stack: string[];
  /** Only real, measured technical results, e.g. "Lighthouse mobile 98 (lab, 2027-01-10)". */
  measured: string[];
}

export const projects: Project[] = [
  {
    slug: 'assistenza-elettrodomestici-perugia',
    title: 'Centro assistenza elettrodomestici',
    kind: 'Progetto dimostrativo',
    status: 'in-sviluppo',
    sector: 'Assistenza e riparazione elettrodomestici',
    area: 'Area di Perugia',
    fictional: true,
    summary:
      'Il sito di un’impresa fittizia di assistenza e riparazione elettrodomestici, per mostrare come un’attività locale può farsi trovare e ricevere richieste di intervento.',
    goals: [
      'Far capire in pochi secondi zone servite e tipi di intervento.',
      'Ricevere richieste di intervento complete, anche da smartphone.',
      'Costruire una base solida per la visibilità nelle ricerche locali.',
    ],
    features: [
      'Richiesta di intervento guidata',
      'Zone servite e servizi chiari',
      'Contatto rapido da smartphone',
      'SEO locale di base',
    ],
    services: ['web', 'seo'],
    preview: null,
    demoUrl: null,
    stack: [],
    measured: [],
  },
];

export const statusLabel: Record<ProjectStatus, string> = {
  'in-sviluppo': 'In sviluppo',
  pubblicato: 'Online',
};
