import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { LogEntry } from '@/types';

interface LogsState {
  logs: LogEntry[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  page: number;
}

const initialState: LogsState = {
  logs: [],
  loading: false,
  error: null,
  hasMore: true,
  page: 1,
};

const logsSlice = createSlice({
  name: 'logs',
  initialState,
  reducers: {
    setLogs(state, action: PayloadAction<LogEntry[]>) {
      state.logs = action.payload;
      state.loading = false;
    },
    appendLogs(state, action: PayloadAction<LogEntry[]>) {
      state.logs = [...state.logs, ...action.payload];
      state.hasMore = action.payload.length > 0;
      state.page += 1;
    },
    prependLogs(state, action: PayloadAction<LogEntry[]>) {
      const existingIds = new Set(state.logs.map(l => l.id));
      const newLogs = action.payload.filter(l => !existingIds.has(l.id));
      state.logs = [...newLogs, ...state.logs];
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
      state.loading = false;
    },
    resetLogs(state) {
      state.logs = [];
      state.page = 1;
      state.hasMore = true;
    },
  },
});

export const { setLogs, appendLogs, prependLogs, setLoading, setError, resetLogs } = logsSlice.actions;
export default logsSlice.reducer;
