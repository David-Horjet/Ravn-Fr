import React from 'react';
import { RavnBadge } from '@/components/ui/RavnBadge';
import type { AgentStatus, LogStatus } from '@/types';

const statusConfig: Record<AgentStatus | LogStatus, { variant: 'success' | 'error' | 'warning' | 'info' | 'default'; label: string }> = {
  active: { variant: 'success', label: 'Active' },
  paused: { variant: 'warning', label: 'Paused' },
  stopped: { variant: 'default', label: 'Stopped' },
  error: { variant: 'error', label: 'Error' },
  creating: { variant: 'info', label: 'Creating' },
  success: { variant: 'success', label: 'Success' },
  failed: { variant: 'error', label: 'Failed' },
  pending: { variant: 'warning', label: 'Pending' },
  rejected: { variant: 'error', label: 'Rejected' },
};

interface StatusBadgeProps {
  status: AgentStatus | LogStatus;
  dot?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, dot = true }) => {
  const config = statusConfig[status] || { variant: 'default' as const, label: status };
  return (
    <RavnBadge variant={config.variant} dot={dot}>
      {config.label}
    </RavnBadge>
  );
};
