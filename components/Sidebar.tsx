
import React from 'react';
import { Section } from '../types';
import { Home, BookOpen, Activity, Search, ClipboardCheck, List, PlayCircle, X } from 'lucide-react';

interface SidebarProps {
  currentSection: Section;
  onNavigate: (section: Section) => void;
  isMobileOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentSection, onNavigate, isMobileOpen, onClose }) => {
  const menuItems = [
    { id: Section.Home, label: 'Início', icon: Home },
    { id: Section.Anatomy, label: 'Atlas Anatômico', icon: BookOpen },
    { id: Section.Vascular, label: 'Mapa Vascular', icon: Activity },
    { id: Section.Syndromes, label: 'Síndromes Alternas', icon: List },
    { id: Section.Reasoning, label: 'Raciocínio Clínico', icon: Search },
    { id: Section.Checklist, label: 'Checklist Clínico', icon: ClipboardCheck },
    { id: Section.Simulator, label: 'Simulador IA', icon: PlayCircle },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed md:relative inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-[#001f3f] to-[#003366] text-white p-4 space-y-2 transform transition-transform duration-300 ease-in-out
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:flex md:flex-col
      `}>
        <div className="flex items-center justify-between mb-8 px-2 md:block">
          <h2 className="text-xs font-semibold text-blue-300 uppercase tracking-widest mb-4">Navegação Científica</h2>
          <button 
            onClick={onClose}
            className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${
              currentSection === item.id 
                ? 'bg-blue-600 shadow-lg shadow-blue-900/50 translate-x-1' 
                : 'hover:bg-white/10 hover:translate-x-1'
            }`}
          >
            <item.icon size={20} className={currentSection === item.id ? 'text-white' : 'text-blue-300'} />
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </aside>
    </>
  );
};

export default Sidebar;
