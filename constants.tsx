
import { Syndrome, Territory } from './types';

export const SYNDROMES: Syndrome[] = [
  {
    id: 'weber',
    name: 'Síndrome de Weber',
    level: 'Mesencéfalo',
    vessel: 'Ramos paramedianos da Artéria Basilar / Artéria Cerebral Posterior',
    cranialNerve: 'III Par (Oculomotor) ipsilateral',
    longTracts: 'Trato Corticoespinhal (Hemiplegia contralateral)',
    clinicalSigns: ['Midríase ipsilateral', 'Ptose palpebral ipsilateral', 'Desvio do olhar para fora ipsilateral', 'Hemiplegia braquiofacial contralateral'],
    description: 'Lesão na base do mesencéfalo afetando as fibras do III nervo e o pedúnculo cerebral.'
  },
  {
    id: 'wallenberg',
    name: 'Síndrome de Wallenberg (Bulbar Lateral)',
    level: 'Bulbo',
    vessel: 'Artéria Cerebelar Posterior Inferior (PICA) ou Artéria Vertebral',
    cranialNerve: 'V, IX, X, XI Pares',
    longTracts: 'Espinotalâmico (Anestesia térmica e dolorosa contralateral)',
    clinicalSigns: ['Vertigem e nistagmo', 'Disfagia e disfonia', 'Síndrome de Horner ipsilateral', 'Ataxia cerebelar ipsilateral', 'Hipoestesia térmica/dolorosa face ipsilateral e corpo contralateral'],
    description: 'Clássica síndrome alterna sensitiva decorrente da oclusão da PICA.'
  },
  {
    id: 'millard-gubler',
    name: 'Síndrome de Millard-Gubler',
    level: 'Ponte',
    vessel: 'Ramos circunferenciais curtos da Artéria Basilar',
    cranialNerve: 'VI e VII Pares (Abducente e Facial) ipsilaterais',
    longTracts: 'Trato Corticoespinhal (Hemiplegia contralateral)',
    clinicalSigns: ['Paralisia facial periférica ipsilateral', 'Estrabismo convergente ipsilateral', 'Hemiplegia contralateral'],
    description: 'Lesão na porção ventral inferior da ponte.'
  },
  {
    id: 'foville',
    name: 'Síndrome de Foville',
    level: 'Ponte',
    vessel: 'Ramos perfurantes da Artéria Basilar',
    cranialNerve: 'VI Par e Formação Reticular Pontina Paramediana (FRPP)',
    longTracts: 'Trato Corticoespinhal',
    clinicalSigns: ['Paralisia do olhar conjugado horizontal para o lado da lesão', 'Hemiplegia contralateral'],
    description: 'Afeta a ponte média/inferior, impedindo o olhar para o lado da lesão.'
  }
];

export const TERRITORIES: Territory[] = [
  { id: 't1', name: 'Território Paramediano', artery: 'Arteria Basilar (Ramos Paramedianos)', structures: ['Trato Corticoespinhal', 'Núcleos dos Pares Cranianos Motores', 'Lemnisco Medial'], level: 'Ponte' },
  { id: 't2', name: 'Território Lateral', artery: 'AICA / PICA', structures: ['Trato Espinotalâmico', 'Núcleo do Trato Espinal do V', 'Pedúnculo Cerebelar'], level: 'Bulbo' }
];
