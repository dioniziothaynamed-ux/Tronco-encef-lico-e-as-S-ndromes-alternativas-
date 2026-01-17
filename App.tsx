
import React, { useState } from 'react';
import { Section } from './types';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './components/Home';
import AnatomyAtlas from './components/AnatomyAtlas';
import VascularMap from './components/VascularMap';
import DiagnosticReasoning from './components/DiagnosticReasoning';
import SyndromesLibrary from './components/SyndromesLibrary';
import Simulator from './components/Simulator';
import ClinicalChecklist from './components/ClinicalChecklist';

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<Section>(Section.Home);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const handleNavigation = (section: Section) => {
    setCurrentSection(section);
    closeMobileMenu();
  };

  const renderSection = () => {
    switch (currentSection) {
      case Section.Home: return <Home onNavigate={handleNavigation} />;
      case Section.Anatomy: return <AnatomyAtlas />;
      case Section.Vascular: return <VascularMap />;
      case Section.Syndromes: return <SyndromesLibrary />;
      case Section.Reasoning: return <DiagnosticReasoning />;
      case Section.Checklist: return <ClinicalChecklist />;
      case Section.Simulator: return <Simulator />;
      default: return <Home onNavigate={handleNavigation} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Navbar onMenuToggle={toggleMobileMenu} />
      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar 
          currentSection={currentSection} 
          onNavigate={handleNavigation} 
          isMobileOpen={isMobileMenuOpen}
          onClose={closeMobileMenu}
        />
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto">
            {renderSection()}
          </div>
        </main>
      </div>
      <footer className="bg-[#001f3f] text-white p-4 text-center text-sm border-t border-slate-700">
        &copy; 2024 Projeto de Iniciação Científica - Medicina | Topografia Vascular do Tronco Encefálico
      </footer>
    </div>
  );
};

export default App;
