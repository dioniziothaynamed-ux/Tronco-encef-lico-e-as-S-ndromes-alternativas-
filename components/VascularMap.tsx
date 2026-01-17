
import React from 'react';
import { Activity, ShieldAlert, GitBranch, MapPin } from 'lucide-react';

const VascularMap: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <div className="bg-blue-100 p-3 rounded-2xl">
          <Activity className="text-blue-600" size={32} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-[#001f3f] serif-title">Topografia Vascular e Territórios de AVC</h2>
          <p className="text-slate-500 text-sm">Correlação entre oclusão arterial e déficits neurológicos.</p>
        </div>
      </div>

      {/* Intro section */}
      <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-slate-800">Organização da Circulação Posterior</h3>
            <p className="text-slate-600 leading-relaxed">
              O tronco encefálico é irrigado pelo sistema vertebro-basilar. A organização vascular segue um padrão geométrico funcional: ramos perfurantes para o centro e ramos circunferenciais para a periferia.
            </p>
            <div className="flex items-center space-x-3 text-red-600 font-bold text-sm bg-red-50 p-4 rounded-2xl border border-red-100">
              <ShieldAlert size={20} />
              <span>A oclusão da Artéria Basilar é uma emergência médica de alta mortalidade.</span>
            </div>
          </div>
          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex flex-col items-center justify-center min-h-[200px] text-center">
            <GitBranch size={48} className="text-blue-200 mb-4" />
            <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Arquitetura Arterial</p>
            <p className="text-sm text-slate-500 mt-2 px-8">Visualização volumétrica do sistema vertebro-basilar e ramificações SCA, AICA e PICA em modelagem.</p>
          </div>
        </div>
      </div>

      {/* Territory Detail Cards */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Medial Territory */}
        <div className="bg-gradient-to-br from-white to-blue-50 p-8 rounded-[2rem] border border-blue-100 shadow-sm space-y-6 hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-600 rounded-lg">
              <MapPin className="text-white" size={20} />
            </div>
            <h3 className="text-xl font-bold text-[#001f3f]">Território Medial (Paramediano)</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-2">Principais Vasos</h4>
              <p className="text-sm text-slate-700">Ramos perfurantes paramedianos da Artéria Basilar e Artéria Espinal Anterior.</p>
            </div>
            
            <div className="bg-white p-4 rounded-2xl border border-blue-100">
              <h4 className="text-xs uppercase font-bold text-blue-600 tracking-wider mb-2">Estruturas Afetadas</h4>
              <ul className="text-sm text-slate-600 space-y-2">
                <li>• Trato Corticoespinhal (Motor)</li>
                <li>• Lemnisco Medial (Vibração e Propriocepção)</li>
                <li>• Núcleos Motores dos Nervos Cranianos (III, VI, XII)</li>
              </ul>
            </div>

            <div className="p-4 bg-blue-900 text-white rounded-2xl shadow-lg">
              <h4 className="text-xs uppercase font-bold text-blue-300 tracking-wider mb-2">Déficit Clínico Clássico</h4>
              <p className="text-sm leading-relaxed">
                Hemiparesia contralateral ao corpo associada a paralisia ipsilateral de nervo craniano motor (Ex: Weber, Dejerine).
              </p>
            </div>
          </div>
        </div>

        {/* Lateral Territory */}
        <div className="bg-gradient-to-br from-white to-slate-50 p-8 rounded-[2rem] border border-slate-200 shadow-sm space-y-6 hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-slate-800 rounded-lg">
              <MapPin className="text-white" size={20} />
            </div>
            <h3 className="text-xl font-bold text-slate-800">Território Lateral</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-2">Principais Vasos</h4>
              <p className="text-sm text-slate-700">PICA (Bulbo), AICA (Ponte), SCA (Ponte superior/Mesencéfalo).</p>
            </div>
            
            <div className="bg-white p-4 rounded-2xl border border-slate-200">
              <h4 className="text-xs uppercase font-bold text-slate-800 tracking-wider mb-2">Estruturas Afetadas</h4>
              <ul className="text-sm text-slate-600 space-y-2">
                <li>• Trato Espinotalâmico (Dor e Temperatura)</li>
                <li>• Pedúnculos Cerebelares (Ataxia)</li>
                <li>• Vias Simpáticas Descendentes (Horner)</li>
                <li>• Núcleos Sensitivos dos Nervos Cranianos</li>
              </ul>
            </div>

            <div className="p-4 bg-slate-800 text-white rounded-2xl shadow-lg">
              <h4 className="text-xs uppercase font-bold text-slate-300 tracking-wider mb-2">Déficit Clínico Clássico</h4>
              <p className="text-sm leading-relaxed">
                Hipoestesia térmica e dolorosa cruzada (face ipsilateral e corpo contralateral), ataxia e vertigem (Ex: Wallenberg).
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Raciocínio Clínico CTA */}
      <section className="bg-blue-900 rounded-[2rem] p-12 text-center text-white relative overflow-hidden">
        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <h3 className="text-3xl font-bold serif-title">Aplique o Conhecimento</h3>
          <p className="text-blue-100 leading-relaxed">
            A diferenciação entre território medial e lateral é o primeiro passo para o diagnóstico etiológico e planejamento terapêutico do AVC isquêmico agudo.
          </p>
          <div className="pt-4 flex justify-center space-x-4">
            <button className="bg-blue-500 hover:bg-blue-400 px-8 py-4 rounded-full font-bold transition-all shadow-lg flex items-center space-x-2">
              <span>Ver fluxograma de AVC</span>
              <Activity size={18} />
            </button>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
            <Activity size={400} />
        </div>
      </section>
    </div>
  );
};

export default VascularMap;
