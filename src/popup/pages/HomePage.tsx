import React, { useState, useEffect } from 'react';
import {
  ExternalLink, Plus, Edit2, X, CheckSquare,
  Globe, Zap,
  GraduationCap, Database, School, BookOpen,
  Calculator, ShieldCheck, ClipboardList, Clock, Award, Users
} from 'lucide-react';
import { useAuthStore } from '../../shared/store/authStore';
import './HomePage.css';

interface ShortcutItem {
  id: string;
  title: string;
  url: string;
}

const STORAGE_SHORTCUTS_KEY = 'onespace_operator_shortcuts_v1';

const DEFAULT_SHORTCUTS: ShortcutItem[] = [
  { id: '1',  title: 'Dapodik',            url: 'https://dapo.kemdikbud.go.id/' },
  { id: '2',  title: 'SP Datadik',         url: 'https://sp.datadik.kemdikbud.go.id/' },
  { id: '3',  title: 'Manajemen Sekolah',  url: 'https://dapo.kemdikbud.go.id/' },
  { id: '4',  title: 'Info GTK',           url: 'https://info.gtk.kemdikbud.go.id/' },
  { id: '5',  title: 'e-Kinerja',          url: 'https://kinerja.bkn.go.id/' },
  { id: '6',  title: 'PMM',                url: 'https://guru.kemdikbud.go.id/' },
  { id: '7',  title: 'ARKAS',              url: 'https://arkas.kemdikbud.go.id/' },
  { id: '8',  title: 'SRIKANDI',           url: 'https://srikandi.arsip.go.id/' },
  { id: '9',  title: 'Verval PD',          url: 'https://vervalpd.data.kemdikbud.go.id/' },
  { id: '10', title: 'ANBK / TKA',         url: 'https://anbk.kemdikbud.go.id/' },
  { id: '11', title: 'iPresensi',          url: 'https://presensi.kemdikbud.go.id/' },
  { id: '12', title: 'Website Sekolah',    url: 'https://sekolah.data.kemdikbud.go.id/' },
];


