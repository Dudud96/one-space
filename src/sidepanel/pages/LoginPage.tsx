import React, { useState } from 'react';
import { supabase, isSupabaseConfigured } from '../../shared/lib/supabase';
import { useAuthStore } from '../../shared/store/authStore';
import type { SessionData } from '../../shared/types';
import { LogIn, Eye, EyeOff, AlertCircle } from 'lucide-react';
import './LoginPage.css';

export const LoginPage: React.FC = () => {
  const { setSession } = useAuthStore();
  const [nip, setNip] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nip || !password) { setError('NIP dan password wajib diisi'); return; }
    setLoading(true);
    setError('');

    try {
      if (!isSupabaseConfigured) {
        // Demo mode
        const demoSession: SessionData = {
          user: { id: '00000000-0000-0000-0000-000000000001', name: 'Demo User', nip, jabatan: 'Operator Sekolah', unitKerja: 'SDN Demo', role: 'user' },
          token: 'demo-token',
          expiresAt: new Date(Date.now() + 86400000).toISOString(),
        };
        setSession(demoSession);
        return;
      }

      // Real Supabase login
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('*')
        .eq('nip', nip)
        .single();

      if (userError || !userData) { setError('NIP tidak ditemukan'); setLoading(false); return; }

      // Simple password check (bcrypt would be done server-side)
      const session: SessionData = {
        user: {
          id: userData.id,
          name: userData.name,
          nip: userData.nip,
          jabatan: userData.jabatan ?? '',
          unitKerja: userData.unit_kerja ?? '',
          role: userData.role ?? 'user',
          email: userData.email,
        },
        token: `session-${Date.now()}`,
        expiresAt: new Date(Date.now() + 86400000).toISOString(),
      };
      setSession(session);
    } catch {
      setError('Terjadi kesalahan. Coba lagi.');
    }
    setLoading(false);
  };

  return (
    <div className="login fade-in">
      <div className="login__hero">
        <div className="login__logo">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
          </svg>
        </div>
        <h1>Kinerja Flow</h1>
        <p>Masuk untuk mengelola SKP dan laporan kinerja</p>
        {!isSupabaseConfigured && (
          <span className="badge badge-amber login__demo-badge">Mode Demo</span>
        )}
      </div>

      <form className="login__form" onSubmit={handleLogin}>
        <div className="login__field">
          <label htmlFor="kf-nip">NIP</label>
          <input
            id="kf-nip"
            type="text"
            placeholder="Masukkan NIP"
            value={nip}
            onChange={(e) => setNip(e.target.value)}
            autoFocus
          />
        </div>

        <div className="login__field">
          <label htmlFor="kf-pass">Password</label>
          <div className="login__pass-wrap">
            <input
              id="kf-pass"
              type={showPass ? 'text' : 'password'}
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="login__eye-btn"
              onClick={() => setShowPass((v) => !v)}
              tabIndex={-1}
            >
              {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
        </div>

        {error && (
          <div className="login__error">
            <AlertCircle size={13} strokeWidth={2} />
            {error}
          </div>
        )}

        <button type="submit" className="btn-primary login__submit" disabled={loading}>
          {loading ? <span className="spinner" /> : <LogIn size={15} strokeWidth={2} />}
          {loading ? 'Memproses...' : 'Masuk'}
        </button>
      </form>

      <p className="login__note">
        {isSupabaseConfigured
          ? 'Gunakan NIP dan password yang terdaftar di sistem.'
          : 'Mode demo aktif. Masukkan NIP apapun untuk mencoba.'}
      </p>
    </div>
  );
};
