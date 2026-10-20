/**
 * Chrome storage wrapper — falls back to localStorage in dev.
 */

function isChromeExt(): boolean {
  return typeof chrome !== 'undefined' && !!chrome.storage?.local;
}

export async function storageGet<T>(key: string): Promise<T | null> {
  if (isChromeExt()) {
    return new Promise((resolve) => {
      chrome.storage.local.get([key], (res: Record<string, any>) => resolve((res[key] as T) ?? null));
    });
  }
  const raw = localStorage.getItem(key);
  try { return raw ? (JSON.parse(raw) as T) : null; } catch { return null; }
}

export async function storageSet<T>(key: string, value: T): Promise<void> {
  if (isChromeExt()) {
    return new Promise((resolve) => chrome.storage.local.set({ [key]: value }, resolve));
  }
  localStorage.setItem(key, JSON.stringify(value));
}

export async function storageRemove(key: string): Promise<void> {
  if (isChromeExt()) {
    return new Promise((resolve) => chrome.storage.local.remove(key, resolve));
  }
  localStorage.removeItem(key);
}
