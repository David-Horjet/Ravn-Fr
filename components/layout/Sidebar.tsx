import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { toggleSidebar } from '@/store/slices/uiSlice';
import {
  HomeIcon,
  CpuChipIcon,
  WalletIcon,
  DocumentTextIcon,
  Cog6ToothIcon,
  ChevronLeftIcon,
  PlusIcon,
} from '@heroicons/react/24/outline';

const navItems = [
  { path: '/', icon: HomeIcon, label: 'Dashboard' },
  { path: '/agents/create', icon: PlusIcon, label: 'Create Agent' },
  { path: '/settings', icon: Cog6ToothIcon, label: 'Settings' },
];

export const Sidebar: React.FC = () => {
  const dispatch = useAppDispatch();
  const sidebarOpen = useAppSelector(state => state.ui.sidebarOpen);
  const location = useLocation();

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-background/60 backdrop-blur-sm md:hidden"
          onClick={() => dispatch(toggleSidebar())}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-40 h-full
          bg-surface border-r border-border
          flex flex-col
          transition-all duration-200 ease-out
          ${sidebarOpen ? 'w-60' : 'w-16'}
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center h-14 px-4 border-b border-border">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-8 w-8 rounded bg-primary flex items-center justify-center shrink-0">
              <span className="text-primary-foreground font-bold text-sm">R</span>
            </div>
            {sidebarOpen && (
              <span className="text-lg font-bold text-text-primary tracking-tight truncate">
                Ravn
              </span>
            )}
          </div>
          <button
            onClick={() => dispatch(toggleSidebar())}
            className="hidden md:flex ml-auto p-1 rounded hover:bg-surface-hover text-text-muted hover:text-text-primary transition-colors"
          >
            <ChevronLeftIcon className={`h-4 w-4 transition-transform duration-200 ${!sidebarOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto scrollbar-thin">
          {navItems.map(item => {
            const isActive = item.path === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(item.path);

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`
                  flex items-center gap-3 px-3 py-2 rounded text-sm font-medium
                  transition-colors duration-100
                  ${isActive
                    ? 'bg-primary-muted text-primary'
                    : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                  }
                `}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {sidebarOpen && <span className="truncate">{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-2 py-3 border-t border-border">
          <div className={`flex items-center gap-3 px-3 py-2 ${sidebarOpen ? '' : 'justify-center'}`}>
            <div className="h-7 w-7 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
              <span className="text-xs font-semibold text-primary">D</span>
            </div>
            {sidebarOpen && (
              <div className="min-w-0">
                <p className="text-xs font-medium text-text-primary truncate">Devnet</p>
                <p className="text-xs text-text-muted truncate">Solana Cluster</p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};
