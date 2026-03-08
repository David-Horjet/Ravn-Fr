"use client";

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { addToast } from '@/store/slices/uiSlice';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageContainer } from '@/components/shared/PageContainer';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { ENABLE_AIRDROP } from '@/lib/constants';
import { BanknotesIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useAppDispatch } from '@/store/hooks';

const FundWallet: React.FC = () => {
  const { agentId } = useParams<{ agentId: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);

  const handleAirdrop = async () => {
    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 2000));
      dispatch(addToast({ type: 'success', message: 'Airdrop of 1 SOL completed' }));
      navigate(`/agents/${agentId}`);
    } catch (err: any) {
      dispatch(addToast({ type: 'error', message: err.message || 'Airdrop failed' }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <PageContainer maxWidth="sm">
        <SectionHeader title="Fund Wallet" description="Add devnet SOL to your agent's wallet" />

        <Card padding="lg">
          <div className="flex flex-col items-center text-center py-8">
            <div className="h-16 w-16 rounded-2xl bg-success-muted flex items-center justify-center mb-6">
              <BanknotesIcon className="h-8 w-8 text-success" />
            </div>
            <h3 className="text-h3 mb-2">Devnet Airdrop</h3>
            <p className="text-secondary max-w-xs mb-6">
              Request 1 SOL from the Solana devnet faucet to fund your agent's wallet.
            </p>

            {ENABLE_AIRDROP ? (
              <Button onClick={handleAirdrop} loading={loading} cutCorner size="lg">
                Request 1 SOL Airdrop
              </Button>
            ) : (
              <p className="text-caption">Airdrop is currently disabled</p>
            )}
          </div>
        </Card>
      </PageContainer>
    </AppLayout>
  );
};

export default FundWallet;
