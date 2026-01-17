
import React, { useState } from 'react';
import { getDiagnosticReasoning } from '../geminiService';
import { Brain, Send, Loader2, BookOpen } from 'lucide-react';

const Simulator: React.FC = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const reasoning = await getDiagnosticReasoning(query);
      setResult(reasoning || 'Não foi possível gerar uma análise.');
    } catch (err: any) {
      setError(err.message || 'Ocorreu um erro na comunicação com a IA.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-purple-100 p-3 rounded-2xl">
          <Brain className="text-purple-600" size={32} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-[#001f3f] serif-title">Assistente Neurovascular IA</h2>
          <p className="text-slate-500 text-sm">IA treinada em neuroanatomia e semiologia de tronco encefálico.</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block font-semibold text-slate-800">Descreva o Caso Clínico:</label>
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ex: Paciente com ptose ipsilateral e hemiplegia contralateral. Refere vertigem e nistagmo..."
            className="w-full h-32 p-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-purple-500 focus:outline-none text-sm"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 text-white font-bold py-4 rounded-2xl flex items-center justify-center space-x-2 transition-all"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Send size={20} />}
            <span>Analisar Topografia Vascular</span>
          </button>
        </form>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-sm">
          {error}
        </div>
      )}

      {result && (
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 animate-slide-up">
          <div className="flex items-center space-x-2 mb-6 pb-2 border-b">
            <BookOpen className="text-purple-600" size={20} />
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest">Relatório Diagnóstico IA</h3>
          </div>
          <div className="prose prose-blue max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap text-sm">
            {result}
          </div>
        </div>
      )}
    </div>
  );
};

export default Simulator;
