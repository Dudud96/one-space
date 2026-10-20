import React from 'react';
import { Bell, User } from 'lucide-react';
import { useAppStore } from '../../../shared/store/appStore';
import { useAuthStore } from '../../../shared/store/authStore';
import './Topbar.css';

const MODULE_TITLES: Record<string, string> = {
  home:     'Beranda',
  authen:   'Authen — 2FA Manager',
  kinerja:  'Kinerja Flow',
  snap:     'Snap Layar — Screen Capture & Editor',
  settings: 'Pengaturan',
};

interface TopbarProps {
  onOpenUpdate?: () => void;
  hasUpdate?: boolean;
}

export const Topbar: React.FC<TopbarProps> = ({ onOpenUpdate, hasUpdate }) => {
  const { activeModule } = useAppStore();
  const { user } = useAuthStore();

  return (
    <header className="topbar">
      <div className="topbar__title">
        <h1>{MODULE_TITLES[activeModule] ?? 'ONE SPACE'}</h1>
      </div>

      <div className="topbar__actions">
        <button
          className={`icon-btn ${hasUpdate ? 'has-badge' : ''}`}
          title={hasUpdate ? 'Pembaruan tersedia! Klik untuk melihat' : 'Notifikasi'}
          aria-label="Notifikasi"
          onClick={onOpenUpdate}
          style={{ position: 'relative' }}
        >
          <Bell size={16} strokeWidth={1.8} />
          {hasUpdate && (
            <span
              style={{
                position: 'absolute',
                top: '5px',
                right: '5px',
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: '#ef4444',
                boxShadow: '0 0 6px rgba(239, 68, 68, 0.8)',
              }}
            />
          )}
        </button>

        <div className="topbar__avatar" title={user?.name ?? 'Profil'}>
          {user?.name
            ? user.name.charAt(0).toUpperCase()
            : <User size={14} strokeWidth={2} />
          }
        </div>
      </div>
    </header>
  );
};
