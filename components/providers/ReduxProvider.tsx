'use client';

import { Provider } from 'react-redux';
import { store } from '@/store';
import { AuthHydration } from './AuthHydration';

interface ReduxProviderProps {
  children: React.ReactNode;
}

export function ReduxProvider({ children }: ReduxProviderProps) {
  return (
    <Provider store={store}>
      <AuthHydration />
      {children}
    </Provider>
  );
}
