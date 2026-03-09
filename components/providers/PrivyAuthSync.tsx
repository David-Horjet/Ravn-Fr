'use client';

import { useEffect } from 'react';
import { usePrivy } from '@privy-io/react-auth';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { loginSuccess, logout } from '@/store/slices/authSlice';
import { useRouter, usePathname } from 'next/navigation';
import { API_BASE_URL } from '@/lib/constants';

export function PrivyAuthSync() {
  const { authenticated, user: privyUser, getAccessToken } = usePrivy();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);

  useEffect(() => {
    const syncAuth = async () => {
      if (authenticated && privyUser) {
        try {
          // Get the access token from Privy
          const accessToken = await getAccessToken();

          if (accessToken) {
            // Send token to backend for verification and user creation/fetching
            const response = await fetch(`${API_BASE_URL}/auth/privy`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
              },
              body: JSON.stringify({
                privyToken: accessToken,
              }),
            });

            if (response.ok) {
              const data = await response.json();
              // Dispatch login success with backend JWT and user data
              dispatch(
                loginSuccess({
                  user: data.user,
                  token: data.token,
                })
              );

              // Redirect to dashboard if on login page
              if (pathname === '/login') {
                router.push('/dashboard');
              }
            } else {
              console.error('Failed to authenticate with backend');
              dispatch(logout());
            }
          }
        } catch (error) {
          console.error('Error syncing auth:', error);
          dispatch(logout());
        }
      } else if (!authenticated && isAuthenticated) {
        // User logged out from Privy
        dispatch(logout());
        router.push('/login');
      }
    };

    syncAuth();
  }, [authenticated, privyUser, dispatch, router, pathname, isAuthenticated, getAccessToken]);

  return null;
}
