import React from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { removeToast } from '@/store/slices/uiSlice';
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { useEffect } from 'react';

const icons = {
  success: CheckCircleIcon,
  error: ExclamationCircleIcon,
  warning: ExclamationTriangleIcon,
  info: InformationCircleIcon,
};

const colors = {
  success: 'border-success/30 bg-success-muted text-success',
  error: 'border-error/30 bg-error-muted text-error',
  warning: 'border-warning/30 bg-warning-muted text-warning',
  info: 'border-info/30 bg-info-muted text-info',
};

export const ToastContainer: React.FC = () => {
  const toasts = useAppSelector(state => state.ui.toasts);
  const dispatch = useAppDispatch();

  return (
    <div className="fixed top-4 right-4 z-100 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map(toast => (
        <ToastItem
          key={toast.id}
          id={toast.id}
          type={toast.type}
          message={toast.message}
          duration={toast.duration}
          onDismiss={() => dispatch(removeToast(toast.id))}
        />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
  onDismiss: () => void;
}> = ({ type, message, duration = 4000, onDismiss }) => {
  const Icon = icons[type];

  useEffect(() => {
    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer);
  }, [duration, onDismiss]);

  return (
    <div
      className={`
        pointer-events-auto flex items-start gap-3 px-4 py-3
        border rounded shadow-md animate-toast-in
        ${colors[type]}
      `}
    >
      <Icon className="h-5 w-5 shrink-0 mt-0.5" />
      <p className="text-sm font-medium flex-1 text-text-primary">{message}</p>
      <button onClick={onDismiss} className="shrink-0 hover:opacity-70 transition-opacity">
        <XMarkIcon className="h-4 w-4 text-text-muted" />
      </button>
    </div>
  );
};
