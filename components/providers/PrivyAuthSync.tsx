'use client';

import { useEffect, useRef } from 'react';
import { getIdentityToken, usePrivy } from '@privy-io/react-auth';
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
    const isSyncing = useRef(false);

    useEffect(() => {
        const syncAuth = async () => {
            // Prevent multiple simultaneous sync attempts
            if (isSyncing.current) {
                return;
            }

            // If already authenticated in Redux and user is authenticated in Privy, skip
            if (authenticated && isAuthenticated && privyUser) {
                return;
            }

            // Handle Privy authenticated but not in Redux
            if (authenticated && privyUser && !isAuthenticated) {
                isSyncing.current = true;
                console.log('Syncing auth state with Privy...');
                
                try {
                    const accessToken = await getAccessToken();
                    const identityToken = await getIdentityToken();

                    console.log('Obtained tokens from Privy', { 
                        hasAccessToken: !!accessToken, 
                        hasIdentityToken: !!identityToken 
                    });

                    const tokenToUse = identityToken || accessToken;

                    if (tokenToUse) {
                        const response = await fetch(`${API_BASE_URL}/auth/privy`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${tokenToUse}`,
                            },
                            body: JSON.stringify({
                                privyToken: tokenToUse,
                            }),
                        });

                        if (response.ok) {
                            const data = await response.json();
                            dispatch(
                                loginSuccess({
                                    user: data.data.user,
                                    token: data.data.token,
                                })
                            );

                            if (pathname === '/login') {
                                router.push('/dashboard');
                            }
                        } else {
                            const error = await response.json();
                            console.error('Failed to authenticate with backend:', error);
                        }
                    }
                } catch (error) {
                    console.error('Error syncing auth:', error);
                } finally {
                    isSyncing.current = false;
                }
            } 
            // Handle Privy logged out but Redux still authenticated
            else if (!authenticated && isAuthenticated) {
                console.log('User logged out from Privy, clearing Redux state');
                dispatch(logout());
                if (pathname !== '/login') {
                    router.push('/login');
                }
            }
        };

        syncAuth();
    }, [authenticated, privyUser?.id, isAuthenticated]); // Only re-run when these specific values change

    return null;
}
