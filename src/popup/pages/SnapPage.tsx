import React, { useState } from 'react';
import {
  Camera,
  Maximize2,
  Crop,
  ExternalLink,
  Keyboard,
  AlertCircle,
  Loader2,
  Sparkles,
  Info
} from 'lucide-react';
import './SnapPage.css';

export const SnapPage: React.FC = () => {
  const [loadingAction, setLoadingAction] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const executeCapture = async (action: 'CAPTURE_FULL_PAGE' | 'CAPTURE_VISIBLE' | 'CAPTURE_SELECTION', name: string) => {
    setErrorMsg(null);
    setLoadingAction(name);

    if (typeof chrome === 'undefined' || !chrome.runtime || !chrome.runtime.sendMessage) {
      setErrorMsg('Chrome Extension API tidak tersedia.');
      setLoadingAction(null);
      return;
    }

    try {
      chrome.runtime.sendMessage({ action }, (response) => {
        if (chrome.runtime.lastError) {
          setErrorMsg(chrome.runtime.lastError.message || 'Gagal memulai capture.');
          setLoadingAction(null);
          return;
        }

        if (response && response.error) {
          setErrorMsg(response.error);
          setLoadingAction(null);
          return;
        }

        // Tutup popup jika berhasil dipicu agar overlay tidak terhalang popup
        setTimeout(() => {
          window.close();
        }, 400);
      });
    } catch (err: any) {
      setErrorMsg(err.message || 'Terjadi kesalahan sistem.');
      setLoadingAction(null);
    }
  };

  const openEditorDirectly = () => {
    if (typeof chrome !== 'undefined' && chrome.tabs && chrome.tabs.create) {
      const url = chrome.runtime.getURL('editor/editor.html');
      chrome.tabs.create({ url });
    } else {
      window.open('/editor/editor.html', '_blank');
    }
  };

  return (
    <div className="snap fade-in">
      {/* ── Hero Banner ── */}
      <div className="snap__hero">
        <div className="snap__hero-icon">
          <Camera size={22} strokeWidth={2.2} />
        </div>
        <div className="snap__hero-info">
          <h2>Tangkapan Layar & Editor</h2>
          <p>Ambil screenshot halaman penuh tanpa terpotong lalu edit di tab modern.</p>
        </div>
      </div>

      {/* Error Alert */}
      {errorMsg && (
        <div className="snap__alert error">
          <AlertCircle size={16} strokeWidth={2.2} />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Loading Status */}
      {loadingAction && (
        <div className="snap__alert info">
          <Loader2 size={16} strokeWidth={2.4} className="spin" />
          <span>Sedang memproses <strong>{loadingAction}</strong>... Tunggu beberapa detik.</span>
        </div>
      )}

      {/* ── 3 Main Capture Buttons ── */}
      <div className="snap__actions-grid">
        {/* 1. Full Page */}
        <button
          className="snap__action-card primary"
          onClick={() => executeCapture('CAPTURE_FULL_PAGE', 'Full Page Screenshot')}
          disabled={loadingAction !== null}
        >
          <div className="card-icon full">
            <Maximize2 size={22} strokeWidth={2.2} />
          </div>
          <div className="card-text">
            <strong>Halaman Penuh (Full Page)</strong>
            <p>Otomatis scroll dari atas ke bawah dan jahit seluruh dokumen jadi satu gambar utuh.</p>
          </div>
          <span className="badge-recom">
            <Sparkles size={11} strokeWidth={2.4} /> Favorit Operator
          </span>
        </button>

        {/* 2. Visible Screen */}
        <button
          className="snap__action-card"
          onClick={() => executeCapture('CAPTURE_VISIBLE', 'Visible Area Screenshot')}
          disabled={loadingAction !== null}
        >
          <div className="card-icon visible">
            <Camera size={20} strokeWidth={2.2} />
          </div>
          <div className="card-text">
            <strong>Area Terlihat (Visible Screen)</strong>
            <p>Tangkap seketika hanya bagian layar browser yang sedang tampil di depan mata.</p>
          </div>
        </button>

        {/* 3. Selection Crop */}
        <button
          className="snap__action-card"
          onClick={() => executeCapture('CAPTURE_SELECTION', 'Selection Crop')}
          disabled={loadingAction !== null}
        >
          <div className="card-icon crop">
            <Crop size={20} strokeWidth={2.2} />
          </div>
          <div className="card-text">
            <strong>Pilih Area Tertentu (Crop)</strong>
            <p>Tarik kursor kotak pada layar untuk memilih bagian gambar yang kamu inginkan.</p>
          </div>
        </button>
      </div>

      {/* ── Editor Shortcut & Tips ── */}
      <div className="snap__card">
        <div className="snap__card-header">
          <Keyboard size={15} strokeWidth={2.2} />
          <span>Shortcut Papan Ketik Cepat:</span>
        </div>
        <div className="snap__shortcuts-list">
          <div className="shortcut-item">
            <span className="key-badge">Alt + Shift + S</span>
            <span className="key-desc">Screenshot Full Page seketika</span>
          </div>
          <div className="shortcut-item">
            <span className="key-badge">Alt + Shift + V</span>
            <span className="key-desc">Screenshot Bagian Terlihat</span>
          </div>
        </div>
      </div>

      {/* ── Buka Tab Editor Terpisah ── */}
      <div className="snap__card">
        <button className="snap__editor-link" onClick={openEditorDirectly}>
          <div className="editor-link-text">
            <ExternalLink size={15} strokeWidth={2} />
            <span>Buka Tab Snap Editor Kosong</span>
          </div>
          <span className="link-sub">Untuk menggambar atau crop kanvas</span>
        </button>
      </div>

      {/* ── Tips Note ── */}
      <div className="snap__tip">
        <Info size={14} strokeWidth={2} className="tip-icon" />
        <span>
          <strong>Tips Operator:</strong> Sangat cocok untuk mendokumentasikan tabel Dapodik panjang, SKP e-Kinerja BKN, atau rekap nilai tanpa terpotong!
        </span>
      </div>
    </div>
  );
};
