
import React from 'react';
import { Section } from '../types';
import { ArrowRight, BookMarked, Microscope, Target, GraduationCap, ShieldCheck, BrainCircuit } from 'lucide-react';

interface HomeProps {
  onNavigate: (section: Section) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="animate-fade-in space-y-16 pb-12">
      {/* Hero Section */}
      <header className="relative py-20 px-10 rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-[#001f3f] via-blue-900 to-blue-700 text-white shadow-2xl">
        <div className="relative z-10 max-w-4xl">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-blue-400/20 p-2 rounded-lg backdrop-blur-md">
              <Microscope className="w-6 h-6 text-blue-300" />
            </div>
            <span className="text-blue-300 font-bold tracking-[0.2em] uppercase text-xs">Projeto de Iniciação Científica</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold serif-title leading-tight mb-8">
            Topografia Vascular do Tronco Encefálico e Síndromes Alternas
          </h1>
          <p className="text-lg md:text-xl text-blue-100 leading-relaxed mb-10 font-light max-w-2xl">
            Uma abordagem acadêmica integrada para o domínio da neuroanatomia funcional e o refinamento do raciocínio diagnóstico em eventos isquêmicos do sistema vertebro-basilar.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => onNavigate(Section.Reasoning)}
              className="bg-white text-blue-900 hover:bg-blue-50 px-8 py-4 rounded-full font-bold flex items-center space-x-3 transition-all transform hover:scale-105 shadow-xl"
            >
              <span>Protocolo Diagnóstico</span>
              <ArrowRight size={20} />
            </button>
            <button 
              onClick={() => onNavigate(Section.Anatomy)}
              className="bg-transparent border-2 border-blue-300/50 hover:border-blue-300 text-white px-8 py-4 rounded-full font-bold flex items-center space-x-3 transition-all"
            >
              <BookMarked size={20} />
              <span>Explorar Atlas</span>
            </button>
          </div>
        </div>
        
        {/* Brainstem Illustration Placeholder */}
        <div className="absolute top-1/2 -right-10 transform -translate-y-1/2 opacity-20 pointer-events-none hidden lg:block">
          <div className="relative w-[500px] h-[600px] bg-blue-400/20 rounded-full blur-[100px]"></div>
          <div className="absolute top-0 right-10">
            <BrainCircuit size={450} strokeWidth={0.5} className="text-blue-200" />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-4">
              <div className="w-24 h-48 bg-blue-300/20 rounded-full border border-blue-300/30 blur-sm"></div>
              <div className="w-32 h-40 bg-blue-300/20 rounded-full border border-blue-300/30 blur-sm -mt-10"></div>
              <div className="w-28 h-56 bg-blue-300/20 rounded-full border border-blue-300/30 blur-sm -mt-10"></div>
              <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-blue-300 mt-4">Ilustração do Tronco</p>
            </div>
          </div>
        </div>
      </header>

      {/* Project Introduction */}
      <section className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-[#001f3f] serif-title">A Ciência por trás do Diagnóstico</h2>
          <p className="text-slate-600 leading-relaxed">
            As síndromes alternas representam um dos maiores desafios semiológicos na neurologia. Elas ocorrem quando uma lesão focal no tronco encefálico compromete um núcleo de nervo craniano (causando sinais ipsilaterais) e, simultaneamente, intercepta tratos motores ou sensitivos que ainda não decussaram (gerando sinais contralaterais no corpo).
          </p>
          <p className="text-slate-600 leading-relaxed">
            Este projeto de Iniciação Científica foca na <strong>Topografia Vascular</strong>, pois o conhecimento preciso de qual ramo arterial (seja paramediano, circunferencial curto ou longo) está ocluído é a chave para prever o território infartado e as manifestações clínicas resultantes.
          </p>
        </div>
        <div className="bg-gradient-to-br from-slate-50 to-blue-50 p-8 rounded-3xl border border-blue-100 space-y-4 shadow-inner">
          <div className="flex items-center space-x-3 text-[#001f3f]">
            <Target className="w-6 h-6" />
            <h3 className="font-bold text-xl">Objetivos Educacionais</h3>
          </div>
          <ul className="space-y-4">
            <li className="flex items-start space-x-3">
              <ShieldCheck className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
              <p className="text-sm text-slate-700"><strong>Sistematização:</strong> Categorizar as síndromes por nível segmentar (Mesencéfalo, Ponte e Bulbo).</p>
            </li>
            <li className="flex items-start space-x-3">
              <ShieldCheck className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
              <p className="text-sm text-slate-700"><strong>Correlação Clínica:</strong> Integrar a anatomia dos pares cranianos com a vascularização específica.</p>
            </li>
            <li className="flex items-start space-x-3">
              <ShieldCheck className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
              <p className="text-sm text-slate-700"><strong>Raciocínio Lógico:</strong> Aplicar a "Regra dos 4" para localização topográfica rápida em ambiente de emergência.</p>
            </li>
          </ul>
        </div>
      </section>

      {/* Importance Section */}
      <section className="bg-white p-10 rounded-[2rem] border border-slate-100 shadow-sm text-center max-w-5xl mx-auto">
        <h3 className="text-2xl font-bold text-[#001f3f] mb-6">Por que integrar Anatomia e Vascularização?</h3>
        <p className="text-slate-600 max-w-3xl mx-auto leading-relaxed italic">
          "O diagnóstico de um AVC de tronco não é apenas a identificação de um déficit, mas o mapeamento tridimensional de uma artéria em sofrimento. Sem a topografia vascular, a semiologia torna-se apenas uma lista de nomes; com ela, torna-se uma ferramenta de precisão clínica."
        </p>
      </section>
    </div>
  );
};

export default Home;
