import React from 'react';
import { CopyToClipboard } from '@/components/shared/CopyToClipboard';
import { getExplorerAddressUrl } from '@/lib/constants';
import { ArrowTopRightOnSquareIcon, WalletIcon } from '@heroicons/react/24/outline';
import { Card } from '../ui/card';

interface WalletBalanceCardProps {
  publicKey: string;
  balance: number;
  lastUpdated?: string;
}

export const WalletBalanceCard: React.FC<WalletBalanceCardProps> = ({
  publicKey,
  balance,
  lastUpdated,
}) => {
  return (
    <Card padding="lg">
      <div className="flex items-center gap-2 mb-4">
        <WalletIcon className="h-5 w-5 text-primary" />
        <h3 className="text-sm font-semibold text-text-primary">Wallet</h3>
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-caption mb-1">Balance</p>
          <p className="text-2xl font-bold text-text-primary">{balance.toFixed(4)} <span className="text-sm font-normal text-text-muted">SOL</span></p>
        </div>

        <div>
          <p className="text-caption mb-1">Address</p>
          <div className="flex items-center gap-2">
            <CopyToClipboard text={publicKey} />
            <a
              href={getExplorerAddressUrl(publicKey)}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 rounded hover:bg-surface-hover text-text-muted hover:text-text-primary transition-colors"
              title="View on Solana Explorer"
            >
              <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {lastUpdated && (
          <p className="text-caption">
            Updated {new Date(lastUpdated).toLocaleTimeString()}
          </p>
        )}
      </div>
    </Card>
  );
};
