import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '@/store';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageContainer } from '@/components/shared/PageContainer';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { EmptyState } from '@/components/shared/EmptyState';
import { AgentCard } from '@/components/agents/AgentCard';
import { AgentCardSkeleton } from '@/components/ui/RavnSkeleton';
import { RavnButton } from '@/components/ui/RavnButton';
import { PlusIcon, CpuChipIcon } from '@heroicons/react/24/outline';

const MOCK_AGENTS = [
  {
    id: '1',
    name: 'Alpha Momentum',
    status: 'active' as const,
    walletPublicKey: 'GqR1...x4Kp',
    walletBalance: 2.4531,
    strategy: {
      template: 'aggressive' as const,
      signalWeights: { momentum: 0.4, volume: 0.2, sentiment: 0.3, volatility: 0.1 },
      signalThreshold: 0.4,
      tradingPairs: ['SOL/USDC'],
    },
    risk: { leverage: 5, stopLoss: 10, takeProfit: 25, maxPositionSize: 50, maxDailyLoss: 15 },
    createdAt: '2026-03-01T10:00:00Z',
    updatedAt: '2026-03-08T12:00:00Z',
  },
  {
    id: '2',
    name: 'Steady Yield',
    status: 'paused' as const,
    walletPublicKey: 'Hm7z...v9Lq',
    walletBalance: 5.1200,
    strategy: {
      template: 'conservative' as const,
      signalWeights: { momentum: 0.2, volume: 0.3, sentiment: 0.2, volatility: 0.3 },
      signalThreshold: 0.8,
      tradingPairs: ['SOL/USDC'],
    },
    risk: { leverage: 1, stopLoss: 2, takeProfit: 5, maxPositionSize: 10, maxDailyLoss: 3 },
    createdAt: '2026-02-20T08:00:00Z',
    updatedAt: '2026-03-07T18:00:00Z',
  },
  {
    id: '3',
    name: 'Balanced Trader',
    status: 'active' as const,
    walletBalance: 1.8790,
    strategy: {
      template: 'balanced' as const,
      signalWeights: { momentum: 0.3, volume: 0.25, sentiment: 0.25, volatility: 0.2 },
      signalThreshold: 0.6,
      tradingPairs: ['SOL/USDC'],
    },
    risk: { leverage: 2, stopLoss: 5, takeProfit: 10, maxPositionSize: 25, maxDailyLoss: 7 },
    createdAt: '2026-03-05T14:00:00Z',
    updatedAt: '2026-03-08T10:00:00Z',
  },
];

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { agents: storeAgents, loading } = useAppSelector(state => state.agents);
  const agents = storeAgents.length > 0 ? storeAgents : MOCK_AGENTS;
  const showEmpty = !loading && agents.length === 0;

  const activeCount = agents.filter(a => a.status === 'active').length;
  const totalBalance = agents.reduce((sum, a) => sum + (a.walletBalance || 0), 0);

  return (
    <AppLayout>
      <PageContainer>
        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-surface border border-border rounded-lg p-4">
            <p className="text-caption mb-1">Total Agents</p>
            <p className="text-2xl font-bold text-text-primary">{agents.length}</p>
          </div>
          <div className="bg-surface border border-border rounded-lg p-4">
            <p className="text-caption mb-1">Active</p>
            <p className="text-2xl font-bold text-primary">{activeCount}</p>
          </div>
          <div className="bg-surface border border-border rounded-lg p-4">
            <p className="text-caption mb-1">Total Balance</p>
            <p className="text-2xl font-bold text-text-primary">{totalBalance.toFixed(4)} <span className="text-sm font-normal text-text-muted">SOL</span></p>
          </div>
        </div>

        <SectionHeader
          title="Agents"
          description="Your AI trading agents"
          action={
            <RavnButton onClick={() => navigate('/agents/create')} cutCorner>
              <PlusIcon className="h-4 w-4" />
              Create Agent
            </RavnButton>
          }
        />

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 3 }).map((_, i) => <AgentCardSkeleton key={i} />)}
          </div>
        ) : showEmpty ? (
          <EmptyState
            icon={<CpuChipIcon className="h-8 w-8 text-text-muted" />}
            title="No agents yet"
            description="Create your first AI trading agent to get started."
            actionLabel="Create Agent"
            onAction={() => navigate('/agents/create')}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {agents.map(agent => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        )}
      </PageContainer>
    </AppLayout>
  );
};

export default Dashboard;
