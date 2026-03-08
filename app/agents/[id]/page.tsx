"use client";

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { addToast, setModalOpen } from '@/store/slices/uiSlice';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageContainer } from '@/components/shared/PageContainer';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { LogsTable } from '@/components/logs/LogsTable';
import type { Agent, LogEntry } from '@/types';
import {
    PauseIcon,
    PlayIcon,
    TrashIcon,
    ArrowTopRightOnSquareIcon,
    DocumentTextIcon,
} from '@heroicons/react/24/outline';
import { useAppDispatch } from '@/store/hooks';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { Tabs } from '@/components/ui/tabs';
import { WalletBalanceCard } from '@/components/wallet/WalletBalanceCard';

const MOCK_AGENT: Agent = {
    id: '1',
    name: 'Alpha Momentum',
    status: 'active',
    walletPublicKey: 'GqR1kVzf3Rk8bQn9Xp4KpR2wF7hN5mT3vL8jY6cD9sA',
    walletBalance: 2.4531,
    strategy: {
        template: 'aggressive',
        signalWeights: { momentum: 0.4, volume: 0.2, sentiment: 0.3, volatility: 0.1 },
        signalThreshold: 0.4,
        tradingPairs: ['SOL/USDC'],
    },
    risk: { leverage: 5, stopLoss: 10, takeProfit: 25, maxPositionSize: 50, maxDailyLoss: 15 },
    createdAt: '2026-03-01T10:00:00Z',
    updatedAt: '2026-03-08T12:00:00Z',
};

const MOCK_LOGS: LogEntry[] = [
    { id: '1', agentId: '1', actionType: 'swap', status: 'success', timestamp: '2026-03-08T12:30:00Z', txSignature: '5KtP...r9Gx', tokenIn: 'SOL', tokenOut: 'USDC', amountIn: 0.5, amountOut: 75.23 },
    { id: '2', agentId: '1', actionType: 'hold', status: 'success', timestamp: '2026-03-08T12:00:00Z', reason: 'Signal below threshold (0.32)' },
    { id: '3', agentId: '1', actionType: 'trade', status: 'success', timestamp: '2026-03-08T11:30:00Z', txSignature: '8mNq...w3Lp', tokenIn: 'USDC', tokenOut: 'SOL', amountIn: 100, amountOut: 0.67 },
    { id: '4', agentId: '1', actionType: 'rejected', status: 'rejected', timestamp: '2026-03-08T11:00:00Z', reason: 'Max daily loss limit reached' },
    { id: '5', agentId: '1', actionType: 'swap', status: 'failed', timestamp: '2026-03-08T10:30:00Z', reason: 'Insufficient liquidity', txSignature: '2jKr...v5Tn' },
];

const AgentDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();
    const dispatch = useAppDispatch();
    const [activeTab, setActiveTab] = useState('overview');
    const [confirmModal, setConfirmModal] = useState<'pause' | 'delete' | null>(null);

    const agent = MOCK_AGENT;
    const logs = MOCK_LOGS;

    const handleAction = (action: 'pause' | 'resume' | 'delete') => {
        if (action === 'delete') {
            dispatch(addToast({ type: 'success', message: `Agent "${agent.name}" deleted` }));
            router.push('/dashboard');
        } else {
            dispatch(addToast({ type: 'success', message: `Agent ${action === 'pause' ? 'paused' : 'resumed'}` }));
        }
        setConfirmModal(null);
    };

    return (
        <PageContainer>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                    <div className="flex items-center gap-3 mb-1">
                        <h1 className="text-h1">{agent.name}</h1>
                        <StatusBadge status={agent.status} />
                    </div>
                    <p className="text-secondary capitalize">{agent.strategy.template} strategy · {agent.risk.leverage}x leverage</p>
                </div>
                <div className="flex items-center gap-2">
                    {agent.status === 'active' ? (
                        <Button variant="secondary" size="sm" onClick={() => setConfirmModal('pause')}>
                            <PauseIcon className="h-4 w-4" /> Pause
                        </Button>
                    ) : (
                        <Button variant="outline" size="sm" onClick={() => handleAction('resume')}>
                            <PlayIcon className="h-4 w-4" /> Resume
                        </Button>
                    )}
                    <Link href={`/agents/${id}/logs`}>
                        <Button variant="secondary" size="sm">
                            <DocumentTextIcon className="h-4 w-4" /> All Logs
                        </Button>
                    </Link>
                    <Button variant="danger" size="sm" onClick={() => setConfirmModal('delete')}>
                        <TrashIcon className="h-4 w-4" /> Delete
                    </Button>
                </div>
            </div>

            <Tabs
                tabs={[
                    { id: 'overview', label: 'Overview' },
                    { id: 'activity', label: 'Activity', count: logs.length },
                ]}
                activeTab={activeTab}
                onChange={setActiveTab}
                className="mb-6"
            />

            {activeTab === 'overview' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
                    {/* Wallet */}
                    <div className="lg:col-span-1 space-y-4">
                        {agent.walletPublicKey ? (
                            <>
                                <WalletBalanceCard
                                    publicKey={agent.walletPublicKey}
                                    balance={agent.walletBalance || 0}
                                    lastUpdated={agent.updatedAt}
                                />
                                <div className="flex gap-2">
                                    <Link href={`/wallet/fund/${id}`} className="flex-1">
                                        <Button variant="outline" size="sm" fullWidth>Fund</Button>
                                    </Link>
                                    <Link href={`/wallet/withdraw/${id}`} className="flex-1">
                                        <Button variant="secondary" size="sm" fullWidth>Withdraw</Button>
                                    </Link>
                                </div>
                            </>
                        ) : (
                            <Card padding="lg">
                                <p className="text-secondary mb-3">No wallet assigned</p>
                                <Link href={`/wallet/create/${id}`}>
                                    <Button cutCorner size="sm" fullWidth>Create Wallet</Button>
                                </Link>
                            </Card>
                        )}
                    </div>

                    {/* Strategy + Risk */}
                    <div className="lg:col-span-2 space-y-4">
                        <Card padding="lg">
                            <h3 className="text-h3 mb-4">Strategy Configuration</h3>
                            <div className="grid grid-cols-2 gap-4">
                                {Object.entries(agent.strategy.signalWeights).map(([key, val]) => (
                                    <div key={key} className="flex items-center justify-between py-2 border-b border-border">
                                        <span className="text-caption capitalize">{key}</span>
                                        <span className="text-sm font-semibold text-text-primary">{(val * 100).toFixed(0)}%</span>
                                    </div>
                                ))}
                                <div className="flex items-center justify-between py-2 border-b border-border col-span-2">
                                    <span className="text-caption">Signal Threshold</span>
                                    <span className="text-sm font-semibold text-primary">{(agent.strategy.signalThreshold * 100).toFixed(0)}%</span>
                                </div>
                            </div>
                        </Card>

                        <Card padding="lg">
                            <h3 className="text-h3 mb-4">Risk Management</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                <div>
                                    <p className="text-caption mb-1">Leverage</p>
                                    <p className="text-lg font-bold text-text-primary">{agent.risk.leverage}x</p>
                                </div>
                                <div>
                                    <p className="text-caption mb-1">Stop Loss</p>
                                    <p className="text-lg font-bold text-error">{agent.risk.stopLoss}%</p>
                                </div>
                                <div>
                                    <p className="text-caption mb-1">Take Profit</p>
                                    <p className="text-lg font-bold text-success">{agent.risk.takeProfit}%</p>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            )}

            {activeTab === 'activity' && (
                <div className="animate-fade-in">
                    <LogsTable logs={logs} />
                </div>
            )}

            {/* Confirm Modals */}
            <Modal
                open={confirmModal === 'pause'}
                onClose={() => setConfirmModal(null)}
                title="Pause Agent"
                size="sm"
            >
                <p className="text-secondary mb-4">Are you sure you want to pause "{agent.name}"? It will stop trading until resumed.</p>
                <div className="flex justify-end gap-2">
                    <Button variant="secondary" onClick={() => setConfirmModal(null)}>Cancel</Button>
                    <Button variant="primary" onClick={() => handleAction('pause')}>Pause</Button>
                </div>
            </Modal>

            <Modal
                open={confirmModal === 'delete'}
                onClose={() => setConfirmModal(null)}
                title="Delete Agent"
                size="sm"
            >
                <p className="text-secondary mb-4">This action cannot be undone. Delete "{agent.name}" permanently?</p>
                <div className="flex justify-end gap-2">
                    <Button variant="secondary" onClick={() => setConfirmModal(null)}>Cancel</Button>
                    <Button variant="danger" onClick={() => handleAction('delete')}>Delete</Button>
                </div>
            </Modal>
        </PageContainer>
    );
};

export default AgentDetail;
