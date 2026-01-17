
import React from 'react';
import { BrainCircuit, Menu } from 'lucide-react';

interface NavbarProps {
  onMenuToggle: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onMenuToggle }) => {
  return (
    <nav className="bg-[#001f3f] text-white p-4 shadow-lg flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center space-x-3">
        <button 
          onClick={onMenuToggle}
          className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          <Menu size={24} />
        </button>
        <div className="flex items-center space-x-3">
          <BrainCircuit className="w-8 h-8 text-blue-400" />
          <div>
            <h1 className="text-xl font-bold tracking-tight">NeuroVascula</h1>
            <p className="text-[10px] uppercase tracking-widest text-blue-300">Iniciação Científica Médica</p>
          </div>
        </div>
      </div>
      <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
        <span className="text-blue-200">Tronco Encefálico e Síndromes Alternas</span>
      </div>
    </nav>
  );
};

export default Navbar;
