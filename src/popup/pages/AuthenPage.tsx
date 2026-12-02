import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  Search, Download, Upload, Copy, Trash2, Plus, X,
  ShieldCheck, FileText, Check, ArrowDownToLine,
  ScanLine, QrCode, Image as ImageIcon, Zap
} from 'lucide-react';
import { storageGet, storageSet } from '../../shared/lib/storage';
import {
  captureAndScanActiveTab,
  scanQrFromImageSource,
  parseAnyQrText
} from '../../shared/lib/qrScanner';
import type { TotpAccount } from '../../shared/types';
import './AuthenPage.css';

const STORAGE_KEY = 'authenticator_accounts_v1';

// ── TOTP helpers ────────────────────────────────────────────────────────────

function base32Decode(s: string): Uint8Array {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const clean = s.toUpperCase().replace(/=+$/, '').replace(/\s/g, '');
  let bits = 0, val = 0;
  const out: number[] = [];
  for (const c of clean) {
    const idx = alphabet.indexOf(c);
    if (idx === -1) continue;
    val = (val << 5) | idx;
    bits += 5;
    if (bits >= 8) { bits -= 8; out.push((val >> bits) & 0xff); }
  }
  return new Uint8Array(out);
}

async function generateTotp(account: TotpAccount): Promise<string> {
  const secretBytes = base32Decode(account.secret);
  const period = account.period ?? 30;
  const digits = account.digits ?? 6;
  const algoMap: Record<string, string> = { 'SHA-1': 'SHA-1', 'SHA-256': 'SHA-256', 'SHA-512': 'SHA-512' };
  const algorithm = algoMap[account.algorithm] ?? 'SHA-1';
  const counter = Math.floor(Date.now() / 1000 / period);
  const counterBytes = new Uint8Array(8);
  let c = counter;
  for (let i = 7; i >= 0; i--) { counterBytes[i] = c & 0xff; c = Math.floor(c / 256); }
  const key = await crypto.subtle.importKey(
    'raw',
    secretBytes as unknown as BufferSource,
    { name: 'HMAC', hash: { name: algorithm } },
    false,
    ['sign']
  );
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, counterBytes as unknown as BufferSource));
  const offset = sig[sig.length - 1] & 0x0f;
  const binary = ((sig[offset] & 0x7f) << 24) | ((sig[offset + 1] & 0xff) << 16) | ((sig[offset + 2] & 0xff) << 8) | (sig[offset + 3] & 0xff);
  return (binary % Math.pow(10, digits)).toString().padStart(digits, '0');
}

function secondsRemaining(period = 30): number {
  return period - (Math.floor(Date.now() / 1000) % period);
}

function generateId(): string {
  return Date.now().toString(36) + '-' + Math.random().toString(36).substring(2, 10);
}

function formatCode(code: string): string {
  const mid = Math.ceil(code.length / 2);
  return code.substring(0, mid) + ' ' + code.substring(mid);
}

// ── Main Component ──────────────────────────────────────────────────────────

