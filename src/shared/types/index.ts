// Shared types for ONE SPACE

export type Theme = 'dark' | 'light';

export type ModuleId = 'home' | 'authen' | 'kinerja' | 'snap' | 'settings';

export interface NavItem {
  id: ModuleId;
  label: string;
  iconName: string;
}

// ── Authen / TOTP ──────────────────────────────────────────
export interface TotpAccount {
  id: string;
  name: string;
  issuer: string;
  secret: string;
  algorithm: string;
  digits: number;
  period?: number;
  type: 'TOTP' | 'HOTP';
  counter?: number;
}

// ── Kinerja Flow ──────────────────────────────────────────
export type UserRole = 'user' | 'superadmin';

export interface AuthUser {
  id: string;
  name: string;
  nip: string;
  jabatan: string;
  unitKerja: string;
  role: UserRole;
  email?: string;
}

export interface SessionData {
  user: AuthUser;
  token: string;
  expiresAt: string;
}

export type PeriodeBulan =
  | 'Januari' | 'Februari' | 'Maret' | 'April'
  | 'Mei' | 'Juni' | 'Juli' | 'Agustus'
  | 'September' | 'Oktober' | 'November' | 'Desember';

export interface RhkItem {
  id: string;
  userId: string;
  namaKegiatan: string;
  targetKuantitas: number;
  satuan: string;
  targetKualitas: number;
  targetWaktu: number;
  satuanWaktu: string;
  kategori: string;
  createdAt: string;
}

export interface LaporanItem {
  id: string;
  userId: string;
  rhkId: string;
  bulan: PeriodeBulan;
  tahun: number;
  realisasiKuantitas: number;
  realisasiKualitas: number;
  realisasiWaktu: number;
  keterangan: string;
  status: 'draft' | 'submitted' | 'approved';
  createdAt: string;
  updatedAt: string;
  rhk?: RhkItem;
}
