import React, { useState, useEffect } from 'react';
import {
  Sun, Moon, Info, ExternalLink, Palette,
  RefreshCw, CheckCircle2, ArrowUpCircle, AlertCircle, Settings2
} from 'lucide-react';
import { useAppStore } from '../../shared/store/appStore';
import {
  getCurrentVersion,
  checkForUpdate,
  getUpdateConfig,
  saveUpdateConfig,
  DEFAULT_UPDATE_URL,
  openExtensionsPage,
  type UpdateInfo,
} from '../../shared/services/updateService';
import './SettingsPage.css';

interface SettingsPageProps {
  onOpenUpdateModal?: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ onOpenUpdateModal }) => {
  const { theme, setTheme } = useAppStore();
  const currentVersion = getCurrentVersion();

  // State update checker
  const [isChecking, setIsChecking] = useState(false);
  const [updateStatus, setUpdateStatus] = useState<'idle' | 'up-to-date' | 'has-update' | 'error'>('idle');
  const [latestInfo, setLatestInfo] = useState<UpdateInfo | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');

  // State config URL
  const [customUrl, setCustomUrl] = useState('');
  const [showConfig, setShowConfig] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    getUpdateConfig().then((cfg) => {
      setCustomUrl(cfg.updateUrl || DEFAULT_UPDATE_URL);
    });
  }, []);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleCheckUpdateNow = async () => {
    setIsChecking(true);
    setUpdateStatus('idle');
    setStatusMessage('Memeriksa rilis terbaru...');

    try {
      const res = await checkForUpdate(true);
      if (res.updateAvailable && res.info) {
        setUpdateStatus('has-update');
        setLatestInfo(res.info);
        setStatusMessage(`Versi baru v${res.latestVersion} tersedia!`);
      } else if (res.error) {
        setUpdateStatus('error');
        setStatusMessage(res.error);
      } else {
        setUpdateStatus('up-to-date');
        setStatusMessage(`Ekstensi Anda sudah versi terbaru (v${currentVersion}).`);
      }
    } catch (err: any) {
      setUpdateStatus('error');
      setStatusMessage(err?.message || 'Gagal memeriksa pembaruan.');
    } finally {
      setIsChecking(false);
    }
  };

  const handleSaveCustomUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUrl = customUrl.trim();
    if (!cleanUrl) return;
    await saveUpdateConfig({ updateUrl: cleanUrl });
    triggerToast('URL update berhasil disimpan!');
  };

  const handleResetUrl = async () => {
    setCustomUrl(DEFAULT_UPDATE_URL);
    await saveUpdateConfig({ updateUrl: DEFAULT_UPDATE_URL });
    triggerToast('URL update dikembalikan ke default!');
  };

  return (
    <div className="settings fade-in">
      {/* ── Section: Pembaruan Ekstensi ── */}
      <div className="settings__section">
        <h3 className="settings__section-title">
          <RefreshCw size={14} strokeWidth={2} /> Pembaruan Ekstensi
        </h3>
        <div className="settings__card settings__update-card">
          <div className="settings__update-header">
            <div className="settings__update-info">
              <span className="settings__update-title">ONE SPACE Updater</span>
              <p className="settings__update-sub">
                Versi saat ini: <strong>v{currentVersion}</strong>
              </p>
            </div>

            <button
              className="btn-primary settings__btn-check"
              onClick={handleCheckUpdateNow}
              disabled={isChecking}
              title="Periksa apakah ada versi baru"
            >
              <RefreshCw size={14} strokeWidth={2.2} className={isChecking ? 'spin' : ''} />
              <span>{isChecking ? 'Memeriksa...' : 'Cek Pembaruan'}</span>
            </button>
          </div>

          {/* Status Alert Box */}
          {updateStatus !== 'idle' && (
            <div className={`settings__update-alert ${updateStatus}`}>
              {updateStatus === 'has-update' && (
                <>
                  <div className="alert-content">
                    <ArrowUpCircle size={18} strokeWidth={2.2} className="alert-icon" />
                    <div>
                      <strong>{statusMessage}</strong>
                      <p>Rilis terbaru siap diunduh & dipasang.</p>
                    </div>
                  </div>
                  <button
                    className="btn-primary btn-sm alert-btn"
                    onClick={() => {
                      if (onOpenUpdateModal) {
                        onOpenUpdateModal();
                      } else if (latestInfo?.downloadUrl) {
                        window.open(latestInfo.downloadUrl, '_blank');
                      }
                    }}
                  >
                    Lihat Rincian & Pasang
                  </button>
                </>
              )}

              {updateStatus === 'up-to-date' && (
                <div className="alert-content">
                  <CheckCircle2 size={18} strokeWidth={2.2} className="alert-icon" />
                  <div>
                    <strong>Ekstensi Terkini</strong>
                    <p>{statusMessage}</p>
                  </div>
                </div>
              )}

              {updateStatus === 'error' && (
                <div className="alert-content">
                  <AlertCircle size={18} strokeWidth={2.2} className="alert-icon" />
                  <div>
                    <strong>Pengecekan Gagal</strong>
                    <p>{statusMessage}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tombol Pengaturan URL Lanjutan */}
          <div className="divider" />
          <div className="settings__update-footer-actions">
            <button
              className="settings__link-btn"
              onClick={() => setShowConfig(!showConfig)}
            >
              <Settings2 size={13} strokeWidth={2} />
              <span>{showConfig ? 'Sembunyikan Pengaturan URL' : 'Pengaturan Sumber Update'}</span>
            </button>

            <button
              className="settings__link-btn"
              onClick={openExtensionsPage}
              title="Buka halaman ekstensi Chrome"
            >
              <ExternalLink size={13} strokeWidth={2} />
              <span>Buka chrome://extensions</span>
            </button>
          </div>

          {/* Form Konfigurasi Sumber Update */}
          {showConfig && (
            <form onSubmit={handleSaveCustomUrl} className="settings__update-config-form">
              <label>URL Endpoint Rilis / version.json:</label>
              <input
                type="url"
                required
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
                placeholder="https://raw.githubusercontent.com/.../version.json"
              />
              <span className="config-help">
                Mendukung URL file <code>version.json</code> publik atau endpoint GitHub Releases API.
              </span>
              <div className="config-actions">
                <button type="button" className="btn-ghost btn-sm" onClick={handleResetUrl}>
                  Reset Default
                </button>
                <button type="submit" className="btn-primary btn-sm">
                  Simpan URL
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* ── Section: Tampilan ── */}
      <div className="settings__section">
        <h3 className="settings__section-title">
          <Palette size={14} strokeWidth={2} /> Tampilan
        </h3>
        <div className="settings__card">
          <div className="settings__item">
            <div className="settings__item-info">
              <span>Tema</span>
              <p>Pilih antara mode gelap atau terang</p>
            </div>
            <div className="settings__theme-toggle">
              <button
                className={`settings__theme-btn ${theme === 'dark' ? 'active' : ''}`}
                onClick={() => setTheme('dark')}
              >
                <Moon size={13} strokeWidth={2} /> Gelap
              </button>
              <button
                className={`settings__theme-btn ${theme === 'light' ? 'active' : ''}`}
                onClick={() => setTheme('light')}
              >
                <Sun size={13} strokeWidth={2} /> Terang
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Section: Tentang ── */}
      <div className="settings__section">
        <h3 className="settings__section-title">
          <Info size={14} strokeWidth={2} /> Tentang
        </h3>
        <div className="settings__card">
          <div className="settings__about">
            <div className="settings__about-logo">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
              </svg>
            </div>
            <div>
              <strong>ONE SPACE</strong>
              <span className="badge badge-accent">v{currentVersion}</span>
              <p>Command center untuk operator sekolah Indonesia</p>
            </div>
          </div>

          <div className="divider" />

          <div className="settings__meta-list">
            {[
              { label: 'Platform', value: 'Chrome Extension MV3' },
              { label: 'Framework', value: 'React + TypeScript' },
              { label: 'Modul Aktif', value: 'Authen, Kinerja Flow' },
            ].map(({ label, value }) => (
              <div key={label} className="settings__meta-item">
                <span className="settings__meta-label">{label}</span>
                <span className="settings__meta-value">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="settings__section">
        <div className="settings__card">
          <button
            className="settings__link-item"
            onClick={() => window.open('https://github.com/Dudud96/one-space', '_blank')}
          >
            <ExternalLink size={14} strokeWidth={1.8} />
            <span>Lihat Source Code</span>
          </button>
        </div>
      </div>

      {/* Toast Alert */}
      {toastMsg && (
        <div className="home__toast">
          {toastMsg}
        </div>
      )}
    </div>
  );
};