export const AuthenPage: React.FC = () => {
  const [accounts, setAccounts] = useState<TotpAccount[]>([]);
  const [codes, setCodes] = useState<Record<string, string>>({});
  const [remaining, setRemaining] = useState(secondsRemaining());
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showBackupModal, setShowBackupModal] = useState(false);
  const [showScanModal, setShowScanModal] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [pasteJsonText, setPasteJsonText] = useState('');
  const [showPasteModal, setShowPasteModal] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
  const backupInputRef = useRef<HTMLInputElement>(null);
  const qrFileInputRef = useRef<HTMLInputElement>(null);

  const triggerDatadikAssistant = async () => {
    try {
      if (typeof chrome === 'undefined' || !chrome.tabs) {
        showToast('Ekstensi tidak mendeteksi tab browser', 'error');
        return;
      }
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tab?.id) {
        showToast('Tab browser aktif tidak ditemukan', 'error');
        return;
      }
      showToast('Menjalankan 2FA Datadik di tab aktif...');

      // 1. Coba kirim pesan ke content script jika sudah aktif
      chrome.tabs.sendMessage(tab.id, { action: 'TRIGGER_DATADIK_2FA' }, async (resp) => {
        if (!chrome.runtime.lastError && resp?.success) {
          showToast('Asisten 2FA Datadik berhasil dibuka!');
          return;
        }

        // 2. Eksekusi logika bookmarklet langsung ke tab aktif
        try {
          await chrome.scripting.executeScript({
            target: { tabId: tab.id! },
            func: () => {
              function base32Decode(s: string): Uint8Array {
                const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
                const clean = s.toUpperCase().replace(/=+$/, '').replace(/\s/g, '');
                let bits = 0, val = 0;
                const out: number[] = [];
                for (const c of clean) {
                  const idx = alphabet.indexOf(c);
                  if (idx === -1) continue;
                  val = (val << 5) | idx;
                  bits += 5;
                  if (bits >= 8) { bits -= 8; out.push((val >> bits) & 0xff); }
                }
                return new Uint8Array(out);
              }

              async function generateTotp(secret: string, digits = 6, period = 30): Promise<string> {
                const secretBytes = base32Decode(secret);
                const counter = Math.floor(Date.now() / 1000 / period);
                const counterBytes = new Uint8Array(8);
                let c = counter;
                for (let i = 7; i >= 0; i--) { counterBytes[i] = c & 0xff; c = Math.floor(c / 256); }
                const key = await crypto.subtle.importKey(
                  'raw',
                  secretBytes as unknown as BufferSource,
                  { name: 'HMAC', hash: { name: 'SHA-1' } },
                  false,
                  ['sign']
                );
                const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, counterBytes as unknown as BufferSource));
                const offset = sig[sig.length - 1] & 0x0f;
                const binary = ((sig[offset] & 0x7f) << 24) | ((sig[offset + 1] & 0xff) << 16) | ((sig[offset + 2] & 0xff) << 8) | (sig[offset + 3] & 0xff);
                return (binary % Math.pow(10, digits)).toString().padStart(digits, '0');
              }

              async function doExec() {
                const dlgPeran = document.getElementById('dlgPeran') as HTMLElement | null;
                if (dlgPeran) {
                  dlgPeran.style.setProperty('visibility', 'visible', 'important');
                  if (dlgPeran.style.display === 'none' || window.getComputedStyle(dlgPeran).display === 'none') {
                    dlgPeran.style.setProperty('display', 'block', 'important');
                  }
                  dlgPeran.style.setProperty('opacity', '1', 'important');
                  dlgPeran.style.setProperty('z-index', '10000', 'important');
                  dlgPeran.removeAttribute('hidden');
                  return;
                }

                const html = document.documentElement.outerHTML;
                const url = window.location.href;
                let spMode = false;
                let usrid = '';
                let appid = '';
                let urix = '';

                if (html.includes('verifikasi2fa') || url.includes('verifikasi2fa')) {
                  spMode = true;
                  try {
                    const src = html.includes('verifikasi2fa/') ? html : url;
                    const part = src.split('verifikasi2fa/')[1];
                    if (part) {
                      usrid = part.split('?')[0].split('"')[0].split("'")[0];
                      const aMatch = part.match(/a=([^"'&\s>]+)/);
                      if (aMatch) appid = aMatch[1];
                    }
                  } catch {}

                  if (!appid) {
                    if (html.includes('uri_extra')) {
                      try {
                        const match = html.split('let uri_extra')[1]?.split('aid')[1]?.split(/['"]/)[1];
                        appid = match || '4031c604-124c-4057-8631-99e0152c4c70';
                      } catch { appid = '4031c604-124c-4057-8631-99e0152c4c70'; }
                    } else {
                      appid = '4031c604-124c-4057-8631-99e0152c4c70';
                    }
                  }

                  if (appid === 'a279dc4c-00c0-4c01-867f-981bbaf28e88') {
                    try {
                      const extraMatch = html.match(/let\s+uri_extra\s*=\s*['"]([^'"]+)['"]/);
                      if (extraMatch) urix = extraMatch[1];
                    } catch {}
                  }
                }

                let secret = 'KRSWW3TPINSXEZDBOMXGG33N';

                if (usrid) {
                  try {
                    const resp = await fetch(`/pair2fa/${usrid}`, {
                      credentials: 'same-origin',
                      headers: { 'Accept': 'application/json, text/javascript, */*; q=0.01', 'X-Requested-With': 'XMLHttpRequest' }
                    });
                    if (resp.ok) {
                      const data = await resp.json();
                      if (data?.paircode) secret = data.paircode;
                    }
                  } catch {}
                }

                const code = await generateTotp(secret);

                // If spMode: kirim POST
                if (spMode && usrid) {
                  const formData = new URLSearchParams();
                  formData.append('kdtfa', code);
                  const resp = await fetch(`/verifikasi2fa/${usrid}?a=${appid}`, {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                      'X-Requested-With': 'XMLHttpRequest'
                    },
                    body: formData.toString()
                  });
                  const resJson = await resp.json().catch(() => ({}));
                  if (resJson?.redirect_uri) {
                    window.location.href = resJson.redirect_uri + urix;
                    return;
                  }
                }

                // Fallback input totp_code
                const input = document.getElementById('totp_code') as HTMLInputElement ||
                  document.querySelector('input[name*="totp" i], input[name*="kdtfa" i], input[name*="code" i]');
                if (input) {
                  input.value = code;
                  input.dispatchEvent(new Event('input', { bubbles: true }));
                  input.dispatchEvent(new Event('change', { bubbles: true }));
                }

                const submitBtn = (document.getElementsByClassName('btn btn-success mt-3 text-center')[0] ||
                  document.querySelector('button[type="submit"]')) as HTMLElement;
                if (submitBtn) {
                  submitBtn.click();
                }
              }

              doExec();
            }
          });
          showToast('2FA Datadik berhasil dieksekusi di tab aktif!');
        } catch {
          showToast('Buka tab portal login Datadik terlebih dahulu', 'error');
        }
      });
    } catch {
      showToast('Gagal memicu 2FA di tab aktif', 'error');
    }
  };

  // Load accounts
  const loadAccounts = useCallback(async () => {
    const list = await storageGet<TotpAccount[]>(STORAGE_KEY);
    setAccounts(list ?? []);
  }, []);

  // Refresh all codes
  const refreshCodes = useCallback(async (list: TotpAccount[]) => {
    const results: Record<string, string> = {};
    await Promise.all(
      list.map(async (acc) => {
        try { results[acc.id] = await generateTotp(acc); }
        catch { results[acc.id] = '------'; }
      })
    );
    setCodes(results);
  }, []);

  useEffect(() => { loadAccounts(); }, [loadAccounts]);

  useEffect(() => {
    if (accounts.length > 0) refreshCodes(accounts);
  }, [accounts, refreshCodes]);

  // Countdown timer
  useEffect(() => {
    const tick = () => {
      const r = secondsRemaining();
      setRemaining(r);
      if (r === 30) refreshCodes(accounts);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [accounts, refreshCodes]);

  const showToast = (msg: string, type: 'success' | 'error' = 'success', duration = 3000) => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), duration);
  };

  // ── Add Accounts with Duplicate Checking ──────────────────────────────────
  const addScannedAccounts = useCallback(async (newAccounts: TotpAccount[], sourceLabel = 'Layar'): Promise<number> => {
    if (!newAccounts || newAccounts.length === 0) return 0;
    const existing = await storageGet<TotpAccount[]>(STORAGE_KEY) || [];
    let addedCount = 0;
    const addedNames: string[] = [];

    for (const item of newAccounts) {
      if (!item.secret) continue;
      const cleanSecret = item.secret.toUpperCase().replace(/\s/g, '');
      const isDup = existing.some(
        (e) => e.secret.toUpperCase().replace(/\s/g, '') === cleanSecret && e.name === item.name
      );
      if (!isDup) {
        const newAcc: TotpAccount = {
          id: item.id || generateId(),
          name: item.name || 'Akun Baru',
          issuer: item.issuer || '',
          secret: cleanSecret,
          algorithm: item.algorithm || 'SHA-1',
          digits: item.digits || 6,
          period: item.period || 30,
          type: item.type || 'TOTP',
        };
        existing.push(newAcc);
        addedCount++;
        addedNames.push(newAcc.issuer ? `${newAcc.issuer} (${newAcc.name})` : newAcc.name);
      }
    }

    if (addedCount > 0) {
      await storageSet(STORAGE_KEY, existing);
      setAccounts(existing);
      refreshCodes(existing);
      const summary = addedNames.length <= 2 
        ? addedNames.join(', ')
        : `${addedNames.slice(0, 2).join(', ')} +${addedNames.length - 2} lainnya`;
      showToast(`Berhasil! ${addedCount} akun ditambahkan dari ${sourceLabel}: ${summary}`, 'success', 4000);
      setShowScanModal(false);
      setShowAddModal(false);
    } else {
      showToast('Akun dari QR code ini sudah ada di daftar ONE SPACE.', 'error', 3000);
    }

    return addedCount;
  }, [refreshCodes]);

  // ── Scan Visible Browser Tab Screen ───────────────────────────────────────
  const handleScanScreen = async () => {
    setIsScanning(true);
    try {
      showToast('Sedang memindai QR code di layar browser...');
      const result = await captureAndScanActiveTab();
      if (result.accounts && result.accounts.length > 0) {
        await addScannedAccounts(result.accounts, 'Layar Browser');
      }
    } catch (err: any) {
      console.warn('Scan screen error:', err);
      showToast(err.message || 'QR Code tidak terdeteksi pada layar tab aktif', 'error', 3500);
      setShowScanModal(true);
    } finally {
      setIsScanning(false);
    }
  };

  // ── Scan from Image File ──────────────────────────────────────────────────
  const handleScanImageFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsScanning(true);
    try {
      showToast('Sedang membaca QR code dari gambar...');
      const result = await scanQrFromImageSource(file);
      await addScannedAccounts(result.accounts, 'File Gambar');
    } catch (err: any) {
      showToast(err.message || 'Gagal memindai QR code dari file gambar', 'error', 3500);
    } finally {
      setIsScanning(false);
      if (qrFileInputRef.current) qrFileInputRef.current.value = '';
    }
  };

  // ── Global Paste Listener (Win + Shift + S snippet paste support) ─────────
  useEffect(() => {
    const handlePaste = async (e: ClipboardEvent) => {
      const activeEl = document.activeElement as HTMLElement | null;
      if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA')) {
        return;
      }

      // Check image in clipboard
      const items = e.clipboardData?.items;
      if (items) {
        for (let i = 0; i < items.length; i++) {
          if (items[i].type.startsWith('image/')) {
            const file = items[i].getAsFile();
            if (file) {
              e.preventDefault();
              setIsScanning(true);
              try {
                showToast('Membaca QR Code dari clipboard...');
                const result = await scanQrFromImageSource(file);
                await addScannedAccounts(result.accounts, 'Screenshot Layar');
              } catch (err: any) {
                showToast(err.message || 'QR Code tidak ditemukan di clipboard', 'error', 3000);
              } finally {
                setIsScanning(false);
              }
              return;
            }
          }
        }
      }

      // Check migration or otpauth URL string in clipboard
      const text = e.clipboardData?.getData('text')?.trim();
      if (text && (text.startsWith('otpauth-migration://') || text.startsWith('otpauth://'))) {
        e.preventDefault();
        try {
          const parsed = parseAnyQrText(text);
          if (parsed && parsed.length > 0) {
            await addScannedAccounts(parsed, 'Clipboard');
          }
        } catch (err: any) {
          showToast(err.message || 'Format URI 2FA tidak valid', 'error', 3000);
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [addScannedAccounts]);

  const copyAndPasteCode = async (id: string, code: string) => {
    const rawCode = code.replace(/\s/g, '');
    try {
      await navigator.clipboard.writeText(rawCode);
      setCopiedId(id);

      let isPasted = false;
      if (typeof chrome !== 'undefined' && chrome.tabs && chrome.scripting) {
        try {
          const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
          if (tab?.id && tab.url && !tab.url.startsWith('chrome://') && !tab.url.startsWith('edge://')) {
            const results = await chrome.scripting.executeScript({
              target: { tabId: tab.id },
              func: (otp: string) => {
                function triggerEvents(element: HTMLInputElement, val: string) {
                  element.focus();
                  const prototype = Object.getPrototypeOf(element);
                  const descriptor = Object.getOwnPropertyDescriptor(prototype, 'value');
                  if (descriptor && descriptor.set) {
                    descriptor.set.call(element, val);
                  } else {
                    element.value = val;
                  }
                  element.dispatchEvent(new Event('input', { bubbles: true, cancelable: true }));
                  element.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
                  element.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: val.slice(-1) }));
                }

                async function attemptAutoSubmit(targetInput: HTMLInputElement) {
                  await new Promise((resolve) => setTimeout(resolve, 150));
                  try {
                    const form = targetInput.closest('form');
                    const submitKeywords = ['masuk', 'login', 'verifikasi', 'verify', 'submit', 'lanjutkan', 'continue', 'konfirmasi', 'confirm'];
                    let submitBtn: HTMLElement | null = null;
                    if (form) {
                      submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
                      if (!submitBtn) {
                        const buttons = Array.from(form.querySelectorAll<HTMLElement>('button, [role="button"], input[type="button"], a.btn, a.button'));
                        submitBtn = buttons.find((b) => {
                          const text = (b.textContent || (b as HTMLInputElement).value || '').trim().toLowerCase();
                          return submitKeywords.some((kw) => text.includes(kw));
                        }) || null;
                      }
                    }
                    if (!submitBtn) {
                      const container = targetInput.closest('div[class*="form" i], div[class*="modal" i], div[class*="dialog" i], main, section') || document.body;
                      const candidateButtons = Array.from(container.querySelectorAll<HTMLElement>('button, input[type="submit"], input[type="button"], [role="button"]'));
                      submitBtn = candidateButtons.find((b) => {
                        if ((b as any).disabled || b.offsetParent === null) return false;
                        if ((b as HTMLInputElement).type === 'submit') return true;
                        const text = (b.textContent || (b as HTMLInputElement).value || '').trim().toLowerCase();
                        return submitKeywords.some((kw) => text.includes(kw));
                      }) || null;
                    }

                    if (submitBtn && typeof submitBtn.click === 'function') {
                      submitBtn.click();
                      return;
                    }

                    if (form && typeof (form as any).requestSubmit === 'function') {
                      try { (form as any).requestSubmit(); return; } catch {}
                    }

                    ['keydown', 'keypress', 'keyup'].forEach((type) => {
                      targetInput.dispatchEvent(new KeyboardEvent(type, { bubbles: true, cancelable: true, key: 'Enter', code: 'Enter', keyCode: 13, which: 13 }));
                    });
                  } catch {}
                }

                // 1. Check focused input
                const active = document.activeElement as HTMLInputElement | null;
                if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA') && !['submit', 'button', 'checkbox', 'radio', 'hidden'].includes(active.type)) {
                  triggerEvents(active, otp);
                  attemptAutoSubmit(active);
                  return true;
                }

                // 2. Check 6-box separate inputs
                const allInputs = Array.from(document.querySelectorAll<HTMLInputElement>('input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([disabled])'));
                const singleCharInputs = allInputs.filter((inp) => inp.maxLength === 1 || (inp.size === 1 && inp.type !== 'checkbox') || (inp.className && inp.className.toLowerCase().includes('otp')) || inp.getAttribute('data-index') !== null);
                if (singleCharInputs.length >= 6 && otp.length >= 6) {
                  for (let i = 0; i < 6; i++) {
                    triggerEvents(singleCharInputs[i], otp[i]);
                  }
                  const lastInput = singleCharInputs[5];
                  lastInput.focus();
                  attemptAutoSubmit(lastInput);
                  return true;
                }

                // 3. Search for OTP / 2FA specific fields
                const selectors = [
                  'input[autocomplete="one-time-code"]',
                  'input[name*="otp" i]',
                  'input[name*="totp" i]',
                  'input[name*="code" i]',
                  'input[name*="2fa" i]',
                  'input[name*="token" i]',
                  'input[id*="otp" i]',
                  'input[id*="totp" i]',
                  'input[id*="code" i]',
                  'input[id*="2fa" i]',
                  'input[id*="token" i]',
                  'input[placeholder*="otp" i]',
                  'input[placeholder*="kode" i]',
                  'input[placeholder*="token" i]',
                  'input[type="tel"]',
                  'input[type="number"]',
                  'input[type="text"]'
                ];

                for (const selector of selectors) {
                  const target = document.querySelector<HTMLInputElement>(selector);
                  if (target && target.offsetParent !== null && !target.disabled && target.type !== 'hidden') {
                    triggerEvents(target, otp);
                    attemptAutoSubmit(target);
                    return true;
                  }
                }
                return false;
              },
              args: [rawCode]
            });
            if (results && results[0] && results[0].result) {
              isPasted = true;
            }
          }
        } catch {}
      }

      if (isPasted) {
        showToast('Kode disalin & ditempel otomatis!');
      } else {
        showToast('Kode disalin ke clipboard!');
      }

      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      showToast('Gagal menyalin kode', 'error');
    }
  };

  const deleteAccount = async (id: string) => {
    const updated = accounts.filter((a) => a.id !== id);
    await storageSet(STORAGE_KEY, updated);
    setAccounts(updated);
    showToast('Akun dihapus');
  };

  const exportBackup = async () => {
    const data = JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), accounts }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `authenticator-backup-${new Date().toLocaleDateString('id-ID').replace(/\//g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup didownload!');
  };

  const processImportData = async (rawJson: string) => {
    try {
      const data = JSON.parse(rawJson);
      const list: TotpAccount[] = Array.isArray(data) ? data : (data.accounts || []);
      if (!Array.isArray(list) || list.length === 0) {
        showToast('Tidak ada data akun dalam file JSON', 'error');
        return;
      }

      const existing = [...accounts];
      let added = 0;
      for (const item of list) {
        if (!item.secret) continue;
        const dup = existing.some((e) => e.secret.toUpperCase() === item.secret.toUpperCase() && e.name === item.name);
        if (!dup) {
          existing.push({
            id: item.id || generateId(),
            name: item.name || 'Akun',
            issuer: item.issuer || '',
            secret: item.secret.toUpperCase().replace(/\s/g, ''),
            algorithm: item.algorithm || 'SHA-1',
            digits: Number(item.digits) || 6,
            period: Number(item.period) || 30,
            type: item.type || 'TOTP'
          });
          added++;
        }
      }

      await storageSet(STORAGE_KEY, existing);
      setAccounts(existing);
      showToast(`${added} akun berhasil dimasukkan ke ONE SPACE!`);
      setShowBackupModal(false);
      setShowPasteModal(false);
      setPasteJsonText('');
    } catch {
      showToast('Format JSON tidak valid', 'error');
    }
  };

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      await processImportData(text);
    } catch {
      showToast('Gagal membaca file', 'error');
    }
    if (backupInputRef.current) backupInputRef.current.value = '';
  };

  const filtered = accounts.filter(
    (a) =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.issuer.toLowerCase().includes(search.toLowerCase())
  );

  const urgentColor = remaining <= 7 ? '#ef4444' : remaining <= 15 ? '#f59e0b' : '#38bdf8';
  const circleRadius = 9;
  const circleCircumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circleCircumference * (1 - remaining / 30);

  return (
    <div className="authen fade-in">
      {/* ── Toolbar ── */}
      <div className="authen__toolbar">
        <div className="authen__search">
          <Search size={14} strokeWidth={2} className="authen__search-icon" />
          <input
            type="text"
            placeholder="Cari akun atau issuer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="authen__search-clear" onClick={() => setSearch('')}>
              <X size={12} />
            </button>
          )}
        </div>

        <div className="authen__toolbar-actions">
          <button
            className="authen__btn-scan"
            onClick={handleScanScreen}
            disabled={isScanning}
            title="Scan QR Code Google Authenticator di layar tab browser aktif"
          >
            {isScanning ? (
              <span className="spinner-sm" />
            ) : (
              <ScanLine size={15} strokeWidth={2} />
            )}
            <span>{isScanning ? 'Memindai...' : 'Scan Layar'}</span>
          </button>

          <button
            className="icon-btn authen__btn-scan-more"
            onClick={() => setShowScanModal(true)}
            title="Pilihan scan: Upload gambar QR / Tips Snipping Tool"
          >
            <QrCode size={15} strokeWidth={1.8} />
          </button>

          <button
            className="icon-btn authen__btn-import"
            onClick={() => setShowBackupModal(true)}
            title="Impor Data dari Authen Calon Naga"
          >
            <ArrowDownToLine size={15} strokeWidth={1.8} />
          </button>

          <button
            className="icon-btn authen__btn-add"
            onClick={() => setShowAddModal(true)}
            title="Tambah Akun Manual"
          >
            <Plus size={16} strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Hidden file inputs */}
      <input
        ref={backupInputRef}
        type="file"
        accept=".json"
        hidden
        onChange={handleFileImport}
      />
      <input
        ref={qrFileInputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleScanImageFile}
      />

      {/* ── Tombol Eksekusi 2FA Datadik ── */}
      {!search && (
        <div className="authen__bookmarklet-box">
          <button
            className="authen__btn-bookmarklet"
            onClick={triggerDatadikAssistant}
            title="Klik saat di halaman login 2FA Datadik untuk eksekusi otomatis & buka QR"
          >
            <Zap size={15} strokeWidth={2.5} className="authen__btn-bookmarklet-icon" />
            <span>2FA & Auto Login Datadik</span>
          </button>
        </div>
      )}

      {/* ── Account List ── */}
      <div className="authen__list">
        {filtered.length === 0 ? (
          <div className="empty-state authen__empty-box">
            <ShieldCheck size={40} strokeWidth={1.3} className="authen__empty-icon" />
            <h3>{search ? 'Akun Tidak Ditemukan' : 'Belum Ada Akun di ONE SPACE'}</h3>
            <p>
              {search
                ? 'Coba kata kunci pencarian yang lain.'
                : 'Sudah punya akun di ekstensi Authen Calon Naga atau Google Authenticator? Pindai langsung dari layar atau impor file backup!'}
            </p>

            {!search && (
              <div className="authen__empty-actions">
                <button
                  className="btn-primary"
                  onClick={handleScanScreen}
                  disabled={isScanning}
                  style={{ background: 'linear-gradient(135deg, #0284c7, #6366f1)', border: 'none' }}
                >
                  <ScanLine size={15} />
                  <span>Scan QR Layar</span>
                </button>
                <button
                  className="btn-secondary"
                  onClick={() => setShowBackupModal(true)}
                >
                  <ArrowDownToLine size={15} />
                  <span>Impor Calon Naga</span>
                </button>
                <button
                  className="btn-secondary"
                  onClick={() => setShowAddModal(true)}
                >
                  <Plus size={14} />
                  <span>Manual</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          filtered.map((acc) => {
            const code = codes[acc.id] ?? '------';
            const isCopied = copiedId === acc.id;
            return (
              <div
                key={acc.id}
                className={`authen__clean-card ${isCopied ? 'authen__clean-card--copied' : ''}`}
                onClick={() => copyAndPasteCode(acc.id, code)}
                title="Klik untuk Salin & Tempel Otomatis"
              >
                {/* Header: Issuer + Salin & Tempel */}
                <div className="authen__card-header">
                  <span className="authen__card-issuer">
                    {acc.issuer || acc.name}
                  </span>

                  <div className="authen__card-actions-right">
                    <button
                      className={`authen__btn-salin ${isCopied ? 'authen__btn-salin--copied' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        copyAndPasteCode(acc.id, code);
                      }}
                      title="Salin dan tempel ke kolom login"
                    >
                      {isCopied ? <Check size={12} strokeWidth={2.5} /> : <Copy size={12} strokeWidth={1.8} />}
                      <span>{isCopied ? 'Tersalin & Ditempel' : 'Salin & Tempel'}</span>
                    </button>

                    <button
                      className="authen__btn-del"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteAccount(acc.id);
                      }}
                      title="Hapus akun"
                    >
                      <Trash2 size={13} strokeWidth={1.8} />
                    </button>
                  </div>
                </div>

                {/* Big Bold Code Display */}
                <div className="authen__card-body">
                  <span className="authen__code-digits">
                    {formatCode(code)}
                  </span>
                </div>

                {/* Footer: Name/NIP + Circular Countdown Ring */}
                <div className="authen__card-footer">
                  <span className="authen__card-name">
                    {acc.name || acc.issuer}
                  </span>

                  <div className="authen__circular-timer" title={`Sisa ${remaining} detik`}>
                    <svg width="22" height="22" viewBox="0 0 24 24">
                      <circle
                        cx="12"
                        cy="12"
                        r={circleRadius}
                        fill="none"
                        stroke="var(--border-strong)"
                        strokeWidth="2.5"
                        opacity="0.3"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r={circleRadius}
                        fill="none"
                        stroke={urgentColor}
                        strokeWidth="2.5"
                        strokeDasharray={circleCircumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        transform="rotate(-90 12 12)"
                        style={{ transition: 'stroke-dashoffset 1s linear, stroke 0.3s ease' }}
                      />
                    </svg>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* ── Modal: Impor dari Authen Calon Naga / Backup & Restore ── */}
      {showBackupModal && (
        <div className="modal-backdrop" onClick={() => setShowBackupModal(false)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Impor Data Authen</h2>
              <button className="close-btn" onClick={() => setShowBackupModal(false)}>×</button>
            </div>
            <div className="modal-body">
              {/* Box petunjuk impor dari Authen Calon Naga */}
              <div className="authen__guide-box">
                <strong>Cara memindahkan akun dari Authen Calon Naga:</strong>
                <ol>
                  <li>Buka ekstensi <strong>Authen Calon Naga</strong> lama Anda.</li>
                  <li>Klik tombol ikon <strong>Disket 💾</strong> di header atas untuk men-download file backup <code>authenticator-backup.json</code>.</li>
                  <li>Klik tombol <strong>"Pilih File Backup"</strong> di bawah ini dan pilih file tadi. Selesai!</li>
                </ol>
              </div>

              <div className="authen__backup-card">
                <div className="authen__backup-icon">
                  <Upload size={20} strokeWidth={1.8} />
                </div>
                <div>
                  <strong>Impor File JSON</strong>
                  <p>Pilih file cadangan JSON dari Authen Calon Naga.</p>
                </div>
                <button
                  className="btn-primary"
                  onClick={() => backupInputRef.current?.click()}
                >
                  Pilih File
                </button>
              </div>

              <div className="divider" />

              <div className="authen__backup-card">
                <div className="authen__backup-icon">
                  <FileText size={20} strokeWidth={1.8} />
                </div>
                <div>
                  <strong>Paste Teks JSON</strong>
                  <p>Tempel langsung isi teks backup JSON jika tidak ingin memilih file.</p>
                </div>
                <button
                  className="btn-secondary"
                  onClick={() => {
                    setShowBackupModal(false);
                    setShowPasteModal(true);
                  }}
                >
                  Paste JSON
                </button>
              </div>

              {accounts.length > 0 && (
                <>
                  <div className="divider" />
                  <div className="authen__backup-card">
                    <div className="authen__backup-icon">
                      <Download size={20} strokeWidth={1.8} />
                    </div>
                    <div>
                      <strong>Export Cadangan ONE SPACE</strong>
                      <p>Download semua akun 2FA yang ada di ONE SPACE.</p>
                    </div>
                    <button className="btn-secondary" onClick={exportBackup}>Download</button>
                  </div>
                </>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn-ghost" onClick={() => setShowBackupModal(false)}>Tutup</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Modal: Paste JSON Langsung ── */}
      {showPasteModal && (
        <div className="modal-backdrop" onClick={() => setShowPasteModal(false)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Tempel Teks JSON Backup</h2>
              <button className="close-btn" onClick={() => setShowPasteModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                Buka file <code>authenticator-backup.json</code> dengan Notepad, copy semua isinya, lalu paste di bawah:
              </p>
              <textarea
                rows={6}
                className="authen__paste-area"
                placeholder='{"version": 1, "accounts": [...]}'
                value={pasteJsonText}
                onChange={(e) => setPasteJsonText(e.target.value)}
              />
            </div>
            <div className="modal-footer">
              <button className="btn-ghost" onClick={() => setShowPasteModal(false)}>Batal</button>
              <button
                className="btn-primary"
                disabled={!pasteJsonText.trim()}
                onClick={() => processImportData(pasteJsonText)}
              >
                Impor Akun
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Modal: Pindai Layar & Unggah QR ── */}
      {showScanModal && (
        <div className="modal-backdrop" onClick={() => setShowScanModal(false)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Pindai QR Code 2FA / Google Authenticator</h2>
              <button className="close-btn" onClick={() => setShowScanModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="authen__guide-box">
                <strong>Cara membaca QR Code di layar:</strong>
                <ol>
                  <li><strong>Scan Layar Tab:</strong> Pastikan tab browser Anda sedang menampilkan QR Code Google Authenticator atau kode 2FA, lalu klik tombol biru di bawah.</li>
                  <li><strong>Snipping Tool (Win + Shift + S):</strong> Jika QR code berada di aplikasi lain atau sebagian layar, tekan <code>Win + Shift + S</code>, crop QR code-nya, lalu tekan <code>Ctrl + V</code> di sini!</li>
                  <li><strong>Upload File Gambar:</strong> Klik dropzone di bawah untuk memilih file screenshot QR code.</li>
                </ol>
              </div>

              <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                <button
                  className="btn-primary"
                  style={{ flex: 1, padding: '10px 14px', justifyContent: 'center', background: 'linear-gradient(135deg, #0284c7, #6366f1)', border: 'none' }}
                  onClick={handleScanScreen}
                  disabled={isScanning}
                >
                  {isScanning ? <span className="spinner-sm" /> : <ScanLine size={16} />}
                  <span>{isScanning ? 'Memindai Layar...' : 'Scan Layar Tab Browser'}</span>
                </button>
                <button
                  className="btn-secondary"
                  style={{ flex: 1, padding: '10px 14px', justifyContent: 'center' }}
                  onClick={() => qrFileInputRef.current?.click()}
                  disabled={isScanning}
                >
                  <ImageIcon size={16} />
                  <span>Pilih File Gambar</span>
                </button>
              </div>

              <div
                className="authen__scan-dropzone"
                onClick={() => qrFileInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const file = e.dataTransfer.files?.[0];
                  if (file) {
                    setIsScanning(true);
                    scanQrFromImageSource(file)
                      .then((res) => addScannedAccounts(res.accounts, 'Drop Gambar'))
                      .catch((err) => showToast(err.message || 'Gagal memindai gambar', 'error'))
                      .finally(() => setIsScanning(false));
                  }
                }}
              >
                <QrCode size={30} strokeWidth={1.5} color="#38bdf8" />
                <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  Klik untuk pilih file gambar atau Drag & Drop ke sini
                </span>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                  Atau screenshot QR code lalu tekan <kbd style={{ padding: '1px 5px', background: 'var(--bg-surface-2)', borderRadius: '4px', border: '1px solid var(--border)' }}>Ctrl + V</kbd>
                </span>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-ghost" onClick={() => setShowScanModal(false)}>Tutup</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Modal: Tambah Akun Manual ── */}
      {showAddModal && (
        <AddAccountModal
          onClose={() => setShowAddModal(false)}
          onScanScreen={handleScanScreen}
          onUploadQr={() => qrFileInputRef.current?.click()}
          onSave={async (acc) => {
            const updated = [...accounts, acc];
            await storageSet(STORAGE_KEY, updated);
            setAccounts(updated);
            showToast('Akun ditambahkan!');
            setShowAddModal(false);
          }}
        />
      )}

      {/* ── Toast ── */}
      {toast && <div className={`toast ${toast.type}`}>{toast.msg}</div>}
    </div>
  );
};

// ── Add Account Modal ────────────────────────────────────────────────────────

interface AddAccountModalProps {
  onClose: () => void;
  onScanScreen: () => void;
  onUploadQr: () => void;
  onSave: (acc: TotpAccount) => Promise<void>;
}

const AddAccountModal: React.FC<AddAccountModalProps> = ({ onClose, onScanScreen, onUploadQr, onSave }) => {
  const [tab, setTab] = useState<'scan' | 'manual'>('scan');
  const [form, setForm] = useState({ name: '', issuer: '', secret: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.secret) { setError('Nama dan Secret wajib diisi'); return; }
    setLoading(true);
    try {
      const acc: TotpAccount = {
        id: generateId(),
        name: form.name.trim(),
        issuer: form.issuer.trim(),
        secret: form.secret.trim().toUpperCase().replace(/\s/g, ''),
        algorithm: 'SHA-1',
        digits: 6,
        period: 30,
        type: 'TOTP',
      };
      await generateTotp(acc); // test validity
      await onSave(acc);
    } catch { setError('Secret key tidak valid'); }
    setLoading(false);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Tambah Akun 2FA</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        {/* Tab switch */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', background: 'var(--bg-surface-2)', padding: '4px' }}>
          <button
            type="button"
            style={{
              flex: 1,
              padding: '8px 12px',
              fontSize: '0.82rem',
              fontWeight: 600,
              background: tab === 'scan' ? 'var(--bg-surface)' : 'transparent',
              color: tab === 'scan' ? 'var(--accent)' : 'var(--text-muted)',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px'
            }}
            onClick={() => setTab('scan')}
          >
            <ScanLine size={15} />
            <span>Pindai QR Code Layar</span>
          </button>
          <button
            type="button"
            style={{
              flex: 1,
              padding: '8px 12px',
              fontSize: '0.82rem',
              fontWeight: 600,
              background: tab === 'manual' ? 'var(--bg-surface)' : 'transparent',
              color: tab === 'manual' ? 'var(--accent)' : 'var(--text-muted)',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px'
            }}
            onClick={() => setTab('manual')}
          >
            <Plus size={15} />
            <span>Input Kunci Manual</span>
          </button>
        </div>

        {tab === 'scan' ? (
          <div className="modal-body">
            <div className="authen__guide-box" style={{ marginBottom: '14px' }}>
              <strong>Pindai Akun dari Layar atau Screenshot:</strong>
              <ol>
                <li>Buka halaman yang menampilkan <strong>QR Code Google Authenticator</strong> (atau halaman aktivasi 2FA SIASN / SSO).</li>
                <li>Klik tombol <strong>"Pindai QR di Layar"</strong> di bawah. Ekstensi akan otomatis membaca dan memasukkan akun ke ONE SPACE!</li>
              </ol>
            </div>

            <button
              type="button"
              className="btn-primary"
              style={{
                width: '100%',
                padding: '13px 16px',
                background: 'linear-gradient(135deg, #0284c7, #6366f1)',
                border: 'none',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                fontWeight: 600,
                fontSize: '0.92rem',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(2, 132, 199, 0.35)',
                marginBottom: '12px'
              }}
              onClick={() => {
                onClose();
                onScanScreen();
              }}
            >
              <ScanLine size={18} />
              <span>Pindai QR Code di Layar Sekarang</span>
            </button>

            <div
              className="authen__scan-dropzone"
              onClick={() => {
                onClose();
                onUploadQr();
              }}
            >
              <QrCode size={28} strokeWidth={1.5} color="#38bdf8" />
              <strong style={{ fontSize: '0.84rem', color: 'var(--text-primary)' }}>
                Atau Unggah Gambar / Tekan Win + Shift + S lalu Ctrl + V
              </strong>
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Klik di sini untuk memilih file gambar screenshot QR Code
              </span>
            </div>

            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <button
                type="button"
                className="btn-ghost"
                style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}
                onClick={() => setTab('manual')}
              >
                Tidak punya QR Code? Masukkan Secret Key Manual →
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="modal-body authen__add-form">
              <div className="authen__field">
                <label>Nama Akun *</label>
                <input
                  placeholder="contoh: 19961004 ASN EDY"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  autoFocus
                />
              </div>
              <div className="authen__field">
                <label>Issuer / Platform</label>
                <input
                  placeholder="contoh: SSO SDM, PUBLIC-SIASN, Dapodik"
                  value={form.issuer}
                  onChange={(e) => setForm({ ...form, issuer: e.target.value })}
                />
              </div>
              <div className="authen__field">
                <label>Secret Key *</label>
                <input
                  placeholder="Base32 secret key"
                  value={form.secret}
                  onChange={(e) => setForm({ ...form, secret: e.target.value })}
                  style={{ fontFamily: 'monospace', letterSpacing: '0.08em' }}
                />
                <span className="authen__field-hint">Kunci rahasia 2FA saat aktivasi akun.</span>
              </div>
              {error && <p className="authen__form-error">{error}</p>}
            </div>
            <div className="modal-footer">
              <button type="button" className="btn-ghost" onClick={() => setTab('scan')}>
                ← Kembali ke Pindai QR
              </button>
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? <span className="spinner" /> : <Plus size={14} />}
                Simpan
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
