import React, { useState, useEffect, useCallback } from 'react';
import {
  Sparkles,
  ThumbsUp,
  Award,
  Copy,
  ClipboardPaste,
  RefreshCw,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Trash2,
  Eye,
  Zap,
  ShieldCheck,
  FolderOpen,
  FileCheck2
} from 'lucide-react';
import './DashboardPage.css';

interface TabStatus {
  connected: boolean;
  isOnBkn: boolean;
  tabId?: number;
  url?: string;
  title?: string;
  nip?: string | null;
  panelVisible?: boolean;
  savedAksiCount: number;
  savedBuktiCount: number;
  savedRealisasiCount: number;
}

export const DashboardPage: React.FC = () => {
  const [tabStatus, setTabStatus] = useState<TabStatus>({
    connected: false,
    isOnBkn: false,
    savedAksiCount: 0,
    savedBuktiCount: 0,
    savedRealisasiCount: 0
  });
  const [selectedRating, setSelectedRating] = useState<string>('SESUAI EKSPEKTASI');
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ text: string; type: 'success' | 'warning' | 'info' } | null>(null);

  // Helper pencarian tab e-Kinerja di semua window browser
  const findTargetTab = useCallback(async (): Promise<chrome.tabs.Tab | null> => {
    if (typeof chrome === 'undefined' || !chrome.tabs) return null;
    return new Promise((resolve) => {
      // 1. Cek tab aktif di window yang sedang fokus
      chrome.tabs.query({ active: true, lastFocusedWindow: true }, (tabs1) => {
        const bkn1 = tabs1?.find(t => t.url && (t.url.includes('bkn.go.id') || t.url.includes('e-kinerja.kemdikbud.go.id')));
        if (bkn1) return resolve(bkn1);
        if (tabs1 && tabs1[0]?.url && (tabs1[0].url.includes('bkn.go.id') || tabs1[0].url.includes('e-kinerja.kemdikbud.go.id'))) {
          return resolve(tabs1[0]);
        }

        // 2. Cek tab aktif di current window
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs2) => {
          const bkn2 = tabs2?.find(t => t.url && (t.url.includes('bkn.go.id') || t.url.includes('e-kinerja.kemdikbud.go.id')));
          if (bkn2) return resolve(bkn2);
          if (tabs2 && tabs2[0]?.url && (tabs2[0].url.includes('bkn.go.id') || tabs2[0].url.includes('e-kinerja.kemdikbud.go.id'))) {
            return resolve(tabs2[0]);
          }

          // 3. Cari di seluruh tab browser yang terbuka
          chrome.tabs.query({}, (allTabs) => {
            const anyBkn = allTabs?.find(t => t.url && (t.url.includes('bkn.go.id') || t.url.includes('e-kinerja.kemdikbud.go.id')));
            if (anyBkn) return resolve(anyBkn);
            resolve(tabs1?.[0] || tabs2?.[0] || null);
          });
        });
      });
    });
  }, []);

  // Helper auto-inject content script jika belum aktif di tab e-Kinerja
  const tryInjectContentScript = async (tabId: number): Promise<boolean> => {
    try {
      if (typeof chrome !== 'undefined' && chrome.scripting && chrome.runtime?.getManifest) {
        const manifest = chrome.runtime.getManifest();
        const cs = manifest.content_scripts?.find(c => c.matches?.some(m => m.includes('bkn.go.id')));
        if (cs?.js && cs.js.length > 0) {
          await chrome.scripting.executeScript({
            target: { tabId },
            files: cs.js
          });
          if (cs.css && cs.css.length > 0) {
            await chrome.scripting.insertCSS({
              target: { tabId },
              files: cs.css
            });
          }
          return true;
        }
      }
    } catch (err) {
      console.debug('[ONE SPACE] Auto-inject skipped/failed:', err);
    }
    return false;
  };

  // Periksa status tab e-Kinerja
  const checkActiveTabStatus = useCallback(async () => {
    const targetTab = await findTargetTab();
    if (!targetTab || !targetTab.id || !targetTab.url) {
      setTabStatus(prev => ({
        ...prev,
        connected: false,
        isOnBkn: false
      }));
      return;
    }

    const isOnBkn = targetTab.url.includes('bkn.go.id') || targetTab.url.includes('e-kinerja.kemdikbud.go.id');
    if (!isOnBkn) {
      setTabStatus(prev => ({
        ...prev,
        connected: false,
        isOnBkn: false,
        tabId: targetTab.id,
        url: targetTab.url,
        title: targetTab.title
      }));
      return;
    }

    // Tab terdeteksi e-Kinerja, kirim pesan pengecekan content script
    chrome.tabs.sendMessage(targetTab.id, { action: 'GET_EKINERJA_STATUS' }, async (res) => {
      if (chrome.runtime.lastError || !res) {
        // Coba auto inject jika scripting API tersedia
        const injected = await tryInjectContentScript(targetTab.id!);
        if (injected) {
          setTimeout(() => {
            chrome.tabs.sendMessage(targetTab.id!, { action: 'GET_EKINERJA_STATUS' }, (res2) => {
              if (!chrome.runtime.lastError && res2) {
                setTabStatus({
                  ...res2,
                  connected: true,
                  isOnBkn: true,
                  tabId: targetTab.id
                });
                return;
              }
            });
          }, 350);
        }

        // Tab e-Kinerja terdeteksi, tetapi script belum aktif
        setTabStatus(prev => ({
          ...prev,
          connected: false,
          isOnBkn: true,
          tabId: targetTab.id,
          url: targetTab.url,
          title: targetTab.title
        }));
      } else {
        // Berhasil terhubung ke content script
        setTabStatus({
          ...res,
          connected: true,
          isOnBkn: true,
          tabId: targetTab.id
        });
      }
    });
  }, [findTargetTab]);

  useEffect(() => {
    checkActiveTabStatus();
    const interval = setInterval(checkActiveTabStatus, 2000);
    return () => clearInterval(interval);
  }, [checkActiveTabStatus]);

  // Muat ulang tab e-Kinerja hanya jika user sengaja klik tombol refresh
  const handleManualReload = () => {
    if (tabStatus.tabId && typeof chrome !== 'undefined' && chrome.tabs) {
      setStatusMessage({ text: 'Memuat ulang tab BKN...', type: 'info' });
      chrome.tabs.reload(tabStatus.tabId, {}, () => {
        setTimeout(checkActiveTabStatus, 1200);
      });
    }
  };

  // Helper penanganan respon sukses
  const handleSuccess = (type: string, res: any, payload?: any) => {
    let msg = 'Berhasil dieksekusi!';
    if (type === 'ALL_IN_ONE') msg = 'Penilaian Lengkap (Jempol & Rating) selesai!';
    else if (type === 'AUTO_JEMPOL') msg = `Auto Jempol selesai (${res.count ?? 0} feedback terisi)!`;
    else if (type === 'SET_RATING') msg = `Rating berhasil diset ke "${payload?.rating}"!`;
    else if (type === 'SALIN_AKSI') {
      const c = res.count ?? 0;
      msg = `📋 Berhasil menyalin ${c} Rencana Aksi ke memori! Siap ditempel.`;
      setTabStatus(prev => ({ ...prev, savedAksiCount: c }));
    }
    else if (type === 'TEMPEL_AKSI') msg = `✅ Berhasil menempel ${res.count ?? 0} Rencana Aksi!`;
    else if (type === 'SALIN_BUKTI') {
      const c = res.count ?? 0;
      msg = `📁 Berhasil menyalin ${c} Bukti Dukung ke memori! Siap ditempel.`;
      setTabStatus(prev => ({ ...prev, savedBuktiCount: c }));
    }
    else if (type === 'TEMPEL_BUKTI') msg = `✅ Berhasil menempel ${res.count ?? 0} Bukti Dukung!`;
    else if (type === 'SALIN_REALISASI') {
      const c = res.count ?? 0;
      msg = `📊 Berhasil menyalin ${c} Realisasi ke memori! Siap ditempel.`;
      setTabStatus(prev => ({ ...prev, savedRealisasiCount: c }));
    }
    else if (type === 'TEMPEL_REALISASI') msg = `✅ Berhasil menempel ${res.count ?? 0} Realisasi!`;
    else if (type === 'CLEAR_MEMORY') {
      msg = 'Memori salinan berhasil dibersihkan.';
      setTabStatus(prev => ({ ...prev, savedAksiCount: 0, savedBuktiCount: 0, savedRealisasiCount: 0 }));
    }

    setStatusMessage({ text: msg, type: 'success' });
    setTimeout(checkActiveTabStatus, 500);
  };

  // Eksekusi aksi (TIDAK PERNAH ME-RELOAD HALAMAN SECARA OTOMATIS)
  const sendAction = async (type: string, payload?: any) => {
    const targetTab = await findTargetTab();
    if (!targetTab || !targetTab.id) {
      setStatusMessage({ text: 'Tab e-Kinerja tidak ditemukan. Pastikan membuka https://kinerja.bkn.go.id', type: 'warning' });
      return;
    }

    setBusyAction(type);
    setStatusMessage({ text: `Menjalankan: ${type}...`, type: 'info' });

    const execute = () => {
      chrome.tabs.sendMessage(targetTab.id!, { action: 'EXEC_ACTION', type, payload }, (res) => {
        setBusyAction(null);
        if (chrome.runtime.lastError || !res) {
          setStatusMessage({
            text: 'Script otomasi belum aktif di tab BKN. Silakan refresh halaman BKN (tekan F5 pada tab BKN) lalu coba lagi.',
            type: 'warning'
          });
          return;
        }

        if (res.success) {
          handleSuccess(type, res, payload);
        } else {
          setStatusMessage({
            text: res.reason || 'Operasi selesai atau tidak ada data yang perlu diproses.',
            type: 'warning'
          });
        }
      });
    };

    // Pastikan koneksi atau auto-inject jika script belum aktif
    chrome.tabs.sendMessage(targetTab.id, { action: 'PING' }, async (pingRes) => {
      if (chrome.runtime.lastError || !pingRes) {
        const injected = await tryInjectContentScript(targetTab.id!);
        if (injected) {
          setTimeout(execute, 400);
          return;
        }
      }
      execute();
    });
  };

  const toggleFloatingWidget = async () => {
    const targetTab = await findTargetTab();
    if (targetTab?.id) {
      chrome.tabs.sendMessage(targetTab.id, { action: 'toggle_ekinerja_panel' }, () => {
        if (chrome.runtime?.lastError) {
          // Consume lastError safely
        }
        checkActiveTabStatus();
      });
    }
  };

  const openBknPortal = () => {
    if (typeof chrome !== 'undefined' && chrome.tabs) {
      chrome.tabs.create({ url: 'https://kinerja.bkn.go.id' });
    } else {
      window.open('https://kinerja.bkn.go.id', '_blank');
    }
  };

  const isOnline = tabStatus.connected;
  const isPendingRefresh = tabStatus.isOnBkn && !tabStatus.connected;

  return (
    <div className="kinerja-control-center">
      {/* HEADER SECTION */}
      <div className="kcc-header">
        <div className="kcc-brand">
          <div className="kcc-crest-wrap">
            <Zap size={18} className="kcc-crest" />
          </div>
          <div>
            <h1 className="kcc-title">e-Kinerja Flow</h1>
            <p className="kcc-subtitle">ONE SPACE Control Center</p>
          </div>
        </div>
        <div className="kcc-badge-full">
          <ShieldCheck size={12} />
          <span>Full Unlocked</span>
        </div>
      </div>

      {/* CONNECTION STATUS BANNER */}
      <div className={`kcc-status-banner ${isOnline ? 'is-connected' : isPendingRefresh ? 'is-pending' : 'is-disconnected'}`}>
        <div className="kcc-status-indicator">
          <span className={`kcc-status-dot ${isOnline ? 'dot-online' : isPendingRefresh ? 'dot-pending' : 'dot-offline'}`} />
          <div>
            <strong className="kcc-status-text">
              {isOnline
                ? 'Terhubung ke Portal e-Kinerja'
                : isPendingRefresh
                ? 'Tab e-Kinerja Terdeteksi'
                : 'Belum di Halaman e-Kinerja'}
            </strong>
            <p className="kcc-status-subtext">
              {isOnline
                ? (tabStatus.nip ? `NIP: ${tabStatus.nip}` : 'Siap menjalankan otomasi')
                : isPendingRefresh
                ? 'Refresh tab BKN (F5) untuk mengaktifkan script'
                : 'Buka tab https://kinerja.bkn.go.id untuk memulai'}
            </p>
          </div>
        </div>

        {isOnline ? (
          <div className="kcc-status-actions">
            <button
              className="kcc-btn-widget-toggle"
              onClick={toggleFloatingWidget}
              title="Buka / Tutup Panel Melayang di Web"
            >
              <Eye size={13} />
              <span>{tabStatus.panelVisible ? 'Tutup Panel Web' : 'Buka Panel Web'}</span>
            </button>
            <button
              className="kcc-btn-refresh-status"
              onClick={checkActiveTabStatus}
              title="Perbarui Status"
            >
              <RefreshCw size={13} />
            </button>
          </div>
        ) : isPendingRefresh ? (
          <button className="kcc-btn-reload-portal" onClick={handleManualReload} title="Refresh halaman BKN">
            <RefreshCw size={13} />
            <span>Muat Ulang Tab</span>
          </button>
        ) : (
          <button className="kcc-btn-open-portal" onClick={openBknPortal}>
            <ExternalLink size={13} />
            <span>Buka Portal BKN</span>
          </button>
        )}
      </div>

      {/* TOAST NOTIFICATION */}
      {statusMessage && (
        <div className={`kcc-toast kcc-toast--${statusMessage.type} fade-in`}>
          {statusMessage.type === 'success' && <CheckCircle2 size={14} />}
          {statusMessage.type === 'warning' && <AlertTriangle size={14} />}
          {statusMessage.type === 'info' && <RefreshCw size={14} className="spin" />}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* SECTION 1: PENILAIAN ATASAN */}
      <div className="kcc-card">
        <div className="kcc-card-header">
          <div className="kcc-card-title-wrap">
            <Award size={15} className="kcc-card-icon gold" />
            <span className="kcc-card-title">Penilaian Kinerja (Atasan)</span>
          </div>
          <span className="kcc-tag gold">Full Feature</span>
        </div>

        <div className="kcc-field-row">
          <label className="kcc-label">Target Rating:</label>
          <select
            className="kcc-select"
            value={selectedRating}
            onChange={(e) => setSelectedRating(e.target.value)}
          >
            <option value="DIATAS EKSPEKTASI">Diatas Ekspektasi</option>
            <option value="SESUAI EKSPEKTASI">Sesuai Ekspektasi</option>
            <option value="BUTUH PERBAIKAN">Butuh Perbaikan</option>
            <option value="KURANG">Kurang</option>
            <option value="SANGAT KURANG">Sangat Kurang</option>
          </select>
        </div>

        <button
          className="kcc-btn-hero-gradient"
          disabled={busyAction !== null}
          onClick={() => sendAction('ALL_IN_ONE', { rating: selectedRating })}
        >
          <Sparkles size={16} />
          <span>⚡ All-in-One Penilaian (Jempol + Rating)</span>
        </button>

        <div className="kcc-grid-2">
          <button
            className="kcc-btn kcc-btn-amber"
            disabled={busyAction !== null}
            onClick={() => sendAction('AUTO_JEMPOL')}
          >
            <ThumbsUp size={14} />
            <span>Auto Jempol RHK</span>
          </button>
          <button
            className="kcc-btn kcc-btn-purple"
            disabled={busyAction !== null}
            onClick={() => sendAction('SET_RATING', { rating: selectedRating })}
          >
            <Award size={14} />
            <span>Set Rating Saja</span>
          </button>
        </div>
      </div>

      {/* SECTION 2: RENCANA AKSI */}
      <div className="kcc-card">
        <div className="kcc-card-header">
          <div className="kcc-card-title-wrap">
            <FileCheck2 size={15} className="kcc-card-icon blue" />
            <span className="kcc-card-title">Rencana Aksi</span>
          </div>
          <span className={`kcc-tag ${tabStatus.savedAksiCount > 0 ? 'green' : ''}`}>
            {tabStatus.savedAksiCount > 0 ? `✓ ${tabStatus.savedAksiCount} Tersimpan` : 'Kosong'}
          </span>
        </div>
        <p className="kcc-card-desc">Salin rencana aksi bulan lalu dan tempel otomatis ke bulan baru.</p>
        <div className="kcc-grid-2">
          <button
            className="kcc-btn kcc-btn-blue"
            disabled={busyAction !== null}
            onClick={() => sendAction('SALIN_AKSI')}
          >
            <Copy size={14} />
            <span>Salin Aksi</span>
          </button>
          <button
            className="kcc-btn kcc-btn-green"
            disabled={busyAction !== null}
            onClick={() => sendAction('TEMPEL_AKSI')}
          >
            <ClipboardPaste size={14} />
            <span>Tempel Aksi</span>
          </button>
        </div>
      </div>

      {/* SECTION 3: BUKTI DUKUNG */}
      <div className="kcc-card">
        <div className="kcc-card-header">
          <div className="kcc-card-title-wrap">
            <FolderOpen size={15} className="kcc-card-icon cyan" />
            <span className="kcc-card-title">Bukti Dukung (G-Drive)</span>
          </div>
          <span className={`kcc-tag ${tabStatus.savedBuktiCount > 0 ? 'cyan' : ''}`}>
            {tabStatus.savedBuktiCount > 0 ? `✓ ${tabStatus.savedBuktiCount} Tersimpan` : 'Kosong'}
          </span>
        </div>
        <p className="kcc-card-desc">Salin nama bukti & tautan Google Drive lalu tempel ke bulan target.</p>
        <div className="kcc-grid-2">
          <button
            className="kcc-btn kcc-btn-blue"
            disabled={busyAction !== null}
            onClick={() => sendAction('SALIN_BUKTI')}
          >
            <Copy size={14} />
            <span>Salin Bukti</span>
          </button>
          <button
            className="kcc-btn kcc-btn-green"
            disabled={busyAction !== null}
            onClick={() => sendAction('TEMPEL_BUKTI')}
          >
            <ClipboardPaste size={14} />
            <span>Tempel Bukti</span>
          </button>
        </div>
      </div>

      {/* SECTION 4: REALISASI & SUMBER DATA */}
      <div className="kcc-card">
        <div className="kcc-card-header">
          <div className="kcc-card-title-wrap">
            <CheckCircle2 size={15} className="kcc-card-icon emerald" />
            <span className="kcc-card-title">Realisasi & Sumber Data</span>
          </div>
          <span className={`kcc-tag ${tabStatus.savedRealisasiCount > 0 ? 'green' : ''}`}>
            {tabStatus.savedRealisasiCount > 0 ? `✓ ${tabStatus.savedRealisasiCount} Tersimpan` : 'Kosong'}
          </span>
        </div>
        <p className="kcc-card-desc">Salin capaian realisasi serta sumber data dengan pembersih format otomatis.</p>
        <div className="kcc-grid-2">
          <button
            className="kcc-btn kcc-btn-blue"
            disabled={busyAction !== null}
            onClick={() => sendAction('SALIN_REALISASI')}
          >
            <Copy size={14} />
            <span>Salin Realisasi</span>
          </button>
          <button
            className="kcc-btn kcc-btn-green"
            disabled={busyAction !== null}
            onClick={() => sendAction('TEMPEL_REALISASI')}
          >
            <ClipboardPaste size={14} />
            <span>Tempel Realisasi</span>
          </button>
        </div>
      </div>

      {/* FOOTER & MEMORY CLEANUP */}
      <div className="kcc-footer-section">
        <button
          className="kcc-btn-clear-memory"
          disabled={busyAction !== null}
          onClick={() => {
            if (confirm('Hapus seluruh memori salinan (Rencana Aksi, Bukti Dukung, Realisasi)?')) {
              sendAction('CLEAR_MEMORY');
            }
          }}
        >
          <Trash2 size={13} />
          <span>Bersihkan Memori Salinan</span>
        </button>
        <p className="kcc-footer-hint">Shortcut: Tekan <b>Alt+K</b> di halaman BKN untuk toggle panel melayang.</p>
      </div>
    </div>
  );
};
