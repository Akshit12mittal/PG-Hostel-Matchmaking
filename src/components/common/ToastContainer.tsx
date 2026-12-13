'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { CheckCircle2, AlertCircle, Info, XCircle, X } from 'lucide-react';

export default function ToastContainer() {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 flex flex-col gap-2 sm:max-w-sm w-auto pointer-events-none">
      {toasts.map((toast) => {
        let Icon = CheckCircle2;
        let borderClass = 'border-[#526B5C]/40 bg-[#FAF7F0] text-[#292C29]';
        let iconColor = 'text-[#253D35]';

        if (toast.type === 'error') {
          Icon = XCircle;
          borderClass = 'border-[#A64B3A]/40 bg-[#FAF7F0] text-[#292C29]';
          iconColor = 'text-[#A64B3A]';
        } else if (toast.type === 'warning') {
          Icon = AlertCircle;
          borderClass = 'border-[#C98260]/50 bg-[#FAF7F0] text-[#292C29]';
          iconColor = 'text-[#C98260]';
        } else if (toast.type === 'info') {
          Icon = Info;
          borderClass = 'border-[#D4CCB9] bg-[#FAF7F0] text-[#292C29]';
          iconColor = 'text-[#526B5C]';
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-3.5 rounded-[12px] border shadow-sm transition-all duration-200 animate-in ${borderClass}`}
          >
            <Icon className={`w-4 h-4 flex-shrink-0 mt-0.5 ${iconColor}`} />
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-semibold leading-tight text-[#292C29]">
                {toast.title}
              </h4>
              <p className="text-xs mt-0.5 leading-relaxed text-[#77766E]">
                {toast.message}
              </p>
            </div>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className="text-[#77766E] hover:text-[#292C29] transition-colors -mr-1 -mt-1 p-1 rounded-[8px]"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
