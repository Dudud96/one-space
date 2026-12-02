import QRCode from 'qrcode';

// ── ONE SPACE - Datadik 2FA & Auto Login Assistant ──────────────────────────
// Supports: *.datadik.kemdikbud.go.id & *.datadik.kemendikdasmen.go.id

console.log('[ONE SPACE] Datadik 2FA Assistant active.');

function revealPeranDialog(force = false): boolean {
  const dlg = document.getElementById('dlgPeran') as HTMLElement | null;
  if (!dlg) return false;
  if (!force && dlg.dataset.osUserClosed === '1') return true;

  if (!dlg.dataset.osCloseBound) {
    dlg.dataset.osCloseBound = '1';
    dlg.querySelectorAll('.js-dialog-close, .dialog-close-button, [data-role="dialog-close"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        dlg.dataset.osUserClosed = '1';
      });
    });
  }

  const computed = window.getComputedStyle(dlg);
  const isHidden =
    dlg.style.visibility === 'hidden' ||
    computed.visibility === 'hidden' ||
    dlg.style.display === 'none' ||
    computed.display === 'none' ||
    dlg.hasAttribute('hidden');

  if (isHidden || force) {
    dlg.style.setProperty('visibility', 'visible', 'important');
    if (dlg.style.display === 'none' || computed.display === 'none') {
      dlg.style.setProperty('display', 'block', 'important');
    }
    dlg.style.setProperty('opacity', '1', 'important');
    dlg.style.setProperty('z-index', '10000', 'important');
    dlg.removeAttribute('hidden');
    console.log('[ONE SPACE] #dlgPeran unhidden (visibility: visible !important).');
  }
  return true;
}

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
    if (bits >= 8) {
      bits -= 8;
      out.push((val >> bits) & 0xff);
    }
  }
  return new Uint8Array(out);
}

async function generateTotp(secret: string, digits = 6, period = 30): Promise<string> {
  const secretBytes = base32Decode(secret);
  const counter = Math.floor(Date.now() / 1000 / period);
  const counterBytes = new Uint8Array(8);
  let c = counter;
  for (let i = 7; i >= 0; i--) {
    counterBytes[i] = c & 0xff;
    c = Math.floor(c / 256);
  }
  const key = await crypto.subtle.importKey(
    'raw',
    secretBytes,
    { name: 'HMAC', hash: { name: 'SHA-1' } },
    false,
    ['sign']
  );
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, counterBytes));
  const offset = sig[sig.length - 1] & 0x0f;
  const binary =
    ((sig[offset] & 0x7f) << 24) |
    ((sig[offset + 1] & 0xff) << 16) |
    ((sig[offset + 2] & 0xff) << 8) |
    (sig[offset + 3] & 0xff);
  return (binary % Math.pow(10, digits)).toString().padStart(digits, '0');
}

function secondsRemaining(period = 30): number {
  return period - (Math.floor(Date.now() / 1000) % period);
}

// ── Save to ONE SPACE Storage ───────────────────────────────────────────────
async function saveAccountToOneSpace(uname: string, secret: string) {
  const cleanSecret = secret.toUpperCase().replace(/\s/g, '');
  const accountName = uname ? `${uname} (Dapodik)` : 'Dapodik Kemdikbud';

  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get(['authenticator_accounts_v1'], (data: { [key: string]: any }) => {
      const list: any[] = Array.isArray(data.authenticator_accounts_v1) ? data.authenticator_accounts_v1 : [];
      const exists = list.some(
        (item: any) => item.secret.toUpperCase().replace(/\s/g, '') === cleanSecret
      );
      if (!exists) {
        list.push({
          id: Date.now().toString(36) + '-' + Math.random().toString(36).substring(2, 8),
          name: accountName,
          issuer: 'Dapodik',
          secret: cleanSecret,
          algorithm: 'SHA-1',
          digits: 6,
          period: 30,
          type: 'TOTP',
        });
        chrome.storage.local.set({ authenticator_accounts_v1: list });
        console.log('[ONE SPACE] Dapodik account saved to 2FA storage:', accountName);
      }
    });
  }
}

