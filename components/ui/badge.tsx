import React from 'react';

type BadgeVariant = 'default' | 'success' | 'error' | 'warning' | 'info' | 'primary';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-surface-hover text-text-secondary border-border',
  success: 'bg-success-muted text-success border-success/20',
  error: 'bg-error-muted text-error border-error/20',
  warning: 'bg-warning-muted text-warning border-warning/20',
  info: 'bg-info-muted text-info border-info/20',
  primary: 'bg-primary-muted text-primary border-primary/20',
};

const dotColors: Record<BadgeVariant, string> = {
  default: 'bg-text-muted',
  success: 'bg-success',
  error: 'bg-error',
  warning: 'bg-warning',
  info: 'bg-info',
  primary: 'bg-primary',
};

export const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  children,
  className = '',
  dot = false,
}) => {
  return (
    <span
      className={`
        inline-flex items-center gap-1.5 px-2 py-0.5
        text-xs font-medium rounded-sm border
        ${variantClasses[variant]}
        ${className}
      `}
    >
      {dot && (
        <span className={`h-1.5 w-1.5 rounded-full ${dotColors[variant]} animate-pulse-subtle`} />
      )}
      {children}
    </span>
  );
};
