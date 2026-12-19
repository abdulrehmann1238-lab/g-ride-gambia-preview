import React from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import { useDemo } from '../context/DemoContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useDemo();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[90] flex flex-col gap-2 max-w-sm w-[calc(100%-2rem)] sm:w-auto pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-start gap-3 rounded-[14px] border border-[#E9E9E2] bg-white px-4 py-3 shadow-sm animate-fade-slide-up"
        >
          {toast.variant === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-[#244D3B] mt-0.5 shrink-0" />
          ) : toast.variant === 'warning' ? (
            <AlertTriangle className="w-4 h-4 text-[#B97960] mt-0.5 shrink-0" />
          ) : (
            <Info className="w-4 h-4 text-[#244D3B] mt-0.5 shrink-0" />
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#292E2B]">{toast.title}</p>
            {toast.description && (
              <p className="text-xs text-[#858B86] mt-0.5 leading-relaxed">{toast.description}</p>
            )}
          </div>
          <button
            onClick={() => dismissToast(toast.id)}
            className="text-[#858B86] hover:text-[#292E2B] p-0.5 rounded"
            aria-label="Dismiss notification"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
