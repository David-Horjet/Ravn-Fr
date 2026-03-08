"use client";

import React, { useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './Topbar';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { ToastContainer } from '../ui/toast';

interface AppLayoutProps {
    children: React.ReactNode;
}

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);
    // For demo, allow access. In production: return isAuthenticated ? children : <Navigate to="/login" />;
    return <>{children}</>;
};

const ThemeInitializer = ({ children }: { children: React.ReactNode }) => {
    const theme = useAppSelector(state => state.ui.theme);
    const dispatch = useAppDispatch();

    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
    }, [theme]);

    return <>{children}</>;
};

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
    const sidebarOpen = useAppSelector(state => state.ui.sidebarOpen);

    return (
        <>
            <ThemeInitializer>
                <ProtectedRoute>
                    <div className="flex h-screen overflow-hidden bg-background">
                        <Sidebar />
                        <div className={`flex flex-col flex-1 min-w-0 transition-all duration-200 ${sidebarOpen ? 'md:ml-60' : 'md:ml-16'}`}>
                            <TopBar />
                            <main className="flex-1 overflow-auto scrollbar-thin">
                                {children}
                            </main>
                        </div>
                    </div>
                </ProtectedRoute>
            </ThemeInitializer>
            <ToastContainer />
        </>
    );
};
