"use client";  

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { addToast } from '@/store/slices/uiSlice';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageContainer } from '@/components/shared/PageContainer';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useAppDispatch } from '@/store/hooks';

const WithdrawFunds: React.FC = () => {
  const { agentId } = useParams<{ agentId: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [destination, setDestination] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const estimatedFee = 0.000005;

  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 1500));
      dispatch(addToast({ type: 'success', message: `Withdrawal of ${amount} SOL completed` }));
      navigate(`/agents/${agentId}`);
    } catch (err: any) {
      dispatch(addToast({ type: 'error', message: err.message || 'Withdrawal failed' }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <PageContainer maxWidth="sm">
        <SectionHeader title="Withdraw Funds" description="Transfer SOL from agent wallet" />

        <form onSubmit={handleWithdraw}>
          <Card padding="lg">
            <div className="space-y-5">
              <Input
                label="Destination Address"
                placeholder="Solana wallet address"
                value={destination}
                onChange={e => setDestination(e.target.value)}
                required
              />

              <Input
                label="Amount (SOL)"
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                step="0.0001"
                min="0.001"
                required
              />

              {/* Fee warning */}
              <div className="flex items-start gap-2 px-3 py-2 rounded bg-warning-muted border border-warning/20">
                <ExclamationTriangleIcon className="h-4 w-4 text-warning shrink-0 mt-0.5" />
                <div className="text-xs text-text-secondary">
                  <p>Estimated transaction fee: <span className="font-semibold">{estimatedFee} SOL</span></p>
                  <p className="mt-0.5 text-text-muted">Actual fee may vary based on network conditions.</p>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <Button type="button" variant="secondary" fullWidth onClick={() => navigate(-1)}>
                  Cancel
                </Button>
                <Button
                  type="submit"
                  fullWidth
                  loading={loading}
                  cutCorner
                  disabled={!destination || !amount}
                >
                  Withdraw
                </Button>
              </div>
            </div>
          </Card>
        </form>
      </PageContainer>
    </AppLayout>
  );
};

export default WithdrawFunds;
