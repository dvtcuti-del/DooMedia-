import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Toast: React.FC = () => {
  const { toast } = useApp();

  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce">
      <div className="bg-slate-900 border border-amber-500/50 text-slate-100 px-5 py-3.5 rounded-xl shadow-2xl flex items-center space-x-3 backdrop-blur-xl">
        <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-semibold text-amber-300 font-mono">DOO Media Vault Notification</p>
          <p className="text-xs text-slate-200 mt-0.5">{toast}</p>
        </div>
      </div>
    </div>
  );
};
