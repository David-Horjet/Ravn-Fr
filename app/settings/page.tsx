import React from 'react';
import { useAppDispatch, useAppSelector } from '@/store';
import { toggleTheme } from '@/store/slices/uiSlice';
import { logout } from '@/store/slices/authSlice';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageContainer } from '@/components/shared/PageContainer';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { RavnCard } from '@/components/ui/RavnCard';
import { RavnButton } from '@/components/ui/RavnButton';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';

const Settings: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const theme = useAppSelector(state => state.ui.theme);
  const user = useAppSelector(state => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <AppLayout>
      <PageContainer maxWidth="md">
        <SectionHeader title="Settings" description="Manage your account and preferences" />

        <div className="space-y-6">
          {/* Appearance */}
          <RavnCard padding="lg">
            <h3 className="text-h3 mb-4">Appearance</h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-primary font-medium">Theme</p>
                <p className="text-xs text-text-muted mt-0.5">Switch between light and dark mode</p>
              </div>
              <button
                onClick={() => dispatch(toggleTheme())}
                className="flex items-center gap-2 px-3 py-2 rounded border border-border bg-surface hover:bg-surface-hover transition-colors text-sm font-medium text-text-primary"
              >
                {theme === 'dark' ? (
                  <>
                    <MoonIcon className="h-4 w-4" /> Dark
                  </>
                ) : (
                  <>
                    <SunIcon className="h-4 w-4" /> Light
                  </>
                )}
              </button>
            </div>
          </RavnCard>

          {/* Account */}
          <RavnCard padding="lg">
            <h3 className="text-h3 mb-4">Account</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-2 border-b border-border">
                <span className="text-caption">Email</span>
                <span className="text-sm text-text-primary">{user?.email || 'Not signed in'}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-border">
                <span className="text-caption">Network</span>
                <span className="text-sm text-text-primary">Solana Devnet</span>
              </div>
            </div>
          </RavnCard>

          {/* Danger Zone */}
          <RavnCard padding="lg" cutCorner={false}>
            <h3 className="text-h3 mb-4 text-error">Danger Zone</h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-primary font-medium">Sign out</p>
                <p className="text-xs text-text-muted mt-0.5">Remove your session from this device</p>
              </div>
              <RavnButton variant="danger" size="sm" onClick={handleLogout}>
                Sign Out
              </RavnButton>
            </div>
          </RavnCard>
        </div>
      </PageContainer>
    </AppLayout>
  );
};

export default Settings;
