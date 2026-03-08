import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { addToast } from '@/store/slices/uiSlice';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageContainer } from '@/components/shared/PageContainer';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { WalletIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useAppDispatch } from '@/store/hooks';

const CreateWallet: React.FC = () => {
  const { agentId } = useParams<{ agentId: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    setLoading(true);
    try {
      // await api.post(`/agents/${agentId}/wallet`);
      await new Promise(r => setTimeout(r, 1500));
      dispatch(addToast({ type: 'success', message: 'Wallet created successfully' }));
      navigate(`/agents/${agentId}`);
    } catch (err: any) {
      dispatch(addToast({ type: 'error', message: err.message || 'Failed to create wallet' }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <PageContainer maxWidth="sm">
        <SectionHeader title="Create Wallet" description="Generate a new Solana wallet for your agent" />

        <Card padding="lg">
          <div className="flex flex-col items-center text-center py-8">
            <div className="h-16 w-16 rounded-2xl bg-primary-muted flex items-center justify-center mb-6">
              <WalletIcon className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-h3 mb-2">Generate Wallet</h3>
            <p className="text-secondary max-w-xs mb-6">
              A new Solana devnet wallet will be created and assigned to your agent.
            </p>
            <Button onClick={handleCreate} loading={loading} cutCorner size="lg">
              Generate Wallet
            </Button>
          </div>
        </Card>
      </PageContainer>
    </AppLayout>
  );
};

export default CreateWallet;
