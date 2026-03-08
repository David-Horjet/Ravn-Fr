import React from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './Topbar';
import { useAppSelector } from '@/store';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const sidebarOpen = useAppSelector(state => state.ui.sidebarOpen);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className={`flex flex-col flex-1 min-w-0 transition-all duration-200 ${sidebarOpen ? 'md:ml-60' : 'md:ml-16'}`}>
        <TopBar />
        <main className="flex-1 overflow-auto scrollbar-thin">
          {children}
        </main>
      </div>
    </div>
  );
};
