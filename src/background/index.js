// Background Service Worker for ONE SPACE
console.log('[ONE SPACE] Background service worker initialized.');

// Configure side panel behavior if supported
if (typeof chrome !== 'undefined' && chrome.sidePanel && chrome.sidePanel.setPanelBehavior) {
  chrome.sidePanel
    .setPanelBehavior({ openPanelOnActionClick: false })
    .catch((err) => console.warn('[ONE SPACE] setPanelBehavior error:', err));
}

// Keyboard shortcuts handler (e.g. Alt+K)
if (typeof chrome !== 'undefined' && chrome.commands) {
  chrome.commands.onCommand.addListener((command) => {
    if (command === 'toggle_ekinerja') {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const tab = tabs[0];
        if (!tab || !tab.id) return;

        // If outside e-Kinerja portal, navigate/open BKN e-Kinerja
        if (!tab.url || (!tab.url.includes('bkn.go.id') && !tab.url.includes('e-kinerja.kemdikbud.go.id'))) {
          chrome.tabs.create({ url: 'https://kinerja.bkn.go.id' });
          return;
        }

        chrome.tabs.sendMessage(tab.id, { action: 'toggle_ekinerja_panel' }, () => {
          if (chrome.runtime.lastError) {
            // Tab might not be loaded yet, ignore
          }
        });
      });
    }
  });
}

import { saveCapture } from '../shared/lib/screenshotStorage';

// Screen capture state & throttling
let isCapturingFullPage = false;
let lastCaptureTime = 0;
const MIN_CAPTURE_INTERVAL = 550; // ms between captureVisibleTab calls

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function safeCaptureVisibleTab(windowId, options = { format: 'png' }, maxRetries = 3) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    const elapsed = Date.now() - lastCaptureTime;
    if (elapsed < MIN_CAPTURE_INTERVAL) {
      await wait(MIN_CAPTURE_INTERVAL - elapsed);
    }

    try {
      lastCaptureTime = Date.now();
      const dataUrl = await chrome.tabs.captureVisibleTab(windowId, options);
      return dataUrl;
    } catch (err) {
      const errMsg = (err && err.message) ? err.message : String(err);
      if (
        errMsg.includes('MAX_CAPTURE_VISIBLE_TAB') ||
        errMsg.includes('quota') ||
        errMsg.includes('busy')
      ) {
        await wait(750 * (attempt + 1));
      } else if (attempt === maxRetries - 1) {
        throw err;
      } else {
        await wait(600);
      }
    }
  }
}

async function ensureSnapContentScriptInjected(tabId) {
  try {
    const response = await chrome.tabs.sendMessage(tabId, { action: 'PING' });
    if (response && response.status === 'ok') return;
  } catch (e) {
    // not injected yet
  }

  await chrome.scripting.executeScript({
    target: { tabId },
    files: ['scripts/snap-content.js']
  });
  await wait(120);
}

