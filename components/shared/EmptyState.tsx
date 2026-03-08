import React from 'react';
import { RavnButton } from '@/components/ui/RavnButton';
import { CpuChipIcon } from '@heroicons/react/24/outline';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="h-16 w-16 rounded-2xl bg-surface-hover flex items-center justify-center mb-6">
        {icon || <CpuChipIcon className="h-8 w-8 text-text-muted" />}
      </div>
      <h3 className="text-h3 mb-2">{title}</h3>
      <p className="text-secondary max-w-sm mb-6">{description}</p>
      {actionLabel && onAction && (
        <RavnButton onClick={onAction} cutCorner>
          {actionLabel}
        </RavnButton>
      )}
    </div>
  );
};
