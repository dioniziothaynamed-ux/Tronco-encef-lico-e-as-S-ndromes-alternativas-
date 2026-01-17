
import React, { useState } from 'react';
import { Layers, Activity, Zap, Image as ImageIcon } from 'lucide-react';

const AnatomyAtlas: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState<'mesencefalo' | 'ponte' | 'bulbo'>('ponte');

  const levels = {
    mesencefalo: {
      title: 'Mesencéfalo (Midbrain)',
      structures: [
        'Pedúnculos Cerebrais: Local de passagem do trato corticoespinhal (base).',
        'Substância Negra: Crucial no controle motor e via dopaminérgica.',
        'Núcleo Rubro: Envolvido na coordenação motora extrapiramidal.',
        'Aqueduto de Sylvius: Canal liquórico rodeado pela substância cinzenta periaquedutal (PAG).',
        'Teto (Tectum): Contém os Colículos Superiores (visão) e Inferiores (audição).'
      ],
      nuclei: [
        'Núcleo do Nervo Oculomotor (III Par): Localizado no tegmento ao nível do colículo superior.',
        'Núcleo do Nervo Troclear (IV Par): Único nervo a emergir dorsalmente.'
      ],
      arteries: [
        'Artéria Cerebral Posterior (ACP): Ramos perfurantes paramedianos.',
        'Artéria Cerebelar Superior (ACS): Irriga a porção lateral e superior.'
      ],
      description: 'O mesencéfalo conecta o prosencéfalo ao tronco. Lesões na base (pedúnculo) tipicamente afetam a motricidade contralateral e a motilidade ocular ipsilateral.',
      legend: 'Corte transversal do mesencéfalo ao nível dos colículos superiores. Note a disposição ventral das fibras do trato corticoespinhal e a proximidade do III par craniano.'
    },
    ponte: {
      title: 'Ponte (Pons)',
      structures: [
        'Base da Ponte: Massa proeminente de fibras transversais e tratos descendentes.',
        'Tegmento Pontino: Contém núcleos de nervos cranianos e formação reticular.',
        'Pedúnculos Cerebelares Médios: Conectam a ponte ao cerebelo.',
        'Sulco Basilar: Onde repousa a Artéria Basilar.',
        'IV Ventrículo: O assoalho é formado pela porção dorsal da ponte.'
      ],
      nuclei: [
        'Núcleo do Trigêmeo (V Par): Núcleos motor e sensitivo principal.',
        'Núcleo do Abducente (VI Par): Localizado no colículo facial.',
        'Núcleo do Facial (VII Par): Suas fibras contornam o núcleo do VI.',
        'Núcleos Vestíbulo-Cocleares (VIII Par): Transição pontobulbar.'
      ],
      arteries: [
        'Artéria Basilar: Ramos paramedianos (irrigam a base).',
        'Artéria Basilar: Ramos circunferenciais curtos e longos.',
        'AICA (Artéria Cerebelar Inferior Anterior): Irriga a porção lateral inferior.'
      ],
      description: 'A ponte é o centro de integração para movimentos oculares horizontais e controle motor facial. A irrigação pela Artéria Basilar é altamente organizada em faixas mediais e laterais.',
      legend: 'Corte da ponte média. A base pontina (ventral) contém os tratos corticoespinhais e corticobulbares, irrigados predominantemente por ramos paramedianos basilar.'
    },
    bulbo: {
      title: 'Bulbo (Medulla Oblongata)',
      structures: [
        'Pirâmides Bulbares: Onde ocorre a decussação motora (85% das fibras).',
        'Olivas Inferiores: Núcleos olivar inferior vinculados à função cerebelar.',
        'Pedúnculos Cerebelares Inferiores (Corpo Restiforme).',
        'Área Postrema: Centro do vômito, localizada no assoalho do IV ventrículo.'
      ],
      nuclei: [
        'Núcleo do Hipoglosso (XII Par): Localizado medialmente.',
        'Núcleo Ambíguo (IX, X, XI Pares): Controle motor de faringe e laringe.',
        'Núcleo do Trato Solitário: Aferência gustativa e visceral.',
        'Núcleo do Trato Espinal do V: Sensibilidade térmica/dolorosa da face.'
      ],
      arteries: [
        'Artérias Vertebrais: Ramos perfurantes mediais.',
        'Artéria Espinal Anterior (ASA): Irriga o território medial.',
        'PICA (Artéria Cerebelar Inferior Posterior): Território lateral crucial.'
      ],
      description: 'O bulbo contém os centros vitais cardiorrespiratórios. Sua anatomia é compacta, e pequenas oclusões vasculares podem resultar em síndromes complexas como a de Wallenberg.',
      legend: 'Transição bulbar lateral. A PICA irriga a porção dorsolateral, onde se encontram o núcleo ambíguo e o trato espinotalâmico lateral.'
    }
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-[#001f3f] serif-title">Atlas de Topografia Neuroanatômica</h2>
          <p className="text-slate-500 mt-2">Selecione um nível segmentar para detalhamento estrutural.</p>
        </div>
        <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
          {(Object.keys(levels) as Array<keyof typeof levels>).map((key) => (
            <button
              key={key}
              onClick={() => setSelectedLevel(key)}
              className={`px-6 py-2.5 rounded-xl font-bold transition-all text-sm ${
                selectedLevel === key 
                  ? 'bg-white text-[#001f3f] shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left column: Image Placeholder & Legend */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="aspect-[4/5] bg-slate-100 rounded-2xl flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 group overflow-hidden relative">
              <ImageIcon size={48} className="mb-2 group-hover:scale-110 transition-transform opacity-40" />
              <p className="text-xs font-bold uppercase tracking-widest opacity-40">Espaço para Imagem Anatômica</p>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-200/50 to-transparent pointer-events-none"></div>
            </div>
            
            <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-100">
              <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-2 flex items-center gap-1">
                <Layers size={12} />
                Legenda da Imagem
              </p>
              <p className="text-xs text-slate-600 leading-relaxed italic">
                {levels[selectedLevel].legend}
              </p>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h4 className="text-[#001f3f] font-bold mb-3 flex items-center space-x-2">
              <Activity size={18} className="text-blue-600" />
              <span>Visão Clínica</span>
            </h4>
            <p className="text-slate-600 text-sm leading-relaxed">
              {levels[selectedLevel].description}
            </p>
          </div>
        </div>

        {/* Right column: Data Grids */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Main Structures */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <h4 className="font-bold text-slate-800 mb-4 flex items-center space-x-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                <span>Estruturas Anatômicas</span>
              </h4>
              <ul className="space-y-3">
                {levels[selectedLevel].structures.map((s, idx) => (
                  <li key={idx} className="text-sm text-slate-600 leading-snug border-l-2 border-slate-50 pl-3">
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            {/* Cranial Nerve Nuclei */}
            <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100 shadow-sm">
              <h4 className="font-bold text-[#001f3f] mb-4 flex items-center space-x-2">
                <Zap size={18} className="text-blue-600" />
                <span>Núcleos de Nervos Cranianos</span>
              </h4>
              <ul className="space-y-4">
                {levels[selectedLevel].nuclei.map((n, idx) => (
                  <li key={idx} className="text-sm font-medium text-blue-900 bg-white/60 p-3 rounded-xl border border-blue-100/50">
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Arterial Supply */}
          <div className="bg-[#001f3f] p-8 rounded-3xl text-white shadow-xl">
            <div className="flex items-center space-x-3 mb-6">
              <Activity className="text-blue-400" />
              <h4 className="font-bold text-lg">Irrigação Arterial Dominante</h4>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {levels[selectedLevel].arteries.map((art, idx) => (
                <div key={idx} className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-300 font-bold shrink-0">
                    {idx + 1}
                  </div>
                  <p className="text-blue-100 text-sm font-medium leading-relaxed pt-1">
                    {art}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnatomyAtlas;
