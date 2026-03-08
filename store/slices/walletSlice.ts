import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { WalletInfo } from '@/types';

interface WalletState {
  wallets: Record<string, WalletInfo>;
  loading: boolean;
  error: string | null;
  withdrawing: boolean;
  airdropping: boolean;
}

const initialState: WalletState = {
  wallets: {},
  loading: false,
  error: null,
  withdrawing: false,
  airdropping: false,
};

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    setWallet(state, action: PayloadAction<{ agentId: string; wallet: WalletInfo }>) {
      state.wallets[action.payload.agentId] = action.payload.wallet;
    },
    updateBalance(state, action: PayloadAction<{ agentId: string; balance: number }>) {
      if (state.wallets[action.payload.agentId]) {
        state.wallets[action.payload.agentId].balance = action.payload.balance;
        state.wallets[action.payload.agentId].lastUpdated = new Date().toISOString();
      }
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setWithdrawing(state, action: PayloadAction<boolean>) {
      state.withdrawing = action.payload;
    },
    setAirdropping(state, action: PayloadAction<boolean>) {
      state.airdropping = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
  },
});

export const {
  setWallet, updateBalance, setLoading,
  setWithdrawing, setAirdropping, setError,
} = walletSlice.actions;
export default walletSlice.reducer;
