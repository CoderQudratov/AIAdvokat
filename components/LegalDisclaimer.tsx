import React, { useState } from 'react';
import { AlertTriangle } from 'lucide-react';

export const LegalDisclaimer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 text-amber-600 hover:text-amber-700 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-full text-xs font-medium transition-colors"
      >
        <AlertTriangle size={14} />
        <span className="hidden sm:inline">Ogohlantirish</span>
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-100 p-4 z-50 animate-in fade-in zoom-in-95 duration-200">
            <h4 className="font-semibold text-slate-900 text-sm mb-2 flex items-center gap-2">
              <AlertTriangle size={16} className="text-amber-500" />
              Muhim ma'lumot
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              LegalAI sun'iy intellekt texnologiyasiga asoslangan va taqdim etilgan ma'lumotlar professional yuridik maslahat hisoblanmaydi. 
              Jiddiy huquqiy oqibatlarga ega masalalarda malakali advokat bilan maslahatlashing.
            </p>
          </div>
        </>
      )}
    </div>
  );
};