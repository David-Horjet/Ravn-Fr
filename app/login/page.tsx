'use client';

import { usePrivy } from '@privy-io/react-auth';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '@/store/hooks';
import { Button } from '@/components/ui/button';

export default function LoginPage() {
  const router = useRouter();
  const { login, ready, authenticated } = usePrivy();
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);

  useEffect(() => {
    // If user is already authenticated, redirect to dashboard
    if (authenticated || isAuthenticated) {
      router.push('/dashboard');
    }
  }, [authenticated, isAuthenticated, router]);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="w-full max-w-md rounded-lg bg-surface p-8 shadow-xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Ravn</h1>
          <p className="text-zinc-400">AI-Powered Trading Agentic Wallet on Solana</p>
        </div>

        <div className="flex flex-col items-center gap-6">
          <Button
            onClick={() => login()}
            cutCorner
          >
            Sign In / Sign Up
          </Button>

          <p className="text-center text-xs text-zinc-500 mt-6">
            By signing in, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}