// Helper icon untuk portal populer
function renderPortalIcon(title: string, url: string) {
  const t = title.toLowerCase();
  if (t.includes('dapodik') && !t.includes('sp')) {
    return (
      <div className="home__portal-icon" style={{ background: '#fef3c7', color: '#d97706' }}>
        <CheckSquare size={16} strokeWidth={2.4} />
      </div>
    );
  }
  if (t.includes('sp datadik')) {
    return (
      <div className="home__portal-icon" style={{ background: '#e0f2fe', color: '#0284c7' }}>
        <Database size={16} strokeWidth={2.2} />
      </div>
    );
  }
  if (t.includes('manajemen') || t.includes('sekolah data')) {
    return (
      <div className="home__portal-icon" style={{ background: '#f3e8ff', color: '#9333ea' }}>
        <School size={16} strokeWidth={2.2} />
      </div>
    );
  }
  if (t.includes('info gtk') || t.includes('gtk')) {
    return (
      <div className="home__portal-icon" style={{ background: '#e0e7ff', color: '#4f46e5' }}>
        <GraduationCap size={16} strokeWidth={2.2} />
      </div>
    );
  }
  if (t.includes('kinerja')) {
    return (
      <div className="home__portal-icon" style={{ background: '#ecfdf5', color: '#059669' }}>
        <Users size={16} strokeWidth={2.2} />
      </div>
    );
  }
  if (t.includes('pmm') || t.includes('merdeka')) {
    return (
      <div className="home__portal-icon" style={{ background: '#dbeafe', color: '#2563eb' }}>
        <BookOpen size={16} strokeWidth={2.2} />
      </div>
    );
  }
  if (t.includes('arkas')) {
    return (
      <div className="home__portal-icon" style={{ background: '#ccfbf1', color: '#0d9488' }}>
        <Calculator size={16} strokeWidth={2.2} />
      </div>
    );
  }
  if (t.includes('srikandi')) {
    return (
      <div className="home__portal-icon" style={{ background: '#ffedd5', color: '#ea580c' }}>
        <Award size={16} strokeWidth={2.2} />
      </div>
    );
  }
  if (t.includes('verval')) {
    return (
      <div className="home__portal-icon" style={{ background: '#dcfce7', color: '#16a34a' }}>
        <ShieldCheck size={16} strokeWidth={2.2} />
      </div>
    );
  }
  if (t.includes('anbk') || t.includes('tka')) {
    return (
      <div className="home__portal-icon" style={{ background: '#ede9fe', color: '#7c3aed' }}>
        <ClipboardList size={16} strokeWidth={2.2} />
      </div>
    );
  }
  if (t.includes('presensi')) {
    return (
      <div className="home__portal-icon" style={{ background: '#e0f2fe', color: '#0284c7' }}>
        <Clock size={16} strokeWidth={2.2} />
      </div>
    );
  }

  // Favicon otomatis untuk shortcut kustom lainnya
  try {
    const urlObj = new URL(url);
    const domain = urlObj.hostname;
    const faviconSrc = `https://www.google.com/s2/favicons?sz=64&domain=${domain}`;
    return (
      <div className="home__portal-icon" style={{ background: 'var(--bg-surface-2)' }}>
        <img
          src={faviconSrc}
          alt={title}
          className="home__shortcut-favicon"
          onError={(e) => {
            (e.currentTarget as HTMLElement).style.display = 'none';
            const fallback = e.currentTarget.nextElementSibling as HTMLElement;
            if (fallback) fallback.style.display = 'flex';
          }}
        />
        <div className="home__shortcut-fallback-icon" style={{ display: 'none' }}>
          <Globe size={16} strokeWidth={1.8} />
        </div>
      </div>
    );
  } catch {
    return (
      <div className="home__portal-icon" style={{ background: 'var(--bg-surface-2)', color: 'var(--text-muted)' }}>
        <Globe size={16} strokeWidth={1.8} />
      </div>
    );
  }
}

