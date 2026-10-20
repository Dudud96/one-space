import React, { useState, useEffect } from 'react';
import { ExternalLink, Sparkles, ShieldCheck, Eye, ThumbsUp, Copy, CheckCircle2 } from 'lucide-react';
import './KinerjaPage.css';

/**
 * Kinerja Flow page — renders inside ONE SPACE popup.
 * Controls BKN e-Kinerja automation and launches Side Panel or Portal.
 */
export const KinerjaPage: React.FC = () => {
  const [isOnBkn, setIsOnBkn] = useState(false);

  useEffect(() => {
    if (typeof chrome !== 'undefined' && chrome.tabs) {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const url = tabs[0]?.url || '';
        setIsOnBkn(url.includes('bkn.go.id') || url.includes('e-kinerja.kemdikbud.go.id'));
      });
    }
  }, []);

  const openSidePanel = () => {
    if (typeof chrome !== 'undefined' && chrome.sidePanel) {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs: chrome.tabs.Tab[]) => {
        if (chrome.runtime?.lastError) return;
        if (tabs?.[0]?.id) {
          chrome.sidePanel.open({ tabId: tabs[0].id }).catch((err) => {
            console.debug('[ONE SPACE] sidePanel.open handled:', err);
            window.open(chrome?.runtime?.getURL?.('sidepanel.html') ?? '/sidepanel.html', '_blank');
          });
        }
      });
    } else {
      window.open(chrome?.runtime?.getURL?.('sidepanel.html') ?? '/sidepanel.html', '_blank');
    }
  };

  const openPortalBkn = () => {
    if (typeof chrome !== 'undefined' && chrome.tabs) {
      chrome.tabs.create({ url: 'https://kinerja.bkn.go.id' });
    } else {
      window.open('https://kinerja.bkn.go.id', '_blank');
    }
  };

  const toggleFloatingWidget = () => {
    if (typeof chrome !== 'undefined' && chrome.tabs) {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (chrome.runtime?.lastError) return;
        const activeTab = tabs?.[0];
        if (activeTab?.id) {
          chrome.tabs.sendMessage(activeTab.id, { action: 'toggle_ekinerja_panel' }, () => {
            if (chrome.runtime?.lastError) {
              // Consume lastError safely to prevent popup.html:0 error
            }
          });
        }
      });
    }
  };

  return (
    <div className="kinerja-launch fade-in">
      <div className="kinerja-launch__hero">
        <div className="kinerja-launch__badge">
          <ShieldCheck size={12} />
          <span>Full Features Unlocked</span>
        </div>

        <div className="kinerja-launch__icon">
          <Sparkles size={30} strokeWidth={1.8} />
        </div>
        <h2>e-Kinerja BKN Flow</h2>
        <p>
          Otomasi pengisian SKP, Rencana Aksi, Bukti Dukung Google Drive, dan Penilaian Atasan.
        </p>

        <div className="kinerja-launch__actions">
          <button className="btn-primary kinerja-launch__btn" onClick={openSidePanel}>
            <ExternalLink size={15} strokeWidth={2} />
            Buka Side Panel
          </button>

          {isOnBkn ? (
            <button className="btn-secondary kinerja-launch__btn-widget" onClick={toggleFloatingWidget}>
              <Eye size={15} strokeWidth={2} />
              Toggle Panel di Web
            </button>
          ) : (
            <button className="btn-secondary kinerja-launch__btn-portal" onClick={openPortalBkn}>
              <ExternalLink size={14} />
              Buka Portal BKN
            </button>
          )}
        </div>
      </div>

      <div className="kinerja-launch__features">
        {FEATURES.map(({ Icon, label, desc }) => (
          <div key={label} className="kinerja-launch__feature-item">
            <div className="kinerja-launch__feature-icon-wrap">
              <Icon size={16} />
            </div>
            <div>
              <strong>{label}</strong>
              <p>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const FEATURES = [
  {
    Icon: ThumbsUp,
    label: 'Penilaian Atasan Otomatis',
    desc: 'Auto Jempol RHK & otomatis set Rating Hasil Kinerja dan Perilaku Kerja'
  },
  {
    Icon: Copy,
    label: 'Salin & Tempel Rencana Aksi',
    desc: 'Salin rencana aksi bulan lalu lalu tempel instan ke bulan baru'
  },
  {
    Icon: CheckCircle2,
    label: 'Bukti Dukung & Realisasi',
    desc: 'Salin tautan Google Drive & capaian realisasi ke seluruh baris SKP'
  }
];
