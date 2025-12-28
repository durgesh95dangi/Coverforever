
import React, { useState } from 'react';
import { validateFirebaseEnvironment, getDebugInfo } from '../utils/validateEnvironment';
import { ShieldCheck, ShieldAlert, Terminal, ChevronDown, ChevronUp } from 'lucide-react';

const DebugPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const env = validateFirebaseEnvironment();
  const info = getDebugInfo();

  // Only show in development or if there's an issue
  if (process.env.NODE_ENV === 'production' && env.isValid) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[9999] max-w-sm w-full">
      <div className={`bg-slate-900 text-slate-300 rounded-2xl shadow-2xl border ${env.isValid ? 'border-indigo-500/30' : 'border-rose-500/50'} overflow-hidden transition-all duration-300`}>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="w-full p-4 flex items-center justify-between hover:bg-slate-800 transition-colors"
        >
          <div className="flex items-center space-x-3">
            {env.isValid ? (
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            ) : (
              <ShieldAlert className="w-5 h-5 text-rose-400" />
            )}
            <span className="font-bold text-sm tracking-tight">
              {env.isValid ? 'Environment Ready' : 'Environment Error'}
            </span>
          </div>
          {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </button>

        {isOpen && (
          <div className="p-4 pt-0 space-y-3 font-mono text-[10px]">
            <div className="grid grid-cols-2 gap-2 border-t border-slate-800 pt-3">
              <span className="text-slate-500">Protocol:</span>
              <span className={env.isSecureProtocol ? 'text-emerald-400' : 'text-rose-400'}>
                {info.protocol}
              </span>
              
              <span className="text-slate-500">Storage:</span>
              <span className={env.isLocalStorageAvailable ? 'text-emerald-400' : 'text-rose-400'}>
                {info.localStorage}
              </span>

              <span className="text-slate-500">Hostname:</span>
              <span className="text-indigo-400">{info.host}</span>
            </div>

            {!env.isValid && (
              <div className="bg-rose-500/10 border border-rose-500/20 p-2 rounded-lg text-rose-300">
                <strong>Fix Required:</strong> {env.error}
              </div>
            )}
            
            <div className="text-[9px] text-slate-500 italic mt-2">
              [Firebase Debug] Verify Authorized Domains in Firebase Console.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DebugPanel;
