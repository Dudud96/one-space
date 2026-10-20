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

// Runtime message listener
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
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