async function handleCaptureFullPage() {
  if (isCapturingFullPage) {
    return { success: false, reason: 'already_running' };
  }

  isCapturingFullPage = true;
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.id) {
    isCapturingFullPage = false;
    throw new Error('Tidak ada tab aktif yang ditemukan.');
  }

  if (tab.url?.startsWith('chrome://') || tab.url?.startsWith('chrome-extension://')) {
    isCapturingFullPage = false;
    throw new Error('Ekstensi tidak dapat mengambil screenshot halaman internal Chrome.');
  }

  try {
    await ensureSnapContentScriptInjected(tab.id);

    const metrics = await chrome.tabs.sendMessage(tab.id, { action: 'PREPARE_FULLPAGE_CAPTURE' });
    if (!metrics || metrics.error) {
      throw new Error(metrics?.error || 'Gagal menyiapkan halaman untuk screenshot.');
    }

    const { fullHeight, viewportHeight, title, url } = metrics;
    const slices = [];
    const MAX_STEPS = 50;
    const totalSteps = Math.min(MAX_STEPS, Math.max(1, Math.ceil(fullHeight / viewportHeight)));

    for (let step = 0; step < totalSteps; step++) {
      chrome.action.setBadgeBackgroundColor({ tabId: tab.id, color: '#0284c7' });
      chrome.action.setBadgeText({ tabId: tab.id, text: `${step + 1}/${totalSteps}` });

      let targetY = step * viewportHeight;
      if (targetY + viewportHeight > fullHeight) {
        targetY = Math.max(0, fullHeight - viewportHeight);
      }

      await chrome.tabs.sendMessage(tab.id, {
        action: 'SCROLL_STEP',
        y: targetY,
        stepIndex: step,
        totalSteps
      });

      await wait(150);
      const dataUrl = await safeCaptureVisibleTab(tab.windowId, { format: 'png' });

      slices.push({
        dataUrl,
        y: targetY,
        stepIndex: step,
        isLast: step === totalSteps - 1
      });

      if (targetY + viewportHeight >= fullHeight) break;
    }

    if (slices.length > 0) {
      slices[slices.length - 1].isLast = true;
    }

    const captureId = 'cap_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8);
    await saveCapture({
      id: captureId,
      type: 'fullpage',
      title: title || 'Full Page Screenshot',
      url: url || '',
      timestamp: Date.now(),
      metrics,
      slices
    });

    const editorUrl = chrome.runtime.getURL(`editor/editor.html?id=${captureId}`);
    await chrome.tabs.create({ url: editorUrl });

    return { success: true, captureId };
  } catch (err) {
    chrome.action.setBadgeBackgroundColor({ tabId: tab.id, color: '#ef4444' });
    chrome.action.setBadgeText({ tabId: tab.id, text: 'ERR' });
    setTimeout(() => {
      chrome.action.setBadgeText({ tabId: tab.id, text: '' }).catch(() => {});
    }, 3500);
    throw err;
  } finally {
    isCapturingFullPage = false;
    chrome.action.setBadgeText({ tabId: tab.id, text: '' }).catch(() => {});
    await chrome.tabs.sendMessage(tab.id, { action: 'FINISH_CAPTURE' }).catch(() => {});
  }
}

async function handleCaptureVisible() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.id) throw new Error('Tidak ada tab aktif.');

  if (tab.url?.startsWith('chrome://') || tab.url?.startsWith('chrome-extension://')) {
    throw new Error('Ekstensi tidak dapat mengambil screenshot halaman internal Chrome.');
  }

  const dataUrl = await safeCaptureVisibleTab(tab.windowId, { format: 'png' });
  const captureId = 'cap_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8);

  await saveCapture({
    id: captureId,
    type: 'visible',
    title: (tab.title || 'Screen Capture') + ' (Visible)',
    url: tab.url || '',
    timestamp: Date.now(),
    dataUrl
  });

  const editorUrl = chrome.runtime.getURL(`editor/editor.html?id=${captureId}`);
  await chrome.tabs.create({ url: editorUrl });

  return { success: true, captureId };
}

async function handleCaptureSelection() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.id) throw new Error('Tidak ada tab aktif.');

  if (tab.url?.startsWith('chrome://') || tab.url?.startsWith('chrome-extension://')) {
    throw new Error('Ekstensi tidak dapat mengambil screenshot halaman internal Chrome.');
  }

  await ensureSnapContentScriptInjected(tab.id);
  const cleanDataUrl = await safeCaptureVisibleTab(tab.windowId, { format: 'png' });
  const selection = await chrome.tabs.sendMessage(tab.id, { action: 'START_SELECTION_CAPTURE' });

  if (!selection || selection.cancelled) {
    return { success: false, cancelled: true };
  }

  const captureId = 'cap_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8);
  await saveCapture({
    id: captureId,
    type: 'selection',
    title: (selection.title || 'Selected Area') + ' (Cropped)',
    url: selection.url || '',
    timestamp: Date.now(),
    dataUrl: cleanDataUrl,
    cropArea: {
      x: selection.x,
      y: selection.y,
      width: selection.width,
      height: selection.height
    }
  });

  const editorUrl = chrome.runtime.getURL(`editor/editor.html?id=${captureId}`);
  await chrome.tabs.create({ url: editorUrl });

  return { success: true, captureId };
}

