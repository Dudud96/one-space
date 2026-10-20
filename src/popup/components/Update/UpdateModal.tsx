import React from 'react';
import { Download, RefreshCw, CheckCircle2, ArrowRight, ExternalLink, X, AlertCircle } from 'lucide-react';
import type { UpdateInfo } from '../../../shared/services/updateService';
import { openExtensionsPage } from '../../../shared/services/updateService';
import './UpdateModal.css';

interface UpdateModalProps {
  isOpen: boolean;
  onClose: () => void;
  info: UpdateInfo | null;
  currentVersion: string;
}

export const UpdateModal: React.FC<UpdateModalProps> = ({
  isOpen,
  onClose,
  info,
  currentVersion,
}) => {
  if (!isOpen) return null;

  const downloadUrl = info?.downloadUrl || 'https://github.com';
  const targetVersion = info?.version || currentVersion;
  const changelog = info?.changelog || ['Pembaruan rilis terbaru'];

  const handleDownload = () => {
    if (typeof chrome !== 'undefined' && chrome.tabs && chrome.tabs.create) {
      chrome.tabs.create({ url: downloadUrl, active: true });
    } else {
      window.open(downloadUrl, '_blank');
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="update-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="update-modal__header">
          <div className="update-modal__title-wrap">
            <div className="update-modal__icon-wrap">
              <RefreshCw size={20} strokeWidth={2.4} className="update-modal__icon-spin" />
            </div>
            <div>
              <h2>Pembaruan Ekstensi</h2>
              <p>Versi baru ONE SPACE telah siap dipasang</p>
            </div>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Tutup">
            <X size={18} strokeWidth={2} />
          </button>
        </div>

        {/* Version Compare Banner */}
        <div className="update-modal__version-bar">
          <div className="update-modal__version-tag current">
            <span className="label">Versi Anda</span>
            <strong className="val">v{currentVersion}</strong>
          </div>
          <ArrowRight size={18} strokeWidth={2.2} className="update-modal__arrow" />
          <div className="update-modal__version-tag new">
            <span className="label">Versi Baru</span>
            <strong className="val">v{targetVersion}</strong>
          </div>
        </div>

        {/* Modal Body */}
        <div className="update-modal__body">
          {info?.releaseDate && (
            <div className="update-modal__date">
              Dirilis pada: <span>{info.releaseDate}</span>
            </div>
          )}

          {/* Changelog Section */}
          <div className="update-modal__section">
            <h4>Catatan Perubahan (Changelog):</h4>
            <ul className="update-modal__changelog">
              {changelog.map((item, idx) => (
                <li key={idx}>
                  <CheckCircle2 size={14} strokeWidth={2.4} className="check-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 3 Step Tutorial */}
          <div className="update-modal__guide">
            <h4>Cara Cepat Melakukan Update:</h4>
            <div className="update-modal__steps">
              <div className="step-card">
                <span className="step-num">1</span>
                <div>
                  <strong>Unduh File ZIP</strong>
                  <p>Klik tombol unduh di bawah ini untuk mendapatkan rilis terbaru.</p>
                </div>
              </div>

              <div className="step-card">
                <span className="step-num">2</span>
                <div>
                  <strong>Timpa Folder Lama</strong>
                  <p>Ekstrak isi zip dan timpa (overwrite) ke folder ekstensi ONE SPACE di laptop Anda.</p>
                </div>
              </div>

              <div className="step-card">
                <span className="step-num">3</span>
                <div>
                  <strong>Reload di Chrome</strong>
                  <p>Buka tab <code>chrome://extensions</code> dan klik ikon putar 🔄 (Reload) pada kartu ONE SPACE.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="update-modal__note">
            <AlertCircle size={15} strokeWidth={2} />
            <span>Data akun, 2FA, dan pengaturan Anda tetap aman tersimpan di browser.</span>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="update-modal__footer">
          <button type="button" className="btn-ghost" onClick={openExtensionsPage} title="Buka tab kelola ekstensi Chrome">
            <ExternalLink size={14} strokeWidth={2} />
            <span>Buka chrome://extensions</span>
          </button>

          <div className="footer-actions">
            <button type="button" className="btn-ghost" onClick={onClose}>
              Nanti Saja
            </button>
            <button type="button" className="btn-primary update-btn" onClick={handleDownload}>
              <Download size={15} strokeWidth={2.4} />
              <span>Unduh Update (v{targetVersion})</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
