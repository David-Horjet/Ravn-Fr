import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Agent } from '@/types';

interface AgentsState {
  agents: Agent[];
  selectedAgent: Agent | null;
  loading: boolean;
  error: string | null;
  creating: boolean;
}

const initialState: AgentsState = {
  agents: [],
  selectedAgent: null,
  loading: false,
  error: null,
  creating: false,
};

const agentsSlice = createSlice({
  name: 'agents',
  initialState,
  reducers: {
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setAgents(state, action: PayloadAction<Agent[]>) {
      state.agents = action.payload;
      state.loading = false;
      state.error = null;
    },
    setSelectedAgent(state, action: PayloadAction<Agent | null>) {
      state.selectedAgent = action.payload;
    },
    addAgent(state, action: PayloadAction<Agent>) {
      state.agents.unshift(action.payload);
      state.creating = false;
    },
    updateAgent(state, action: PayloadAction<Agent>) {
      const idx = state.agents.findIndex(a => a.id === action.payload.id);
      if (idx !== -1) state.agents[idx] = action.payload;
      if (state.selectedAgent?.id === action.payload.id) {
        state.selectedAgent = action.payload;
      }
    },
    removeAgent(state, action: PayloadAction<string>) {
      state.agents = state.agents.filter(a => a.id !== action.payload);
      if (state.selectedAgent?.id === action.payload) {
        state.selectedAgent = null;
      }
    },
    setCreating(state, action: PayloadAction<boolean>) {
      state.creating = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  setLoading, setAgents, setSelectedAgent, addAgent,
  updateAgent, removeAgent, setCreating, setError,
} = agentsSlice.actions;
export default agentsSlice.reducer;