// Runtime message listener
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.action === 'CAPTURE_FULL_PAGE') {
    handleCaptureFullPage()
      .then((res) => sendResponse(res))
      .catch((err) => sendResponse({ success: false, error: err.message }));
    return true;
  }

  if (message?.action === 'CAPTURE_VISIBLE') {
    handleCaptureVisible()
      .then((res) => sendResponse(res))
      .catch((err) => sendResponse({ success: false, error: err.message }));
    return true;
  }

  if (message?.action === 'CAPTURE_SELECTION') {
    handleCaptureSelection()
      .then((res) => sendResponse(res))
      .catch((err) => sendResponse({ success: false, error: err.message }));
    return true;
  }

  if (message?.action === 'OPEN_SIDE_PANEL') {
    if (sender.tab?.id) {
      chrome.sidePanel.open({ tabId: sender.tab.id }).catch((e) => console.error(e));
    } else {
      chrome.windows.getCurrent((win) => {
        if (win?.id) {
          chrome.sidePanel.open({ windowId: win.id }).catch((e) => console.error(e));
        }
      });
    }
    sendResponse({ success: true });
    return false;
  }

  // Relay actions to the active e-Kinerja tab
  if (message?.action === 'FORWARD_TO_EKINERJA_TAB') {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs[0];
      if (!tab?.id) {
        sendResponse({ success: false, reason: 'Tab aktif tidak ditemukan' });
        return;
      }
      chrome.tabs.sendMessage(tab.id, message.payload, (response) => {
        if (chrome.runtime.lastError) {
          sendResponse({ success: false, reason: 'Script belum aktif di tab ini. Pastikan membuka https://kinerja.bkn.go.id lalu refresh.' });
        } else {
          sendResponse(response);
        }
      });
    });
    return true; // Asynchronous sendResponse
  }
});

// ── Background Update Alarm & Badge Checker ──
const UPDATE_ALARM_NAME = 'ONESPACE_CHECK_UPDATE_ALARM';
const DEFAULT_UPDATE_ENDPOINT = 'https://raw.githubusercontent.com/Dudud96/one-space/main/version.json';

async function performBackgroundUpdateCheck() {
  try {
    const currentVersion = chrome.runtime?.getManifest?.()?.version || '1.0.0';
    let updateUrl = DEFAULT_UPDATE_ENDPOINT;

    // Baca custom config jika ada
    const stored = await chrome.storage.local.get(['onespace_update_config_v1']);
    if (stored?.onespace_update_config_v1?.updateUrl) {
      updateUrl = stored.onespace_update_config_v1.updateUrl;
    }

    const res = await fetch(updateUrl, { cache: 'no-cache' });
    if (!res.ok) return;
    const data = await res.json();

    let targetVersion = data.version;
    if (!targetVersion && data.tag_name) {
      targetVersion = data.tag_name.replace(/^v/i, '');
    }

    if (targetVersion) {
      const v1Parts = targetVersion.replace(/^v/i, '').split('.').map(Number);
      const v2Parts = currentVersion.replace(/^v/i, '').split('.').map(Number);
      let isNewer = false;
      for (let i = 0; i < Math.max(v1Parts.length, v2Parts.length); i++) {
        const n1 = v1Parts[i] || 0;
        const n2 = v2Parts[i] || 0;
        if (n1 > n2) { isNewer = true; break; }
        if (n1 < n2) { break; }
      }

      if (isNewer) {
        chrome.action.setBadgeText({ text: 'NEW' });
        chrome.action.setBadgeBackgroundColor({ color: '#0284c7' });
      }
    }
  } catch (e) {
    // Silent fail in background
  }
}

// Setup alarm: cek setiap 6 jam
if (typeof chrome !== 'undefined' && chrome.alarms) {
  chrome.alarms.create(UPDATE_ALARM_NAME, {
    periodInMinutes: 360, // 6 jam sekali
  });

  chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === UPDATE_ALARM_NAME) {
      performBackgroundUpdateCheck();
    }
  });
}

// Cek saat browser baru start / ekstensi di-install
if (typeof chrome !== 'undefined' && chrome.runtime) {
  chrome.runtime.onInstalled.addListener(() => {
    performBackgroundUpdateCheck();
  });
  chrome.runtime.onStartup.addListener(() => {
    performBackgroundUpdateCheck();
  });
}

