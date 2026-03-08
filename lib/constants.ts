export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000/api';
export const API_TIMEOUT = Number(process.env.NEXT_PUBLIC_API_TIMEOUT) || 15000;

export const SOLANA_CLUSTER = process.env.NEXT_PUBLIC_SOLANA_CLUSTER || 'devnet';
export const SOLANA_EXPLORER_URL = process.env.NEXT_PUBLIC_SOLANA_EXPLORER_URL || 'https://explorer.solana.com';

export const JWT_STORAGE_KEY = process.env.NEXT_PUBLIC_JWT_STORAGE_KEY || 'ravn_auth_token';

export const POLL_INTERVAL_BALANCE = Number(process.env.NEXT_PUBLIC_POLL_INTERVAL_BALANCE) || 30000;
export const POLL_INTERVAL_LOGS = Number(process.env.NEXT_PUBLIC_POLL_INTERVAL_LOGS) || 30000;
export const POLL_INTERVAL_STATUS = Number(process.env.NEXT_PUBLIC_POLL_INTERVAL_STATUS) || 60000;

export const ENABLE_AIRDROP = process.env.NEXT_PUBLIC_ENABLE_AIRDROP !== 'false';
export const ENABLE_PERP_TRADING = process.env.NEXT_PUBLIC_ENABLE_PERP_TRADING === 'true';

export const getExplorerTxUrl = (signature: string) =>
  `${SOLANA_EXPLORER_URL}/tx/${signature}?cluster=${SOLANA_CLUSTER}`;

export const getExplorerAddressUrl = (address: string) =>
  `${SOLANA_EXPLORER_URL}/address/${address}?cluster=${SOLANA_CLUSTER}`;

export const STRATEGY_PRESETS = {
  conservative: {
    template: 'conservative' as const,
    signalWeights: { momentum: 0.2, volume: 0.3, sentiment: 0.2, volatility: 0.3 },
    signalThreshold: 0.8,
    tradingPairs: ['SOL/USDC'],
  },
  balanced: {
    template: 'balanced' as const,
    signalWeights: { momentum: 0.3, volume: 0.25, sentiment: 0.25, volatility: 0.2 },
    signalThreshold: 0.6,
    tradingPairs: ['SOL/USDC'],
  },
  aggressive: {
    template: 'aggressive' as const,
    signalWeights: { momentum: 0.4, volume: 0.2, sentiment: 0.3, volatility: 0.1 },
    signalThreshold: 0.4,
    tradingPairs: ['SOL/USDC'],
  },
} as const;

export const RISK_PRESETS = {
  conservative: { leverage: 1, stopLoss: 2, takeProfit: 5, maxPositionSize: 10, maxDailyLoss: 3 },
  balanced: { leverage: 2, stopLoss: 5, takeProfit: 10, maxPositionSize: 25, maxDailyLoss: 7 },
  aggressive: { leverage: 5, stopLoss: 10, takeProfit: 25, maxPositionSize: 50, maxDailyLoss: 15 },
} as const;
