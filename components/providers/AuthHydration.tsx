'use client';

import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { hydrate } from '@/store/slices/authSlice';
import { hydrateTheme } from '@/store/slices/uiSlice';

/**
 * AuthHydration component
 * 
 * Hydrates the Redux auth and UI state from localStorage on client mount.
 * This component should be rendered once at the root of your app
 * inside the Redux provider.
 * 
 * Usage:
 * ```tsx
 * <ReduxProvider>
 *   <AuthHydration />
 *   {children}
 * </ReduxProvider>
 * ```
 */
export function AuthHydration() {
  const dispatch = useDispatch();

  useEffect(() => {
    // Hydrate auth state from localStorage after mount
    dispatch(hydrate());
    // Hydrate theme from localStorage and system preferences
    dispatch(hydrateTheme());
  }, [dispatch]);

  return null;
}
