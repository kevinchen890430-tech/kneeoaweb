import React from 'react';
import { Menu, X, Activity } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  activeSection: string;
  scrollToSection: (id: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeSection, scrollToSection }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'mechanism', label: '成因與機制' },
    { id: 'symptoms', label: '症狀與風險' },
    { id: 'comparison', label: '健保vs自費' },
    { id: 'treatment', label: '最佳治療方案' },
    { id: 'contact', label: '預約諮詢' },
  ];

  const handleNavClick = (id: string) => {
    scrollToSection(id);
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => handleNavClick('mechanism')}>
            <Activity className="h-8 w-8 text-primary-600 mr-2" />
            <span className="font-bold text-lg md:text-xl tracking-tight text-slate-900">Dr. Kevin Chen 陳暐昇 物理治療師</span>
            <span className="hidden lg:block ml-2 text-sm text-slate-500">| 膝蓋退化性關節炎指引</span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`${
                  activeSection === item.id
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : 'text-slate-500 hover:text-primary-600'
                } px-1 py-2 text-sm font-medium transition-colors duration-200`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-500 hover:text-slate-700 focus:outline-none p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="text-slate-600 hover:text-primary-600 hover:bg-slate-50 block w-full text-left px-3 py-4 rounded-md text-base font-medium"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;