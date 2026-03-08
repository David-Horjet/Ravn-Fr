import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import agentsReducer from './slices/agentsSlice';
import walletReducer from './slices/walletSlice';
import logsReducer from './slices/logsSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    agents: agentsReducer,
    wallet: walletReducer,
    logs: logsReducer,
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
