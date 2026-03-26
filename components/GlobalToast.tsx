
import React, { useState, useEffect, useRef } from 'react';
import { Check, X, Activity } from 'lucide-react';

const GlobalToast: React.FC = () => {
  const [toast, setToast] = useState<{type: 'success' | 'error' | 'warning', title: string, message: string} | null>(null);
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastExitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = (type: 'success' | 'error' | 'warning', title: string, message: string) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    if (toastExitTimerRef.current) clearTimeout(toastExitTimerRef.current);

    setToast({ type, title, message });
    setToastVisible(true);

    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
      toastExitTimerRef.current = setTimeout(() => {
        setToast(null);
      }, 500); 
    }, 3000);
  };

  useEffect(() => {
    const handleCustomToast = (event: CustomEvent) => {
      const { type, title, message } = event.detail;
      showToast(type, title, message);
    };

    window.addEventListener('xer-toast', handleCustomToast as EventListener);
    return () => window.removeEventListener('xer-toast', handleCustomToast as EventListener);
  }, []);

  if (!toast) return null;

  return (
    <>
      <style>{`
        @keyframes toastEnter {
          from { opacity: 0; transform: translate(-50%, -20px) scale(0.9); }
          to { opacity: 1; transform: translate(-50%, 0) scale(1); }
        }
        @keyframes toastExit {
          from { opacity: 1; transform: translate(-50%, 0) scale(1); }
          to { opacity: 0; transform: translate(-50%, -20px) scale(0.9); }
        }
        .animate-toast-enter {
          animation: toastEnter 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-toast-exit {
          animation: toastExit 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
      <div className={`fixed top-24 left-1/2 transform -translate-x-1/2 z-[200] ${toastVisible ? 'animate-toast-enter' : 'animate-toast-exit'}`}>
         <div className={`backdrop-blur-md text-white pl-3 pr-5 py-2.5 rounded-full shadow-2xl flex items-center gap-3 border border-white/10 ${toast.type === 'error' ? 'bg-red-900/90' : toast.type === 'warning' ? 'bg-amber-600/90' : 'bg-slate-800/90'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${toast.type === 'success' ? 'bg-violet-500' : toast.type === 'warning' ? 'bg-amber-500' : 'bg-red-500'}`}>
               {toast.type === 'success' ? <Check size={16}/> : toast.type === 'warning' ? <Activity size={16}/> : <X size={16}/>}
            </div>
            <div className="flex flex-col">
               <span className="text-[9px] font-bold text-white/50 uppercase tracking-wider mb-0.5">{toast.title}</span>
               <span className="text-sm font-medium">{toast.message}</span>
            </div>
         </div>
      </div>
    </>
  );
};

export default GlobalToast;
