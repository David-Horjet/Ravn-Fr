"use client";

import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageContainer } from '@/components/shared/PageContainer';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { LogsTable } from '@/components/logs/LogsTable';
import type { LogEntry } from '@/types';

const MOCK_LOGS: LogEntry[] = [
  { id: '1', agentId: '1', actionType: 'swap', status: 'success', timestamp: '2026-03-08T12:30:00Z', txSignature: '5KtPr9Gx', tokenIn: 'SOL', tokenOut: 'USDC', amountIn: 0.5, amountOut: 75.23 },
  { id: '2', agentId: '1', actionType: 'hold', status: 'success', timestamp: '2026-03-08T12:00:00Z', reason: 'Signal below threshold (0.32)' },
  { id: '3', agentId: '1', actionType: 'trade', status: 'success', timestamp: '2026-03-08T11:30:00Z', txSignature: '8mNqw3Lp', tokenIn: 'USDC', tokenOut: 'SOL', amountIn: 100, amountOut: 0.67 },
  { id: '4', agentId: '1', actionType: 'rejected', status: 'rejected', timestamp: '2026-03-08T11:00:00Z', reason: 'Max daily loss limit reached' },
  { id: '5', agentId: '1', actionType: 'swap', status: 'failed', timestamp: '2026-03-08T10:30:00Z', reason: 'Insufficient liquidity', txSignature: '2jKrv5Tn' },
  { id: '6', agentId: '1', actionType: 'error', status: 'failed', timestamp: '2026-03-08T10:00:00Z', reason: 'RPC timeout' },
  { id: '7', agentId: '1', actionType: 'trade', status: 'success', timestamp: '2026-03-08T09:30:00Z', txSignature: '9pLmK4Rx', tokenIn: 'SOL', tokenOut: 'USDC', amountIn: 1.2, amountOut: 180.45 },
  { id: '8', agentId: '1', actionType: 'info', status: 'success', timestamp: '2026-03-08T09:00:00Z', reason: 'Agent started' },
];

const AgentLogs: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <AppLayout>
      <PageContainer>
        <SectionHeader
          title="Activity Logs"
          description={`All trading activity for agent`}
        />
        <LogsTable logs={MOCK_LOGS} />
      </PageContainer>
    </AppLayout>
  );
};

export default AgentLogs;