export const HomePage: React.FC = () => {
  const { user, updateUser } = useAuthStore();

  // State shortcuts
  const [shortcuts, setShortcuts] = useState<ShortcutItem[]>([]);

  // Modals state
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showAddShortcut, setShowAddShortcut] = useState(false);
  const [editingShortcut, setEditingShortcut] = useState<ShortcutItem | null>(null);

  // Form profile
  const [nameInput, setNameInput] = useState('');
  const [unitInput, setUnitInput] = useState('');

  // Form add / edit shortcut
  const [shortcutTitle, setShortcutTitle] = useState('');
  const [shortcutUrl, setShortcutUrl] = useState('');
  const [formError, setFormError] = useState('');

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Load shortcuts from storage
  useEffect(() => {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      chrome.storage.local.get([STORAGE_SHORTCUTS_KEY], (res) => {
        if (Array.isArray(res[STORAGE_SHORTCUTS_KEY]) && res[STORAGE_SHORTCUTS_KEY].length > 0) {
          setShortcuts(res[STORAGE_SHORTCUTS_KEY]);
        } else {
          setShortcuts(DEFAULT_SHORTCUTS);
          chrome.storage.local.set({ [STORAGE_SHORTCUTS_KEY]: DEFAULT_SHORTCUTS });
        }
      });
    } else {
      const saved = localStorage.getItem(STORAGE_SHORTCUTS_KEY);
      if (saved) {
        try { setShortcuts(JSON.parse(saved)); } catch { setShortcuts(DEFAULT_SHORTCUTS); }
      } else {
        setShortcuts(DEFAULT_SHORTCUTS);
      }
    }
  }, []);

  const saveShortcutsToStorage = (items: ShortcutItem[]) => {
    setShortcuts(items);
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ [STORAGE_SHORTCUTS_KEY]: items });
    } else {
      localStorage.setItem(STORAGE_SHORTCUTS_KEY, JSON.stringify(items));
    }
  };

  // Open single link
  const openLink = (url: string) => {
    if (typeof chrome !== 'undefined' && chrome.tabs && chrome.tabs.create) {
      chrome.tabs.create({ url, active: true });
    } else {
      window.open(url, '_blank');
    }
  };


  // Eksekusi Javascript Centang Dapodik Otomatis (ExtJS + Checkboxes) di Tab Aktif
  const executeCentangDapodik = async () => {
    try {
      if (typeof chrome === 'undefined' || !chrome.tabs) {
        showToast('Ekstensi tidak mendeteksi tab browser');
        return;
      }
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tab?.id) {
        showToast('Buka tab aplikasi Dapodik terlebih dahulu!');
        return;
      }

      showToast('Memproses checklist di tab Dapodik...');

      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => {
          let c = 0;
          // 1. Eksekusi ExtJS Store (Aplikasi Dapodik)
          if (typeof (window as any).Ext !== 'undefined') {
            try {
              (window as any).Ext.ComponentQuery.query('grid').forEach(function (g: any) {
                const s = g.getStore();
                if (s) {
                  s.each(function (r: any) {
                    for (const p in r.data) {
                      if (r.data[p] === 0 || r.data[p] === false) {
                        r.set(p, 1);
                        r.set(p, true);
                      }
                    }
                  });
                  g.getView().refresh();
                }
              });
            } catch (e) {}
          }

          // 2. Eksekusi Checkbox DOM & ExtJS Checkcolumns
          document.querySelectorAll('.x-grid-checkcolumn, .x-grid-row-checker, input[type="checkbox"], [role="checkbox"]').forEach(function (e) {
            const t = e.closest('td') || e;
            t.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, view: window }));
            t.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true, view: window }));
            t.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
            e.classList.add('x-grid-checkcolumn-checked');
            e.classList.add('x-form-cb-checked');
            if (e.tagName === 'INPUT') (e as HTMLInputElement).checked = true;
            c++;
          });

          alert('Selesai memproses ' + c + ' checklist di aplikasi Dapodik!');
        }
      });
    } catch (err: any) {
      showToast('Gagal: Pastikan tab aplikasi Dapodik sedang aktif.');
    }
  };


  // Profile edit handler
  const handleOpenEditProfile = () => {
    setNameInput(user?.name || 'Operator Sekolah');
    setUnitInput(user?.unitKerja || 'SDN Demo');
    setShowEditProfile(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    updateUser({
      name: nameInput.trim(),
      unitKerja: unitInput.trim(),
    });
    setShowEditProfile(false);
    showToast('Profil berhasil diperbarui!');
  };

  // Add / Edit shortcut handler
  const handleOpenAddShortcut = () => {
    setShortcutTitle('');
    setShortcutUrl('');
    setFormError('');
    setShowAddShortcut(true);
  };

  const handleOpenEditShortcut = (item: ShortcutItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingShortcut(item);
    setShortcutTitle(item.title);
    setShortcutUrl(item.url);
    setFormError('');
  };

  const handleSaveShortcut = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shortcutTitle.trim() || !shortcutUrl.trim()) {
      setFormError('Nama dan URL wajib diisi');
      return;
    }
    let validUrl = shortcutUrl.trim();
    if (!validUrl.startsWith('http://') && !validUrl.startsWith('https://')) {
      validUrl = 'https://' + validUrl;
    }

    if (editingShortcut) {
      // Edit existing
      const updated = shortcuts.map((s) =>
        s.id === editingShortcut.id ? { ...s, title: shortcutTitle.trim(), url: validUrl } : s
      );
      saveShortcutsToStorage(updated);
      setEditingShortcut(null);
      showToast('Shortcut berhasil diedit!');
    } else {
      // Add new
      const newItem: ShortcutItem = {
        id: Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
        title: shortcutTitle.trim(),
        url: validUrl,
      };
      const updated = [...shortcuts, newItem];
      saveShortcutsToStorage(updated);
      setShowAddShortcut(false);
      showToast('Shortcut baru ditambahkan!');
    }

    setShortcutTitle('');
    setShortcutUrl('');
    setFormError('');
  };

  const handleDeleteShortcut = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = shortcuts.filter((s) => s.id !== id);
    saveShortcutsToStorage(updated);
    showToast('Shortcut dihapus');
  };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Selamat Pagi' : hour < 15 ? 'Selamat Siang' : hour < 18 ? 'Selamat Sore' : 'Selamat Malam';
  const displayName = user?.name?.trim() || 'Operator Sekolah';
  const displayUnit = user?.unitKerja?.trim() || 'SDN Demo';

  return (
    <div className="home fade-in">
      {/* ── Hero Greeting & Profile Card ── */}
      <div className="home__hero">
        <div className="home__hero-glow" />
        <button
          className="home__hero-edit-btn"
          onClick={handleOpenEditProfile}
          title="Ubah Nama & Sekolah Anda"
        >
          <Edit2 size={12} strokeWidth={2} />
          <span>Edit Profil</span>
        </button>

        <div className="home__hero-body">
          <div className="home__hero-avatar">
            <span className="home__hero-avatar-text">{displayName.charAt(0).toUpperCase()}</span>
          </div>
          <div className="home__hero-content">
            <div className="home__hero-meta">
              <span className="home__greeting-pill">{greeting}</span>
              {displayUnit && (
                <span className="home__unit-pill">{displayUnit}</span>
              )}
            </div>
            <h2 className="home__name">{displayName}</h2>
            <p className="home__tagline">Semua yang kamu butuhkan, dalam satu ruang.</p>
          </div>
        </div>
      </div>

      {/* ── Shortcut Link Section ── */}
      <div className="home__section-title">
        <span>Shortcut Link</span>
      </div>

      <div className="home__shortcuts-grid">
        {shortcuts.map((item) => (
          <div
            key={item.id}
            className="home__shortcut-card"
            onClick={() => openLink(item.url)}
            title={`Buka ${item.title} (${item.url})`}
          >
            {renderPortalIcon(item.title, item.url)}

            <span className="home__shortcut-label">{item.title}</span>

            <div className="home__shortcut-arrow">
              <ExternalLink size={12} strokeWidth={1.8} />
            </div>

            {/* Hover Actions: Edit & Hapus */}
            <div className="home__shortcut-hover-actions">
              <button
                className="home__shortcut-action-btn edit"
                onClick={(e) => handleOpenEditShortcut(item, e)}
                title="Edit nama atau link shortcut ini"
              >
                <Edit2 size={10} strokeWidth={2.2} />
              </button>
              <button
                className="home__shortcut-action-btn del"
                onClick={(e) => handleDeleteShortcut(item.id, e)}
                title="Hapus shortcut ini"
              >
                <X size={10} strokeWidth={2.5} />
              </button>
            </div>
          </div>
        ))}

        {/* Tombol Tambah Shortcut */}
        <button
          className="home__shortcut-add-card"
          onClick={handleOpenAddShortcut}
          title="Tambah shortcut website baru"
        >
          <Plus size={14} strokeWidth={2.2} />
          <span>Tambah Shortcut</span>
        </button>
      </div>

      {/* ── Centang Tabel Dapodik Card ── */}
      <div className="home__dapodik-card">
        <div className="home__dapodik-info">
          <div className="home__dapodik-icon-wrap">
            <CheckSquare size={18} strokeWidth={2.2} />
          </div>
          <div className="home__dapodik-text">
            <h3>CENTANG TABEL DAPODIK</h3>
            <p>Jalankan script untuk otomatis mencentang semua checklist tabel pada tab Dapodik aktif.</p>
          </div>
        </div>

        {/* Tombol Eksekusi Javascript Centang Otomatis (Ala Bookmarklet) */}
        <button
          className="home__btn-exec-centang"
          onClick={executeCentangDapodik}
          title="Jalankan script untuk otomatis mencentang semua checklist tabel di tab Dapodik aktif"
        >
          <Zap size={14} strokeWidth={2.5} className="home__btn-exec-icon" />
          <span>⚡ Centang Tabel Dapodik</span>
        </button>
      </div>

      {/* ── Footer ── */}
      <p className="home__footer-note">
        ONE SPACE v1.0 · Dibuat untuk Operator Sekolah Indonesia
      </p>

      {/* Toast Notifikasi */}
      {toastMessage && (
        <div className="home__toast">
          {toastMessage}
        </div>
      )}

      {/* ── Modal: Edit Profil Pengguna ── */}
      {showEditProfile && (
        <div className="modal-backdrop" onClick={() => setShowEditProfile(false)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit Profil Operator</h2>
              <button className="close-btn" onClick={() => setShowEditProfile(false)}>×</button>
            </div>
            <form onSubmit={handleSaveProfile}>
              <div className="modal-body">
                <div className="authen__field" style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '6px' }}>
                    Nama Lengkap / Panggilan *
                  </label>
                  <input
                    type="text"
                    required
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="contoh: Said Edy Saputra"
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '8px',
                      border: '1px solid var(--border)',
                      background: 'var(--bg-app)',
                      color: 'var(--text-primary)',
                      fontSize: '0.85rem'
                    }}
                    autoFocus
                  />
                </div>

                <div className="authen__field">
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '6px' }}>
                    Unit Kerja / Nama Sekolah
                  </label>
                  <input
                    type="text"
                    value={unitInput}
                    onChange={(e) => setUnitInput(e.target.value)}
                    placeholder="contoh: SDN 1 Menteng / SMPN 2"
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '8px',
                      border: '1px solid var(--border)',
                      background: 'var(--bg-app)',
                      color: 'var(--text-primary)',
                      fontSize: '0.85rem'
                    }}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-ghost" onClick={() => setShowEditProfile(false)}>
                  Batal
                </button>
                <button type="submit" className="btn-primary">
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Modal: Tambah / Edit Shortcut ── */}
      {(showAddShortcut || editingShortcut !== null) && (
        <div className="modal-backdrop" onClick={() => { setShowAddShortcut(false); setEditingShortcut(null); }}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingShortcut ? 'Edit Shortcut Link' : 'Tambah Shortcut Link'}</h2>
              <button className="close-btn" onClick={() => { setShowAddShortcut(false); setEditingShortcut(null); }}>×</button>
            </div>
            <form onSubmit={handleSaveShortcut}>
              <div className="modal-body">
                <div className="authen__field" style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '6px' }}>
                    Nama Website / Aplikasi *
                  </label>
                  <input
                    type="text"
                    required
                    value={shortcutTitle}
                    onChange={(e) => setShortcutTitle(e.target.value)}
                    placeholder="contoh: Portal BKN / Siakad"
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '8px',
                      border: '1px solid var(--border)',
                      background: 'var(--bg-app)',
                      color: 'var(--text-primary)',
                      fontSize: '0.85rem'
                    }}
                    autoFocus
                  />
                </div>

                <div className="authen__field">
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '6px' }}>
                    URL / Alamat Website *
                  </label>
                  <input
                    type="text"
                    required
                    value={shortcutUrl}
                    onChange={(e) => setShortcutUrl(e.target.value)}
                    placeholder="https://..."
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '8px',
                      border: '1px solid var(--border)',
                      background: 'var(--bg-app)',
                      color: 'var(--text-primary)',
                      fontSize: '0.85rem'
                    }}
                  />
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>
                    Icon akan otomatis menyesuaikan dengan logo website tersebut.
                  </span>
                </div>

                {formError && (
                  <p style={{ color: 'var(--danger)', fontSize: '0.78rem', marginTop: '8px' }}>
                    {formError}
                  </p>
                )}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => { setShowAddShortcut(false); setEditingShortcut(null); }}
                >
                  Batal
                </button>
                <button type="submit" className="btn-primary">
                  {editingShortcut ? 'Simpan Perubahan' : 'Tambah Shortcut'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
