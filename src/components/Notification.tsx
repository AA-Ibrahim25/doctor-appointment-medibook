import React, { useEffect } from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface NotificationProps {
  toast: Toast | null;
  onClose: () => void;
}

export default function Notification({ toast, onClose }: NotificationProps) {
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast, onClose]);

  if (!toast) return null;

  const bgClass =
    toast.type === 'success'
      ? 'bg-emerald-50 dark:bg-emerald-950 border-emerald-500 text-emerald-800 dark:text-emerald-200'
      : toast.type === 'error'
      ? 'bg-rose-50 dark:bg-rose-950 border-rose-500 text-rose-800 dark:text-rose-200'
      : 'bg-blue-50 dark:bg-blue-950 border-blue-500 text-blue-800 dark:text-blue-200';

  const Icon =
    toast.type === 'success'
      ? CheckCircle
      : toast.type === 'error'
      ? AlertCircle
      : Info;

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 p-4 rounded-lg border-l-4 shadow-lg max-w-sm animate-bounce-short transition-all ${bgClass}`}
      id="app-toast-notification"
    >
      <Icon className="w-5 h-5 flex-shrink-0" />
      <p className="text-xs font-medium flex-1">{toast.message}</p>
      <button
        onClick={onClose}
        className="p-1 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors"
        aria-label="Close notification"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
