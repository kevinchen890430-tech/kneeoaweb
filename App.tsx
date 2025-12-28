import React, { useState } from 'react';
import Navigation from './components/Navigation';
import HeroAnimation from './components/HeroAnimation';
import SymptomsRisks from './components/SymptomsRisks';
import ComparisonTable from './components/ComparisonTable';
import TreatmentPlan from './components/TreatmentPlan';
import Contact from './components/Contact';
import { ArrowUp } from 'lucide-react';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('mechanism');

  // Smooth scroll to section
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  // Scroll to top button logic could be added here
  
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Navigation activeSection={activeSection} scrollToSection={scrollToSection} />
      
      <main className="pt-16">
        <section id="mechanism" className="min-h-screen flex items-center justify-center bg-white overflow-hidden">
          <HeroAnimation />
        </section>

        <section id="symptoms" className="min-h-screen py-20 bg-slate-50">
          <SymptomsRisks />
        </section>

        <section id="comparison" className="min-h-screen py-20 bg-white">
          <ComparisonTable />
        </section>

        <section id="treatment" className="min-h-screen py-20 bg-slate-50">
          <TreatmentPlan />
        </section>

        <section id="contact" className="min-h-[80vh] py-20 bg-gradient-to-br from-primary-900 to-slate-900 text-white">
          <Contact />
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-6 text-center text-sm border-t border-slate-800">
        <p>© 2024 Dr. Kevin Chen Physio Official. All rights reserved.</p>
        <p className="mt-1">本網頁提供之資訊僅供衛教參考，實際治療請以醫師與物理治療師評估為主。</p>
      </footer>
    </div>
  );
};

export default App;