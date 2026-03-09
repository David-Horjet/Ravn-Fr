'use client';

import { usePrivy } from '@privy-io/react-auth';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '@/store/hooks';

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
    <div className="flex min-h-screen items-center justify-center bg-black">
      <div className="w-full max-w-md rounded-lg border border-zinc-800 bg-zinc-950 p-8 shadow-xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Ravn</h1>
          <p className="text-zinc-400">AI-Powered Trading Agents on Solana</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => login()}
            className="w-full rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-3 font-semibold text-white transition-all hover:shadow-lg hover:shadow-purple-500/50"
          >
            Sign In / Sign Up
          </button>

          <p className="text-center text-xs text-zinc-500 mt-6">
            By signing in, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>

        <div className="mt-8 pt-8 border-t border-zinc-800">
          <p className="text-center text-sm text-zinc-400">
            Secure authentication powered by Privy
          </p>
        </div>
      </div>
    </div>
  );
}
