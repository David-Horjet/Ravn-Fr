'use client';

import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { hydrate } from '@/store/slices/authSlice';
import { hydrateTheme } from '@/store/slices/uiSlice';


export function AuthHydration() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(hydrate());
    dispatch(hydrateTheme());
  }, [dispatch]);

  return null;
}
