/**
 * Update Service for ONE SPACE
 * Memungkinkan ekstensi mengecek ketersediaan pembaruan dari URL eksternal (GitHub Releases / version.json)
 */

export interface UpdateInfo {
  version: string;
  releaseDate?: string;
  downloadUrl: string;
  changelog: string[];
  instructions?: string;
  critical?: boolean;
}

export interface UpdateConfig {
  updateUrl: string;
  autoCheck: boolean;
  lastCheckedTime?: number;
  dismissedVersion?: string;
}

export interface CheckUpdateResult {
  updateAvailable: boolean;
  currentVersion: string;
  latestVersion: string;
  info: UpdateInfo | null;
  error?: string;
}

export const STORAGE_UPDATE_CONFIG_KEY = 'onespace_update_config_v1';
export const DEFAULT_UPDATE_URL = 'https://raw.githubusercontent.com/Dudud96/one-space/main/version.json';

/**
 * Mendapatkan versi ekstensi yang sedang aktif
 */
export function getCurrentVersion(): string {
  if (typeof chrome !== 'undefined' && chrome.runtime?.getManifest) {
    try {
      const manifest = chrome.runtime.getManifest();
      if (manifest?.version) return manifest.version;
    } catch {
      // ignore
    }
  }
  return '1.0.0';
}

/**
 * Membandingkan 2 string versi semver (misal "1.0.1" vs "1.0.0")
 * Return: 1 jika v1 > v2, -1 jika v1 < v2, 0 jika sama
 */
export function compareVersions(v1: string, v2: string): number {
  const clean1 = (v1 || '').trim().replace(/^v/i, '');
  const clean2 = (v2 || '').trim().replace(/^v/i, '');

  const parts1 = clean1.split('.').map((n) => parseInt(n, 10) || 0);
  const parts2 = clean2.split('.').map((n) => parseInt(n, 10) || 0);

  const len = Math.max(parts1.length, parts2.length);
  for (let i = 0; i < len; i++) {
    const num1 = parts1[i] ?? 0;
    const num2 = parts2[i] ?? 0;
    if (num1 > num2) return 1;
    if (num1 < num2) return -1;
  }
  return 0;
}

/**
 * Ambil konfigurasi update dari storage
 */
export async function getUpdateConfig(): Promise<UpdateConfig> {
  const defaultConfig: UpdateConfig = {
    updateUrl: DEFAULT_UPDATE_URL,
    autoCheck: true,
  };

  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    return new Promise((resolve) => {
      chrome.storage.local.get([STORAGE_UPDATE_CONFIG_KEY], (res) => {
        if (res && res[STORAGE_UPDATE_CONFIG_KEY]) {
          resolve({ ...defaultConfig, ...res[STORAGE_UPDATE_CONFIG_KEY] });
        } else {
          resolve(defaultConfig);
        }
      });
    });
  } else {
    try {
      const raw = localStorage.getItem(STORAGE_UPDATE_CONFIG_KEY);
      if (raw) return { ...defaultConfig, ...JSON.parse(raw) };
    } catch {
      // ignore
    }
    return defaultConfig;
  }
}

/**
 * Simpan konfigurasi update ke storage
 */
export async function saveUpdateConfig(config: Partial<UpdateConfig>): Promise<void> {
  const current = await getUpdateConfig();
  const updated = { ...current, ...config };

  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    return new Promise((resolve) => {
      chrome.storage.local.set({ [STORAGE_UPDATE_CONFIG_KEY]: updated }, () => resolve());
    });
  } else {
    localStorage.setItem(STORAGE_UPDATE_CONFIG_KEY, JSON.stringify(updated));
  }
}

/**
 * Parsing response baik dari file version.json standar maupun GitHub Releases API
 */
function parseUpdatePayload(data: any): UpdateInfo {
  // 1. Cek apakah format GitHub Releases API
  if (data && data.tag_name && Array.isArray(data.assets)) {
    const version = String(data.tag_name).replace(/^v/i, '');
    let downloadUrl = data.html_url;

    // Cari file zip di release assets jika ada
    const zipAsset = data.assets.find((a: any) =>
      typeof a.name === 'string' && a.name.toLowerCase().endsWith('.zip')
    );
    if (zipAsset && zipAsset.browser_download_url) {
      downloadUrl = zipAsset.browser_download_url;
    } else if (data.zipball_url) {
      downloadUrl = data.zipball_url;
    }

    // Ubah body markdown jadi list changelog baris per baris
    const changelog = (data.body || '')
      .split('\n')
      .map((s: string) => s.replace(/^[-*#]\s*/, '').trim())
      .filter((s: string) => s.length > 0);

    return {
      version,
      releaseDate: data.published_at ? data.published_at.substring(0, 10) : undefined,
      downloadUrl,
      changelog: changelog.length > 0 ? changelog : ['Pembaruan rilis terbaru tersedia.'],
      instructions: 'Ekstrak file ZIP dan timpa folder lama, lalu klik tombol Reload di chrome://extensions',
    };
  }

  // 2. Format version.json kustom
  const changelog = Array.isArray(data.changelog)
    ? data.changelog
    : typeof data.changelog === 'string'
    ? [data.changelog]
    : ['Perbaikan performa dan pembaruan fitur'];

  return {
    version: String(data.version || '').replace(/^v/i, ''),
    releaseDate: data.releaseDate,
    downloadUrl: data.downloadUrl || 'https://github.com',
    changelog,
    instructions: data.instructions || 'Ekstrak file ZIP dan timpa folder lama, lalu klik tombol Reload di chrome://extensions',
    critical: Boolean(data.critical),
  };
}

/**
 * Eksekusi pengecekan pembaruan
 */
export async function checkForUpdate(isManual = false): Promise<CheckUpdateResult> {
  const currentVersion = getCurrentVersion();
  const config = await getUpdateConfig();
  const url = config.updateUrl || DEFAULT_UPDATE_URL;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
      cache: 'no-cache',
    });
    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: Gagal memuat data versi (${res.statusText})`);
    }

    const json = await res.json();
    const info = parseUpdatePayload(json);

    // Simpan timestamp pengecekan
    await saveUpdateConfig({ lastCheckedTime: Date.now() });

    const isNewer = compareVersions(info.version, currentVersion) > 0;

    // Jika bukan manual dan versi sudah di-dismiss user, jangan paksa anggap baru
    const wasDismissed = !isManual && config.dismissedVersion === info.version;
    const updateAvailable = isNewer && !wasDismissed;

    return {
      updateAvailable,
      currentVersion,
      latestVersion: info.version,
      info,
    };
  } catch (err: any) {
    return {
      updateAvailable: false,
      currentVersion,
      latestVersion: currentVersion,
      info: null,
      error: err?.message || 'Gagal terhubung ke server update',
    };
  }
}

/**
 * Tandai versi ini di-dismiss agar banner tidak mengganggu lagi sampai ada versi berikutnya
 */
export async function dismissVersion(version: string): Promise<void> {
  await saveUpdateConfig({ dismissedVersion: version });
}

/**
 * Helper untuk membuka halaman chrome://extensions
 */
export function openExtensionsPage(): void {
  if (typeof chrome !== 'undefined' && chrome.tabs && chrome.tabs.create) {
    chrome.tabs.create({ url: 'chrome://extensions' });
  } else {
    window.open('chrome://extensions', '_blank');
  }
}
