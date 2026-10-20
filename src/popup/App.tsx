import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Shell/Sidebar';
import { Topbar } from './components/Shell/Topbar';
import { HomePage } from './pages/HomePage';
import { AuthenPage } from './pages/AuthenPage';
import { KinerjaPage } from './pages/KinerjaPage';
import { SnapPage } from './pages/SnapPage';
import { SettingsPage } from './pages/SettingsPage';
import { UpdateBanner } from './components/Update/UpdateBanner';
import { UpdateModal } from './components/Update/UpdateModal';
import { useAppStore } from '../shared/store/appStore';
import {
  checkForUpdate,
  dismissVersion,
  getCurrentVersion,
  type UpdateInfo,
} from '../shared/services/updateService';
import './App.css';

export const App: React.FC = () => {
  const { activeModule } = useAppStore();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Update check states
  const [updateInfo, setUpdateInfo] = useState<UpdateInfo | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const currentVersion = getCurrentVersion();

  useEffect(() => {
    // Jalankan cek update otomatis saat popup pertama kali dibuka
    checkForUpdate(false).then((res) => {
      if (res.updateAvailable && res.info) {
        setUpdateInfo(res.info);
        setShowBanner(true);
      }
    });
  }, []);

  const handleDismissBanner = () => {
    if (updateInfo) {
      dismissVersion(updateInfo.version);
    }
    setShowBanner(false);
  };

  const renderPage = () => {
    switch (activeModule) {
      case 'home':     return <HomePage />;
      case 'authen':   return <AuthenPage />;
      case 'kinerja':  return <KinerjaPage />;
      case 'snap':     return <SnapPage />;
      case 'settings': return <SettingsPage onOpenUpdateModal={() => setShowModal(true)} />;
      default:         return <HomePage />;
    }
  };

  return (
    <div className="app-shell">
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed((v) => !v)} />
      <div className="app-shell__main">
        <Topbar
          hasUpdate={Boolean(updateInfo)}
          onOpenUpdate={() => {
            if (updateInfo) {
              setShowModal(true);
            } else {
              // Jika belum ada update terdeteksi, buka Settings untuk cek manual
              useAppStore.getState().setActiveModule('settings');
            }
          }}
        />

        {showBanner && updateInfo && (
          <UpdateBanner
            version={updateInfo.version}
            onOpenDetails={() => setShowModal(true)}
            onDismiss={handleDismissBanner}
          />
        )}

        <main className="app-shell__content">
          {renderPage()}
        </main>
      </div>

      {/* Global Update Modal */}
      <UpdateModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        info={updateInfo}
        currentVersion={currentVersion}
      />
    </div>
  );
};
