// Content Script for Full Page Screenshot Extension (Universal Window & SPA/Dashboard Support)

(function () {
  // Prevent duplicate injection
  if (window.__FULLPAGE_SCREENSHOT_INJECTED__) return;
  window.__FULLPAGE_SCREENSHOT_INJECTED__ = true;

  let originalScrollX = 0;
  let originalScrollY = 0;
  let originalElementScrollTop = 0;
  let hideScrollbarStyleEl = null;
  let fixedElements = [];
  let activeScrollTarget = null; // { type: 'window' | 'element', element, ... }

  // Listen for messages from background script
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    switch (message.action) {
      case 'PREPARE_FULLPAGE_CAPTURE':
        prepareFullPageCapture()
          .then((res) => sendResponse(res))
          .catch((err) => {
            console.error('Error in PREPARE_FULLPAGE_CAPTURE:', err);
            sendResponse({ error: err.message });
          });
        return true; // async response

      case 'SCROLL_STEP':
        scrollStep(message.y, message.stepIndex, message.totalSteps)
          .then((res) => sendResponse(res))
          .catch((err) => {
            console.error('Error in SCROLL_STEP:', err);
            sendResponse({ error: err.message });
          });
        return true;

      case 'FINISH_CAPTURE':
        finishCapture()
          .then((res) => sendResponse(res))
          .catch((err) => {
            console.error('Error in FINISH_CAPTURE:', err);
            sendResponse({ error: err.message });
          });
        return true;

      case 'START_SELECTION_CAPTURE':
        startSelectionCapture()
          .then((res) => sendResponse(res))
          .catch((err) => {
            console.error('Error in START_SELECTION_CAPTURE:', err);
            sendResponse({ error: err.message });
          });
        return true;

      case 'PING':
        sendResponse({ status: 'ok' });
        return false;
    }
  });

  // Smart detection of scroll target: Window or Inner Scroll Container (SPA / Dashboard)
  function detectScrollTarget() {
    const doc = document.documentElement;
    const body = document.body;

    const winScrollHeight = Math.max(
      doc ? doc.scrollHeight : 0,
      body ? body.scrollHeight : 0,
      doc ? doc.offsetHeight : 0,
      body ? body.offsetHeight : 0
    );
    const winClientHeight = doc.clientHeight || window.innerHeight;

    // Test if window actually scrolls vertically
    let windowCanScroll = false;
    if (winScrollHeight > winClientHeight + 15) {
      const prevY = window.scrollY;
      window.scrollBy(0, 10);
      if (Math.abs(window.scrollY - prevY) > 0) {
        windowCanScroll = true;
        window.scrollTo(0, prevY);
      }
    }

    // Search DOM for candidate inner scrollable containers (common in React, Vue, Dashboards)
    let bestContainer = null;
    let maxScrollDelta = 0;

    const allElements = document.querySelectorAll('*');
    for (const el of allElements) {
      const tag = el.tagName.toLowerCase();
      if (tag === 'script' || tag === 'style' || tag === 'svg' || tag === 'path' || tag === 'noscript') continue;

      const sh = el.scrollHeight;
      const ch = el.clientHeight;

      // Must have vertical scrollroom
      if (sh <= ch + 20) continue;

      const rect = el.getBoundingClientRect();
      // Must cover substantial area of viewport (at least 30% of width and 30% of height)
      if (rect.width < window.innerWidth * 0.3 || rect.height < window.innerHeight * 0.3) continue;

      // Verify that this element actually scrolls when scrollTop is changed
      const prevScroll = el.scrollTop;
      el.scrollTop = prevScroll + 6;
      const didScroll = Math.abs(el.scrollTop - prevScroll) > 0;
      el.scrollTop = prevScroll;

      if (didScroll) {
        const delta = sh - ch;
        if (delta > maxScrollDelta) {
          maxScrollDelta = delta;
          bestContainer = el;
        }
      }
    }

    // If an inner container is clearly the primary scroll area (or window cannot scroll)
    if (bestContainer && (!windowCanScroll || maxScrollDelta > (winScrollHeight - winClientHeight))) {
      const rect = bestContainer.getBoundingClientRect();
      return {
        type: 'element',
        element: bestContainer,
        fullHeight: bestContainer.scrollHeight,
        fullWidth: bestContainer.scrollWidth,
        viewportHeight: bestContainer.clientHeight,
        viewportWidth: bestContainer.clientWidth,
        rect: {
          x: Math.round(rect.left),
          y: Math.round(rect.top),
          width: Math.round(rect.width),
          height: Math.round(rect.height)
        },
        windowWidth: window.innerWidth,
        windowHeight: window.innerHeight,
        dpr: window.devicePixelRatio || 1,
        title: document.title || 'Screenshot',
        url: window.location.href
      };
    }

    // Standard Window Scroll Target
    return {
      type: 'window',
      element: window,
      fullHeight: Math.max(winScrollHeight, winClientHeight),
      fullWidth: Math.max(doc.scrollWidth, body ? body.scrollWidth : 0, window.innerWidth),
      viewportHeight: winClientHeight,
      viewportWidth: doc.clientWidth || window.innerWidth,
      rect: {
        x: 0,
        y: 0,
        width: doc.clientWidth || window.innerWidth,
        height: winClientHeight
      },
      windowWidth: window.innerWidth,
      windowHeight: winClientHeight,
      dpr: window.devicePixelRatio || 1,
      title: document.title || 'Screenshot',
      url: window.location.href
    };
  }

  // Hide scrollbar and prepare page state
  async function prepareFullPageCapture() {
    originalScrollX = window.scrollX;
    originalScrollY = window.scrollY;

    // Detect target container
    activeScrollTarget = detectScrollTarget();

    if (activeScrollTarget.type === 'element') {
      originalElementScrollTop = activeScrollTarget.element.scrollTop;
      // Scroll the container to top
      activeScrollTarget.element.scrollTop = 0;
    } else {
      // Scroll window to top
      window.scrollTo(0, 0);
    }

    // Inject temporary style to hide scrollbars and disable smooth scrolling during capture
    hideScrollbarStyleEl = document.createElement('style');
    hideScrollbarStyleEl.id = '__fullpage_capture_hide_scroll__';
    hideScrollbarStyleEl.textContent = `
      html, body, * {
        scrollbar-width: none !important;
        -ms-overflow-style: none !important;
        scroll-behavior: auto !important;
      }
      ::-webkit-scrollbar {
        display: none !important;
        width: 0 !important;
        height: 0 !important;
      }
    `;
    document.head.appendChild(hideScrollbarStyleEl);

    // Identify fixed and sticky elements (only for window scroll, or inside container)
    fixedElements = [];
    if (activeScrollTarget.type === 'window') {
      const allEls = document.querySelectorAll('*');
      for (const el of allEls) {
        const computed = window.getComputedStyle(el);
        if (computed.position === 'fixed' || computed.position === 'sticky') {
          fixedElements.push({
            el,
            originalVisibility: el.style.visibility,
            originalOpacity: el.style.opacity
          });
        }
      }
    }

    await wait(220);

    // Re-verify dimensions after scroll to top
    if (activeScrollTarget.type === 'element') {
      activeScrollTarget.fullHeight = activeScrollTarget.element.scrollHeight;
      activeScrollTarget.viewportHeight = activeScrollTarget.element.clientHeight;
      const rect = activeScrollTarget.element.getBoundingClientRect();
      activeScrollTarget.rect = {
        x: Math.round(rect.left),
        y: Math.round(rect.top),
        width: Math.round(rect.width),
        height: Math.round(rect.height)
      };
    } else {
      const doc = document.documentElement;
      const body = document.body;
      activeScrollTarget.fullHeight = Math.max(
        doc ? doc.scrollHeight : 0,
        body ? body.scrollHeight : 0,
        doc ? doc.offsetHeight : 0,
        body ? body.offsetHeight : 0,
        window.innerHeight
      );
      activeScrollTarget.viewportHeight = doc ? doc.clientHeight : window.innerHeight;
      activeScrollTarget.viewportWidth = doc ? doc.clientWidth : window.innerWidth;
    }

    return {
      type: activeScrollTarget.type,
      fullHeight: activeScrollTarget.fullHeight,
      fullWidth: activeScrollTarget.fullWidth,
      viewportHeight: activeScrollTarget.viewportHeight,
      viewportWidth: activeScrollTarget.viewportWidth,
      rect: activeScrollTarget.rect,
      windowWidth: activeScrollTarget.windowWidth,
      windowHeight: activeScrollTarget.windowHeight,
      dpr: activeScrollTarget.dpr,
      title: activeScrollTarget.title,
      url: activeScrollTarget.url
    };
  }

  // Scroll step: supports window or inner scroll container
  async function scrollStep(y, stepIndex, totalSteps) {
    if (activeScrollTarget.type === 'element') {
      // Scroll the container instantly
      try {
        activeScrollTarget.element.scrollTo({ top: y, behavior: 'instant' });
      } catch (e) {
        activeScrollTarget.element.scrollTop = y;
      }
    } else {
      // Hide fixed elements on slices after the first one so sticky headers don't repeat
      if (stepIndex > 0) {
        for (const item of fixedElements) {
          if (item.el && item.el.style) item.el.style.visibility = 'hidden';
        }
      } else {
        for (const item of fixedElements) {
          if (item.el && item.el.style) item.el.style.visibility = item.originalVisibility || '';
        }
      }
      try {
        window.scrollTo({ left: 0, top: y, behavior: 'instant' });
      } catch (e) {
        window.scrollTo(0, y);
      }
    }

    // Wait for repaint & dynamic content
    await wait(200);

    return {
      success: true,
      currentY: activeScrollTarget.type === 'element' ? activeScrollTarget.element.scrollTop : window.scrollY
    };
  }

  // Clean up and restore original page state
  async function finishCapture() {
    // Restore fixed elements
    for (const item of fixedElements) {
      if (item.el && item.el.style) {
        item.el.style.visibility = item.originalVisibility || '';
        item.el.style.opacity = item.originalOpacity || '';
      }
    }
    fixedElements = [];

    // Remove hide scrollbar style
    if (hideScrollbarStyleEl && hideScrollbarStyleEl.parentNode) {
      hideScrollbarStyleEl.parentNode.removeChild(hideScrollbarStyleEl);
      hideScrollbarStyleEl = null;
    }

    // Restore scroll positions
    if (activeScrollTarget && activeScrollTarget.type === 'element') {
      activeScrollTarget.element.scrollTop = originalElementScrollTop;
    }
    window.scrollTo(originalScrollX, originalScrollY);

    return { success: true };
  }

  // Interactive Drag-to-Select Area Capture
  function startSelectionCapture() {
    return new Promise((resolve) => {
      const existing = document.getElementById('__fullpage_selection_overlay__');
      if (existing) existing.remove();

      const overlay = document.createElement('div');
      overlay.id = '__fullpage_selection_overlay__';
      overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        z-index: 2147483646;
        cursor: crosshair;
        background: rgba(0, 0, 0, 0.35);
        user-select: none;
      `;

      const box = document.createElement('div');
      box.style.cssText = `
        position: absolute;
        border: 2px dashed #6366f1;
        background: rgba(99, 102, 241, 0.15);
        display: none;
        pointer-events: none;
        box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.45);
      `;

      const tooltip = document.createElement('div');
      tooltip.style.cssText = `
        position: absolute;
        bottom: -32px;
        right: 0;
        background: #1e293b;
        color: #f8fafc;
        padding: 4px 8px;
        border-radius: 6px;
        font-size: 11px;
        font-family: sans-serif;
        font-weight: 600;
        white-space: nowrap;
      `;
      box.appendChild(tooltip);
      overlay.appendChild(box);
      document.body.appendChild(overlay);

      let isSelecting = false;
      let startX = 0;
      let startY = 0;

      function onMouseDown(e) {
        if (e.button !== 0) return;
        isSelecting = true;
        startX = e.clientX;
        startY = e.clientY;
        box.style.display = 'block';
        box.style.left = `${startX}px`;
        box.style.top = `${startY}px`;
        box.style.width = '0px';
        box.style.height = '0px';
      }

      function onMouseMove(e) {
        if (!isSelecting) return;
        const currentX = e.clientX;
        const currentY = e.clientY;

        const left = Math.min(startX, currentX);
        const top = Math.min(startY, currentY);
        const width = Math.abs(currentX - startX);
        const height = Math.abs(currentY - startY);

        box.style.left = `${left}px`;
        box.style.top = `${top}px`;
        box.style.width = `${width}px`;
        box.style.height = `${height}px`;
        tooltip.textContent = `${Math.round(width)} × ${Math.round(height)} px`;
      }

      function cleanup() {
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
        window.removeEventListener('keydown', onKeyDown);
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }

      function onMouseUp(e) {
        if (!isSelecting) return;
        isSelecting = false;

        const rect = box.getBoundingClientRect();
        cleanup();

        if (rect.width < 10 || rect.height < 10) {
          resolve({ cancelled: true });
          return;
        }

        const dpr = window.devicePixelRatio || 1;
        resolve({
          x: Math.round(rect.left * dpr),
          y: Math.round(rect.top * dpr),
          width: Math.round(rect.width * dpr),
          height: Math.round(rect.height * dpr),
          dpr,
          title: document.title || 'Selected Area',
          url: window.location.href
        });
      }

      function onKeyDown(e) {
        if (e.key === 'Escape') {
          cleanup();
          resolve({ cancelled: true });
        }
      }

      overlay.addEventListener('mousedown', onMouseDown);
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
      window.addEventListener('keydown', onKeyDown);
    });
  }

  // Global Page Keyboard Shortcut Listener
  // Menangkap Alt+Shift+S dan Ctrl+Shift+S langsung pada halaman web
  window.addEventListener('keydown', (e) => {
    const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
    if (activeTag === 'input' || activeTag === 'textarea' || (document.activeElement && document.activeElement.isContentEditable)) {
      return;
    }

    const isSKey = e.code === 'KeyS' || e.key === 'S' || e.key === 's';
    const isVKey = e.code === 'KeyV' || e.key === 'V' || e.key === 'v';

    if (e.shiftKey && (e.altKey || e.ctrlKey)) {
      if (isSKey) {
        e.preventDefault();
        e.stopPropagation();
        chrome.runtime.sendMessage({ action: 'CAPTURE_FULL_PAGE' }, () => {
          if (chrome.runtime.lastError) {}
        });
      } else if (isVKey) {
        e.preventDefault();
        e.stopPropagation();
        chrome.runtime.sendMessage({ action: 'CAPTURE_VISIBLE' }, () => {
          if (chrome.runtime.lastError) {}
        });
      }
    }
  }, true);

  function wait(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }
})();
