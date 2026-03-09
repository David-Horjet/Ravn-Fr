"use client";

import React, { useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './Topbar';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { ToastContainer } from '../ui/toast';
import { useRouter, usePathname } from 'next/navigation';
import { PrivyAuthSync } from '../providers/PrivyAuthSync';

interface AppLayoutProps {
    children: React.ReactNode;
}

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        // Redirect to login if not authenticated and not on public pages
        const publicPages = ['/login'];
        if (!isAuthenticated && !publicPages.includes(pathname)) {
            // router.push('/login');
        }
    }, [isAuthenticated, pathname, router]);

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
    const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);
    const pathname = usePathname();

    // Don't show sidebar/topbar on login page
    const isLoginPage = pathname === '/login';

    return (
        <>
            <PrivyAuthSync />
            <ThemeInitializer>
                <ProtectedRoute>
                    {isLoginPage ? (
                        // Just render children on login page without layout
                        <>{children}</>
                    ) : (
                        // Show full layout on authenticated pages
                        isAuthenticated && (
                            <div className="flex h-screen overflow-hidden bg-background">
                                <Sidebar />
                                <div className={`flex flex-col flex-1 min-w-0 transition-all duration-200 ${sidebarOpen ? 'md:ml-60' : 'md:ml-16'}`}>
                                    <TopBar />
                                    <main className="flex-1 overflow-auto scrollbar-thin">
                                        {children}
                                    </main>
                                </div>
                            </div>
                        )
                    )}
                </ProtectedRoute>
            </ThemeInitializer>
            <ToastContainer />
        </>
    );
};
