"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '@/store/hooks';
import { usePrivy } from '@privy-io/react-auth';

export default function Home() {
  const router = useRouter();
  const { authenticated } = usePrivy();
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);

  useEffect(() => {
    // Redirect to login if not authenticated
    if (!authenticated && !isAuthenticated) {
      router.push('/login');
    } else if (authenticated || isAuthenticated) {
      // Redirect to dashboard if authenticated
      router.push('/dashboard');
    }
  }, [authenticated, isAuthenticated, router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <div className="text-white">Redirecting...</div>
    </div>
  );
}
