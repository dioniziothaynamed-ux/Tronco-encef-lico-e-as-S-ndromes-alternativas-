
export enum Section {
  Home = 'home',
  Anatomy = 'anatomy',
  Vascular = 'vascular',
  Syndromes = 'syndromes',
  Reasoning = 'reasoning',
  Checklist = 'checklist',
  Simulator = 'simulator'
}

export interface Syndrome {
  id: string;
  name: string;
  level: 'Mesencéfalo' | 'Ponte' | 'Bulbo';
  vessel: string;
  cranialNerve: string;
  longTracts: string;
  clinicalSigns: string[];
  description: string;
}

export interface Territory {
  id: string;
  name: string;
  artery: string;
  structures: string[];
  level: 'Mesencéfalo' | 'Ponte' | 'Bulbo';
}
