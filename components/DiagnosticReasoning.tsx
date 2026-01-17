
import React from 'react';
import { Search, ChevronRight, MapPin, Brain, Activity, Zap, ShieldAlert, Image as ImageIcon } from 'lucide-react';

const DiagnosticReasoning: React.FC = () => {
  const steps = [
    {
      title: "1. Identificação dos Sinais Clínicos",
      content: "O primeiro passo é diferenciar sinais de Nervos Cranianos (NC) de sinais de Vias Longas. Pergunte: Há diplopia, ptose palpebral, paralisia facial ou disfagia? (Indica lesão de tronco). Há fraqueza ou alteração sensitiva nos membros? (Indica acometimento de vias longas).",
      icon: Search
    },
    {
      title: "2. Determinação da Lateralidade",
      content: "A 'assinatura' das síndromes alternas é a dissociação: a lesão do nervo craniano é sempre IPSILATERAL ao lado do dano, enquanto o déficit motor ou sensitivo de vias longas é CONTRALATERAL (pois ainda não cruzaram ou já cruzaram e estão ascendendo).",
      icon: ShieldAlert
    },
    {
      title: "3. Localização no Tronco (Nível Segmentar)",
      content: "Aplique a 'Regra dos 4'. Nervos 3-4 (Mesencéfalo), 5-8 (Ponte), 9-12 (Bulbo). Se o III par está afetado, o nível é o mesencéfalo. Se o VI ou VII, é a ponte. Se o IX, X ou XII, é o bulbo.",
      icon: MapPin
    },
    {
      title: "4. Eixo Medial vs. Lateral",
      content: "Nervos cranianos motores (III, VI, XII) estão na linha média (Território Medial). Nervos cranianos sensitivos ou mistos e vias cerebelares estão na periferia (Território Lateral).",
      icon: Brain
    },
    {
      title: "5. Território Vascular Envolvido",
      content: "Relacione o local com a artéria: Medial (Ramos Paramedianos da Basilar/Vertebral). Lateral (PICA no bulbo, AICA na ponte inferior, SCA no mesencéfalo/ponte superior).",
      icon: Activity
    },
    {
      title: "6. Síndrome Alterna Resultante",
      content: "Reúna as peças: Paralisia do III + Hemiplegia contralateral = Síndrome de Weber. Paralisia do VI/VII + Hemiplegia contralateral = Síndrome de Millard-Gubler. Disfagia + Horner + Ataxia + Hipoestesia térmica cruzada = Síndrome de Wallenberg.",
      icon: Zap
    }
  ];

  return (
    <div className="space-y-12 pb-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h2 className="text-3xl font-bold text-[#001f3f] serif-title">Raciocínio Clínico das Síndromes Alternas</h2>
        <p className="text-slate-600">Um guia sistemático para a localização topográfica de lesões isquêmicas no tronco encefálico.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="grid gap-6">
            {steps.map((step, index) => (
              <div key={index} className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 flex flex-col md:flex-row gap-6 hover:shadow-md transition-shadow">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center text-blue-600">
                    <step.icon size={28} />
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-[#001f3f] flex items-center gap-2">
                    <span className="text-blue-500 font-serif text-xl opacity-50">{index + 1}.</span>
                    {step.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-xs">
                    {step.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-[2.5rem] border border-slate-200 shadow-sm sticky top-24">
            <div className="flex items-center space-x-2 mb-6">
              <Activity className="text-blue-600" size={20} />
              <h4 className="font-bold text-slate-800 text-sm uppercase tracking-widest">Mapa de Localização</h4>
            </div>
            
            <div className="aspect-[3/4] bg-slate-100 rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-center p-6 space-y-4 group overflow-hidden relative">
              <ImageIcon size={48} className="text-slate-300 group-hover:scale-110 transition-transform" />
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tronco Encefálico</p>
                <p className="text-[10px] text-slate-400 mt-1">Diagrama de Vascularização e Tratos</p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-blue-100/20 to-transparent pointer-events-none"></div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-2xl border border-blue-100">
              <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-2">Dica de Prática</p>
              <p className="text-xs text-slate-600 leading-relaxed italic">
                A intersecção dos sinais clínicos (Nervo Craniano X Trato Longo) aponta diretamente para o local da oclusão arterial no diagrama ao lado.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#001f3f] p-10 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h3 className="text-2xl font-bold mb-4">A Regra de Ouro</h3>
          <p className="text-blue-100 italic leading-relaxed">
            "Para localizar o nível do tronco, procure pelo nervo craniano afetado. Para localizar o eixo (medial/lateral), procure pelo trato longo afetado. A intersecção desses dois eixos define o território vascular em sofrimento."
          </p>
        </div>
        <div className="absolute right-10 bottom-10 opacity-10 pointer-events-none">
          <Brain size={180} />
        </div>
      </div>
    </div>
  );
};

export default DiagnosticReasoning;
