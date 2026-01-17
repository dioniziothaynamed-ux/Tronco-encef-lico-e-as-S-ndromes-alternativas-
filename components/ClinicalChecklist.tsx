
import React, { useState, useMemo } from 'react';
import { ClipboardCheck, Brain, MapPin, Activity, AlertCircle, Info } from 'lucide-react';

interface Symptom {
  id: string;
  label: string;
  category: 'NC' | 'Tratos' | 'Outros';
}

const SYMPTOMS: Symptom[] = [
  // Nervos Cranianos
  { id: 'nc3', label: 'Ptose / Midríase / Estrabismo Divergente (III)', category: 'NC' },
  { id: 'nc6', label: 'Estrabismo Convergente (VI)', category: 'NC' },
  { id: 'nc7', label: 'Paralisia Facial Periférica (VII)', category: 'NC' },
  { id: 'nc9_10', label: 'Disfagia / Disfonia (IX, X)', category: 'NC' },
  { id: 'nc12', label: 'Desvio de Língua (XII)', category: 'NC' },
  // Tratos Longos
  { id: 'motor', label: 'Hemiplegia / Hemiparesia Contralateral', category: 'Tratos' },
  { id: 'sensory_medial', label: 'Hipoestesia Vibratória/Proprioceptiva Contralateral', category: 'Tratos' },
  { id: 'sensory_lateral', label: 'Hipoestesia Térmica/Dolorosa Contralateral (Corpo)', category: 'Tratos' },
  { id: 'sensory_face', label: 'Hipoestesia Térmica/Dolorosa Ipsilateral (Face)', category: 'Tratos' },
  // Outros
  { id: 'ataxia', label: 'Ataxia Cerebelar Ipsilateral', category: 'Outros' },
  { id: 'horner', label: 'Síndrome de Horner Ipsilateral', category: 'Outros' },
  { id: 'vertigo', label: 'Vertigem / Nistagmo', category: 'Outros' },
];

