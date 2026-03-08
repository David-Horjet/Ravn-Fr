export type AgentStatus = 'active' | 'paused' | 'stopped' | 'error' | 'creating';

export interface Agent {
  id: string;
  name: string;
  status: AgentStatus;
  walletPublicKey?: string;
  walletBalance?: number;
  strategy: StrategyConfig;
  risk: RiskConfig;
  createdAt: string;
  updatedAt: string;
}

export interface StrategyConfig {
  template: 'conservative' | 'balanced' | 'aggressive' | 'custom';
  signalWeights: {
    momentum: number;
    volume: number;
    sentiment: number;
    volatility: number;
  };
  signalThreshold: number;
  tradingPairs: string[];
}

export interface RiskConfig {
  leverage: number;
  stopLoss: number;
  takeProfit: number;
  maxPositionSize: number;
  maxDailyLoss: number;
}

export type LogActionType = 'swap' | 'trade' | 'hold' | 'rejected' | 'error' | 'info';
export type LogStatus = 'success' | 'failed' | 'pending' | 'rejected';

export interface LogEntry {
  id: string;
  agentId: string;
  actionType: LogActionType;
  status: LogStatus;
  timestamp: string;
  txSignature?: string;
  reason?: string;
  details?: Record<string, unknown>;
  tokenIn?: string;
  tokenOut?: string;
  amountIn?: number;
  amountOut?: number;
}

export interface WalletInfo {
  publicKey: string;
  balance: number;
  lastUpdated: string;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface ApiError {
  message: string;
  status: number;
}

export interface CreateAgentPayload {
  name: string;
  strategy: StrategyConfig;
  risk: RiskConfig;
}

export interface WithdrawPayload {
  agentId: string;
  destinationAddress: string;
  amount: number;
}
