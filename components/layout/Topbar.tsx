import React from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleSidebar, toggleTheme } from '@/store/slices/uiSlice';
import { logout } from '@/store/slices/authSlice';
import { usePathname, useRouter } from 'next/navigation';
import {
  Bars3Icon,
  SunIcon,
  MoonIcon,
  ArrowRightOnRectangleIcon,
} from '@heroicons/react/24/outline';

const routeTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/agents/create': 'Create Agent',
  '/settings': 'Settings',
  '/login': 'Login',
  '/signup': 'Sign Up',
};

export const TopBar: React.FC = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const theme = useAppSelector(state => state.ui.theme);
  const user = useAppSelector(state => state.auth.user);

  const title = routeTitles[pathname]
    || (pathname.includes('/agents/') && pathname.includes('/logs') ? 'Agent Logs'
    : pathname.includes('/agents/') ? 'Agent Detail'
    : pathname.includes('/wallet/create') ? 'Create Wallet'
    : pathname.includes('/wallet/fund') ? 'Fund Wallet'
    : pathname.includes('/wallet/withdraw') ? 'Withdraw'
    : 'Ravn');

  const handleLogout = () => {
    dispatch(logout());
    router.push('/login');
  };

  return (
    <header className="h-14 border-b border-border bg-surface flex items-center justify-between px-4 shrink-0">
      <div className="flex items-center gap-3">
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="p-1.5 rounded hover:bg-surface-hover text-text-muted hover:text-text-primary transition-colors md:hidden"
        >
          <Bars3Icon className="h-5 w-5" />
        </button>
        <h1 className="text-sm font-semibold text-text-primary">{title}</h1>
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={() => dispatch(toggleTheme())}
          className="p-2 rounded hover:bg-surface-hover text-text-muted hover:text-text-primary transition-colors"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
        </button>
        {user && (
          <button
            onClick={handleLogout}
            className="p-2 rounded hover:bg-surface-hover text-text-muted hover:text-text-primary transition-colors"
            title="Logout"
          >
            <ArrowRightOnRectangleIcon className="h-5 w-5" />
          </button>
        )}
      </div>
    </header>
  );
};