const FALLBACK_SECRET = 'KRSWW3TPINSXEZDBOMXGG33N';
let isDatadikInitialized = false;

// ── Main Controller ─────────────────────────────────────────────────────────

async function initDatadik2fa(force = false) {
  if (isDatadikInitialized && !force && document.getElementById('onespace-datadik-container')) {
    return;
  }

  const html = document.documentElement.outerHTML;
  const url = window.location.href;

  const is2fa =
    html.includes('verifikasi2fa') ||
    url.includes('verifikasi2fa') ||
    html.includes('Autentikasi Dua Langkah') ||
    document.getElementById('dlgPeran') !== null ||
    document.getElementById('totp_code') !== null ||
    document.querySelector('input[name*="totp" i], input[name*="kdtfa" i]') !== null ||
    document.querySelector('.dialog-actions') !== null;

  if (!is2fa && !force) return;

  console.log('[ONE SPACE] 2FA screen detected on Datadik portal.');
  isDatadikInitialized = true;
  revealPeranDialog(force);

  // Parse parameters
  let spMode = false;
  let usrid = '';
  let appid = '';
  let urix = '';

  if (html.includes('verifikasi2fa') || url.includes('verifikasi2fa')) {
    spMode = true;
    try {
      const sourceStr = html.includes('verifikasi2fa/') ? html : url;
      const part = sourceStr.split('verifikasi2fa/')[1];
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
        } catch {
          appid = '4031c604-124c-4057-8631-99e0152c4c70';
        }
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

  // Fetch pair data
  let pairData: { uname: string; paircode: string } | null = null;
  if (usrid) {
    try {
      const resp = await fetch(`/pair2fa/${usrid}`, {
        credentials: 'same-origin',
        headers: {
          'Accept': 'application/json, text/javascript, */*; q=0.01',
          'X-Requested-With': 'XMLHttpRequest'
        }
      });
      if (resp.ok) {
        const text = await resp.text();
        try {
          pairData = JSON.parse(text);
        } catch {
          // In some cases response might be plain or encoded
        }
      }
    } catch (err) {
      console.warn('[ONE SPACE] Failed fetching /pair2fa:', err);
    }
  }

  // Fallback secret if paircode not found but needed
  if (!pairData?.paircode) {
    const existingSecret = (html.match(/skey\s*=\s*['"]([^'"]+)['"]/) || [])[1];
    if (existingSecret && !existingSecret.includes('???')) {
      pairData = { uname: pairData?.uname || 'Dapodik', paircode: existingSecret };
    } else if (FALLBACK_SECRET) {
      pairData = { uname: pairData?.uname || 'Dapodik', paircode: FALLBACK_SECRET };
    }
  }

  // If pair data retrieved, auto-save to ONE SPACE
  if (pairData && pairData.paircode) {
    saveAccountToOneSpace(pairData.uname, pairData.paircode);
  }

  // Inject UI
  renderOneSpaceModal(pairData, usrid, appid, urix, spMode);
}

async function renderOneSpaceModal(
  pairData: { uname: string; paircode: string } | null,
  usrid: string,
  appid: string,
  urix: string,
  spMode: boolean
) {
  // Check if dialog already injected
  if (document.getElementById('onespace-datadik-container')) return;

  const container = document.createElement('div');
  container.id = 'onespace-datadik-container';
  document.body.appendChild(container);

  // Inject styles
  const style = document.createElement('style');
  style.textContent = `
    #onespace-datadik-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: linear-gradient(135deg, #0284c7 0%, #6366f1 100%);
      color: #ffffff !important;
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      padding: 8px 16px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 4px 14px rgba(2, 132, 199, 0.35);
      transition: all 0.2s ease;
      font-family: inherit;
      text-decoration: none;
      margin: 6px 0;
    }
    #onespace-datadik-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 18px rgba(2, 132, 199, 0.5);
      background: linear-gradient(135deg, #0369a1 0%, #4f46e5 100%);
    }
    #onespace-floating-btn {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 999999;
      display: flex;
      align-items: center;
      gap: 10px;
      background: #0f1117;
      color: #38bdf8;
      border: 1px solid rgba(56, 189, 248, 0.4);
      border-radius: 50px;
      padding: 10px 18px;
      font-size: 13px;
      font-weight: 600;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
      cursor: pointer;
      transition: all 0.25s ease;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    #onespace-floating-btn:hover {
      transform: scale(1.04);
      border-color: #38bdf8;
      box-shadow: 0 12px 30px rgba(56, 189, 248, 0.3);
    }
    .os-modal-backdrop {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(15, 17, 23, 0.75);
      backdrop-filter: blur(8px);
      z-index: 1000000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    .os-modal-card {
      background: #181b26;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      width: 100%;
      max-width: 420px;
      color: #f1f5f9;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
      overflow: hidden;
      animation: osFadeIn 0.25s ease-out;
    }
    @keyframes osFadeIn {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }
    .os-modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 20px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      background: #11131a;
    }
    .os-modal-header h3 {
      margin: 0;
      font-size: 15px;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 8px;
      color: #ffffff;
    }
    .os-modal-close {
      background: transparent;
      border: none;
      color: #94a3b8;
      font-size: 20px;
      cursor: pointer;
      line-height: 1;
      padding: 4px;
    }
    .os-modal-close:hover { color: #ffffff; }
    .os-modal-body {
      padding: 20px;
      text-align: center;
    }
    .os-qr-box {
      background: #ffffff;
      padding: 14px;
      border-radius: 12px;
      display: inline-block;
      margin: 10px auto 16px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    }
    .os-qr-img {
      display: block;
      width: 170px;
      height: 170px;
    }
    .os-secret-box {
      background: #0f1117;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      padding: 8px 12px;
      margin: 10px 0 16px;
      font-family: monospace;
      font-size: 13px;
      letter-spacing: 1px;
      color: #38bdf8;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .os-totp-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(56, 189, 248, 0.15);
      color: #38bdf8;
      padding: 6px 14px;
      border-radius: 20px;
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 16px;
    }
    .os-btn-login {
      width: 100%;
      background: linear-gradient(135deg, #0284c7 0%, #6366f1 100%);
      color: #ffffff;
      border: none;
      border-radius: 10px;
      padding: 12px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      box-shadow: 0 4px 14px rgba(2, 132, 199, 0.4);
      transition: all 0.2s;
    }
    .os-btn-login:hover {
      background: linear-gradient(135deg, #0369a1 0%, #4f46e5 100%);
      transform: translateY(-1px);
    }
    .os-badge-saved {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: #10b981;
      margin-bottom: 12px;
    }
  `;
  document.head.appendChild(style);

  // Generate QR Data URL
  let qrDataUrl = '';
  const secret = pairData?.paircode || '';
  const uname = pairData?.uname || 'Dapodik';

  if (secret) {
    try {
      const otpauthUri = `otpauth://totp/${encodeURIComponent(uname)}?secret=${encodeURIComponent(secret)}&issuer=Dapodik`;
      qrDataUrl = await QRCode.toDataURL(otpauthUri, {
        width: 180,
        margin: 1,
        color: { dark: '#000000', light: '#ffffff' }
      });
    } catch (e) {
      console.warn('[ONE SPACE] Error generating QR code:', e);
    }
  }

  // Create Modal Dialog HTML
  const modal = document.createElement('div');
  modal.className = 'os-modal-backdrop';
  modal.style.display = 'none';

  modal.innerHTML = `
    <div class="os-modal-card">
      <div class="os-modal-header">
        <h3>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2">
            <rect x="3" y="3" width="7" height="7" rx="1.5"></rect>
            <rect x="14" y="3" width="7" height="7" rx="1.5"></rect>
            <rect x="3" y="14" width="7" height="7" rx="1.5"></rect>
            <rect x="14" y="14" width="7" height="7" rx="1.5"></rect>
          </svg>
          ONE SPACE — Dapodik 2FA
        </h3>
        <button class="os-modal-close" id="os-close-btn">&times;</button>
      </div>
      <div class="os-modal-body">
        <div class="os-badge-saved">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
          Akun otomatis tersimpan di ONE SPACE
        </div>

        ${qrDataUrl ? `
          <div class="os-qr-box">
            <img src="${qrDataUrl}" alt="QR Code Dapodik" class="os-qr-img" />
          </div>
        ` : ''}

        <div style="font-size: 13px; color: #94a3b8; text-align: left; margin-bottom: 4px;">Secret Key (Base32):</div>
        <div class="os-secret-box">
          <span id="os-secret-text">${secret || 'Memuat...'}</span>
          <button id="os-copy-secret" style="background:none;border:none;color:#38bdf8;cursor:pointer;font-size:11px;">Salin</button>
        </div>

        <div class="os-totp-badge" id="os-totp-container">
          <span>Kode 2FA:</span>
          <strong id="os-totp-code" style="font-size: 16px; letter-spacing: 2px;">------</strong>
          <span id="os-totp-timer" style="font-size: 11px; opacity: 0.8;">(30s)</span>
        </div>

        <button class="os-btn-login" id="os-btn-submit-login">
          <span>⚡ Lanjut Masuk Otomatis</span>
        </button>
        ${document.getElementById('dlgPeran') ? `
          <button class="os-btn-login" id="os-btn-reveal-peran" style="margin-top: 8px; background: linear-gradient(135deg, #0ea5e9 0%, #10b981 100%);">
            <span>👁️ Tampilkan Peran Pengguna (#dlgPeran)</span>
          </button>
        ` : ''}
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  // Modal open/close controls
  const openModal = () => { modal.style.display = 'flex'; };
  const closeModal = () => { modal.style.display = 'none'; };

  modal.querySelector('#os-close-btn')?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Copy secret key
  modal.querySelector('#os-copy-secret')?.addEventListener('click', () => {
    if (secret) {
      navigator.clipboard.writeText(secret);
      const btn = modal.querySelector('#os-copy-secret');
      if (btn) btn.textContent = 'Tersalin!';
      setTimeout(() => { if (btn) btn.textContent = 'Salin'; }, 2000);
    }
  });

  // Live TOTP countdown updater
  const updateLiveTotp = async () => {
    if (!secret) return;
    try {
      const code = await generateTotp(secret);
      const rem = secondsRemaining();
      const codeEl = modal.querySelector('#os-totp-code');
      const timerEl = modal.querySelector('#os-totp-timer');
      if (codeEl) codeEl.textContent = `${code.slice(0, 3)} ${code.slice(3)}`;
      if (timerEl) timerEl.textContent = `(${rem}s)`;
    } catch {}
  };

  setInterval(updateLiveTotp, 1000);
  updateLiveTotp();

  // Submit login handler
  const handleAutoLogin = async () => {
    if (!secret) return;
    const btn = modal.querySelector('#os-btn-submit-login') as HTMLButtonElement;
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span>Sedang Masuk...</span>';
    }

    try {
      const code = await generateTotp(secret);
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
        const resText = await resp.text();
        let resJson: any;
        try { resJson = JSON.parse(resText); } catch { resJson = {}; }

        if (resJson.redirect_uri) {
          window.location.href = resJson.redirect_uri + urix;
          return;
        }
      }

      // Fallback input
      const codeInput = document.getElementById('totp_code') as HTMLInputElement ||
        document.querySelector('input[name*="totp" i], input[name*="kdtfa" i], input[name*="code" i]');
      if (codeInput) {
        codeInput.value = code;
        codeInput.dispatchEvent(new Event('input', { bubbles: true }));
        codeInput.dispatchEvent(new Event('change', { bubbles: true }));
      }

      const submitBtn = (document.getElementsByClassName('btn btn-success mt-3 text-center')[0] ||
        document.querySelector('button[type="submit"]')) as HTMLElement;
      if (submitBtn) {
        submitBtn.click();
      }
    } catch (err) {
      console.error('[ONE SPACE] Error during auto-login:', err);
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = '<span>Gagal Masuk. Coba Lagi</span>';
      }
    }
  };

  modal.querySelector('#os-btn-submit-login')?.addEventListener('click', handleAutoLogin);
  modal.querySelector('#os-btn-reveal-peran')?.addEventListener('click', () => {
    revealPeranDialog(true);
    closeModal();
  });

  // 1. Inject Inline Button into .dialog-actions if available (only once)
  const dialogActions = document.getElementsByClassName('dialog-actions')[0];
  if (dialogActions && !document.getElementById('onespace-datadik-btn')) {
    const inlineBtn = document.createElement('button');
    inlineBtn.id = 'onespace-datadik-btn';
    inlineBtn.type = 'button';
    inlineBtn.innerHTML = `
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
      </svg>
      <span>Buka QR & Auto Login ONE SPACE</span>
    `;
    inlineBtn.addEventListener('click', openModal);
    dialogActions.appendChild(inlineBtn);
  }

  // 2. Inject Floating Action Button on Bottom Right
  const floatingBtn = document.createElement('button');
  floatingBtn.id = 'onespace-floating-btn';
  floatingBtn.type = 'button';
  floatingBtn.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
    <span>ONE SPACE: Auto Login Datadik</span>
  `;
  floatingBtn.addEventListener('click', openModal);
  document.body.appendChild(floatingBtn);

  // Auto-open modal if on verifikasi2fa (and no #dlgPeran covering flow) so operator doesn't need to do anything
  if (!document.getElementById('dlgPeran')) {
    openModal();
  }
}

// ── Background & On-Demand Message Listener ─────────────────────────────────
if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.onMessage) {
  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message?.action === 'TRIGGER_DATADIK_2FA') {
      initDatadik2fa(true).then(() => {
        const revealed = revealPeranDialog(true);
        if (!revealed) {
          const btn = document.getElementById('onespace-floating-btn') || document.getElementById('onespace-datadik-btn');
          if (btn) btn.click();
        }
        sendResponse({
          success: true,
          message: revealed ? 'Dialog Peran Pengguna (#dlgPeran) ditampilkan!' : 'Datadik 2FA triggered'
        });
      }).catch((err) => {
        sendResponse({ success: false, error: err.message });
      });
      return true; // async response
    }
    return false;
  });
}

// ── MutationObserver for Dynamic / SPA Dialogs ──────────────────────────────
let observerTimeout: any = null;
const observer = new MutationObserver(() => {
  revealPeranDialog();
  if (document.getElementById('onespace-datadik-container')) return;
  clearTimeout(observerTimeout);
  observerTimeout = setTimeout(() => {
    const html = document.documentElement.outerHTML;
    if (
      html.includes('verifikasi2fa') ||
      html.includes('Autentikasi Dua Langkah') ||
      document.getElementById('dlgPeran') ||
      document.querySelector('.dialog-actions') ||
      document.getElementById('totp_code')
    ) {
      initDatadik2fa();
    }
  }, 400);
});

if (document.body) {
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['style', 'hidden']
  });
} else {
  document.addEventListener('DOMContentLoaded', () => {
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['style', 'hidden']
    });
  });
}

// Run on load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => initDatadik2fa());
} else {
  initDatadik2fa();
}
