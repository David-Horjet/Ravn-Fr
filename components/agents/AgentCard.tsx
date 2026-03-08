import React from 'react';
import { useNavigate } from 'react-router-dom';
import { RavnCard } from '@/components/ui/RavnCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import type { Agent } from '@/types';
import { WalletIcon, ChartBarIcon } from '@heroicons/react/24/outline';

interface AgentCardProps {
  agent: Agent;
}

export const AgentCard: React.FC<AgentCardProps> = ({ agent }) => {
  const navigate = useNavigate();

  return (
    <RavnCard hover onClick={() => navigate(`/agents/${agent.id}`)} padding="lg">
      <div className="flex items-start justify-between mb-4">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-text-primary truncate">{agent.name}</h3>
          <p className="text-xs text-text-muted mt-0.5 capitalize">{agent.strategy.template} strategy</p>
        </div>
        <StatusBadge status={agent.status} />
      </div>

      <div className="flex items-center gap-4 text-xs text-text-secondary">
        <span className="flex items-center gap-1.5">
          <WalletIcon className="h-3.5 w-3.5" />
          {agent.walletBalance !== undefined ? `${agent.walletBalance.toFixed(4)} SOL` : 'No wallet'}
        </span>
        <span className="flex items-center gap-1.5">
          <ChartBarIcon className="h-3.5 w-3.5" />
          {agent.risk.leverage}x leverage
        </span>
      </div>

      <div className="mt-4 pt-3 border-t border-border flex items-center justify-between">
        <span className="text-caption">
          Created {new Date(agent.createdAt).toLocaleDateString()}
        </span>
        <span className="text-xs font-medium text-primary">View →</span>
      </div>
    </RavnCard>
  );
};