const ClinicalChecklist: React.FC = () => {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggleSymptom = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
  };

  const diagnosis = useMemo(() => {
    if (selected.size === 0) return null;

    let region = "Indeterminado";
    let artery = "Sob investigação";
    let rationale = "Selecione mais sintomas para refinar a localização.";
    let syndrome = null;

    // Mesencéfalo Medial (Weber)
    if (selected.has('nc3') && selected.has('motor')) {
      region = "Mesencéfalo (Porção Ventral/Medial)";
      artery = "ACP (Ramos Paramedianos) ou Topo da Basilar";
      rationale = "A paralisia do III par ipsilateral indica lesão no nível do colículo superior, enquanto a hemiplegia contralateral confirma o envolvimento do pedúnculo cerebral.";
      syndrome = "Síndrome de Weber";
    }
    // Ponte Medial (Millard-Gubler)
    else if ((selected.has('nc6') || selected.has('nc7')) && selected.has('motor')) {
      region = "Ponte (Porção Ventral Inferior)";
      artery = "Artéria Basilar (Ramos Paramedianos)";
      rationale = "O acometimento dos núcleos do VI ou VII pares localiza a lesão na ponte. A hemiplegia contralateral indica lesão do trato corticoespinhal na base pontina.";
      syndrome = "Síndrome de Millard-Gubler";
    }
    // Bulbo Lateral (Wallenberg)
    else if (selected.has('nc9_10') && selected.has('sensory_lateral') && selected.has('sensory_face')) {
      region = "Bulbo (Porção Lateral)";
      artery = "PICA (Artéria Cerebelar Inferior Posterior)";
      rationale = "A dissociação sensitiva (face ipsi / corpo contra) é patognomônica da lesão do trato espinal do trigêmeo e espinotalâmico lateral. Disfagia indica o núcleo ambíguo.";
      syndrome = "Síndrome de Wallenberg";
    }
    // Bulbo Medial (Dejerine)
    else if (selected.has('nc12') && selected.has('motor') && selected.has('sensory_medial')) {
      region = "Bulbo (Porção Medial)";
      artery = "Artéria Vertebral ou Espinal Anterior (ASA)";
      rationale = "O XII par ipsilateral indica lesão bulbar medial, associada ao trato corticoespinhal (pirâmide) e lemnisco medial.";
      syndrome = "Síndrome de Dejerine (Bulbar Medial)";
    }

    return { region, artery, rationale, syndrome };
  }, [selected]);

  return (
    <div className="space-y-10">
      <div className="flex items-center space-x-4">
        <div className="bg-blue-100 p-3 rounded-2xl">
          <ClipboardCheck className="text-blue-600" size={32} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-[#001f3f] serif-title">Checklist Clínico de Exame Físico</h2>
          <p className="text-slate-500 text-sm">Selecione os achados do exame neurológico do seu paciente.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Checklist Side */}
        <div className="space-y-8">
          {(['NC', 'Tratos', 'Outros'] as const).map((cat) => (
            <div key={cat} className="space-y-3">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-2">
                {cat === 'NC' ? 'Nervos Cranianos' : cat === 'Tratos' ? 'Vias Longas' : 'Cerebelar / Simpático'}
              </h3>
              <div className="grid gap-2">
                {SYMPTOMS.filter(s => s.category === cat).map(s => (
                  <button
                    key={s.id}
                    onClick={() => toggleSymptom(s.id)}
                    className={`flex items-center space-x-3 p-4 rounded-2xl border transition-all text-left ${
                      selected.has(s.id)
                        ? 'bg-blue-600 border-blue-500 text-white shadow-lg translate-x-1'
                        : 'bg-white border-slate-100 text-slate-700 hover:border-blue-200'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded border flex items-center justify-center ${selected.has(s.id) ? 'bg-white text-blue-600 border-white' : 'bg-slate-50 border-slate-300'}`}>
                      {selected.has(s.id) && <div className="w-2.5 h-2.5 bg-blue-600 rounded-sm" />}
                    </div>
                    <span className="text-sm font-medium">{s.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
          <button 
            onClick={() => setSelected(new Set())}
            className="text-xs font-bold text-slate-400 hover:text-red-500 uppercase tracking-widest pl-2 transition-colors"
          >
            Limpar Checklist
          </button>
        </div>

        {/* Results Side */}
        <div className="space-y-6">
          {!diagnosis ? (
            <div className="bg-white p-10 rounded-[2.5rem] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-center space-y-4 opacity-60">
              <Info className="text-slate-300" size={48} />
              <p className="text-slate-400 text-sm">Selecione sinais e sintomas no checklist para visualizar o raciocínio diagnóstico.</p>
            </div>
          ) : (
            <div className="animate-fade-in space-y-6">
              {/* Region Card */}
              <div className="bg-[#001f3f] text-white p-8 rounded-[2.5rem] shadow-xl space-y-6 relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center space-x-2 text-blue-400 mb-2">
                    <MapPin size={18} />
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Topografia Provável</span>
                  </div>
                  <h3 className="text-2xl font-bold serif-title">{diagnosis.region}</h3>
                  {diagnosis.syndrome && (
                    <div className="inline-block bg-blue-500 px-3 py-1 rounded-full text-xs font-bold mt-2">
                      {diagnosis.syndrome}
                    </div>
                  )}
                </div>
                
                <div className="relative z-10 pt-4 border-t border-blue-800 flex items-center space-x-4">
                  <div className="bg-blue-800 p-2 rounded-xl">
                    <Activity size={24} className="text-blue-300" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-blue-400 font-bold">Vaso Responsável</p>
                    <p className="text-sm font-semibold">{diagnosis.artery}</p>
                  </div>
                </div>
                <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                  <Brain size={150} />
                </div>
              </div>

              {/* Rationale Card */}
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center space-x-2 text-slate-400 mb-2">
                  <Brain size={18} />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Justificativa do Raciocínio</span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {diagnosis.rationale}
                </p>
              </div>

              {/* Clinical Note */}
              <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 flex items-start space-x-4">
                <AlertCircle className="text-amber-600 flex-shrink-0" />
                <p className="text-xs text-amber-800 leading-relaxed italic">
                  Este checklist auxilia na sistematização, mas não substitui a avaliação clínica presencial e a correlação com exames de neuroimagem avançados. Reduzir erros de localização depende da técnica rigorosa do exame dos pares cranianos.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClinicalChecklist;
