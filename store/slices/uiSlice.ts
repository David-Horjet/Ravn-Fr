import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  theme: 'light' | 'dark';
  sidebarOpen: boolean;
  toasts: Toast[];
  modalOpen: string | null;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

// Helper functions for safe browser-only access
const getStoredTheme = (): 'light' | 'dark' | null => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('ravn_theme');
    if (stored === 'dark' || stored === 'light') return stored;
  }
  return null;
};

const getSystemTheme = (): 'light' | 'dark' => {
  if (typeof window !== 'undefined') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light'; // Default for SSR
};

const setStoredTheme = (theme: 'light' | 'dark'): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('ravn_theme', theme);
  }
};

const applyThemeToDocument = (theme: 'light' | 'dark'): void => {
  if (typeof window !== 'undefined') {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }
};

// Initial state without browser API dependencies (SSR-safe)
const initialState: UiState = {
  theme: 'light', // Will be hydrated on client
  sidebarOpen: true,
  toasts: [],
  modalOpen: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // Hydrate theme from localStorage and system preferences (client-side only)
    hydrateTheme(state) {
      const stored = getStoredTheme();
      state.theme = stored || getSystemTheme();
      applyThemeToDocument(state.theme);
    },
    toggleTheme(state) {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      setStoredTheme(state.theme);
      applyThemeToDocument(state.theme);
    },
    setTheme(state, action: PayloadAction<'light' | 'dark'>) {
      state.theme = action.payload;
      setStoredTheme(action.payload);
      applyThemeToDocument(action.payload);
    },
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen(state, action: PayloadAction<boolean>) {
      state.sidebarOpen = action.payload;
    },
    addToast(state, action: PayloadAction<Omit<Toast, 'id'>>) {
      state.toasts.push({ ...action.payload, id: Date.now().toString() });
    },
    removeToast(state, action: PayloadAction<string>) {
      state.toasts = state.toasts.filter(t => t.id !== action.payload);
    },
    setModalOpen(state, action: PayloadAction<string | null>) {
      state.modalOpen = action.payload;
    },
  },
});

export const {
  hydrateTheme, toggleTheme, setTheme, toggleSidebar, setSidebarOpen,
  addToast, removeToast, setModalOpen,
} = uiSlice.actions;
export default uiSlice.reducer;
