
import React, { useState } from 'react';
import { SYNDROMES } from '../constants';

const SyndromesLibrary: React.FC = () => {
  const [filter, setFilter] = useState<string>('Todos');

  const filteredSyndromes = filter === 'Todos' 
    ? SYNDROMES 
    : SYNDROMES.filter(s => s.level === filter);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-[#001f3f] serif-title">Biblioteca de Síndromes Alternas</h2>
          <p className="text-slate-500 text-sm">Catálogo acadêmico e descritivo.</p>
        </div>
        <select 
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option>Todos</option>
          <option>Mesencéfalo</option>
          <option>Ponte</option>
          <option>Bulbo</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredSyndromes.map((s) => (
          <div key={s.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:border-blue-300 transition-all flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-[#001f3f]">{s.name}</h3>
              <span className="bg-blue-100 text-blue-700 text-[10px] px-2 py-1 rounded-full uppercase font-bold tracking-tighter">{s.level}</span>
            </div>
            
            <div className="space-y-3 mb-6 flex-1">
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Território Vascular</p>
                <p className="text-sm text-slate-700">{s.vessel}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Nervo Ipsilateral</p>
                  <p className="text-sm font-semibold text-blue-800">{s.cranialNerve}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Déficit Contralateral</p>
                  <p className="text-sm font-semibold text-red-800">{s.longTracts}</p>
                </div>
              </div>
              <div>
                 <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Sinais Principais</p>
                 <div className="flex flex-wrap gap-1 mt-1">
                   {s.clinicalSigns.map((sign, idx) => (
                     <span key={idx} className="bg-slate-50 text-slate-600 text-[11px] px-2 py-0.5 rounded border border-slate-100">{sign}</span>
                   ))}
                 </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-50 mt-auto">
              <p className="text-xs text-slate-500 italic">{s.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SyndromesLibrary;
