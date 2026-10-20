// Editor Main Controller
import { getCapture } from '../scripts/storage-helper.js';
import { CanvasEngine } from './canvas-engine.js';

document.addEventListener('DOMContentLoaded', async () => {
  // Elements
  const stageEl = document.getElementById('canvasStage');
  const baseCanvas = document.getElementById('baseCanvas');
  const overlayCanvas = document.getElementById('overlayCanvas');
  const stageLoader = document.getElementById('stageLoader');
  const loaderText = document.getElementById('loaderText');
  const fileTitle = document.getElementById('fileTitle');
  const fileDimensions = document.getElementById('fileDimensions');
  const zoomLevel = document.getElementById('zoomLevel');
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');

  // History and Zoom buttons
  const btnUndo = document.getElementById('btnUndo');
  const btnRedo = document.getElementById('btnRedo');
  const btnClear = document.getElementById('btnClear');
  const btnZoomIn = document.getElementById('btnZoomIn');
  const btnZoomOut = document.getElementById('btnZoomOut');
  const btnFitScreen = document.getElementById('btnFitScreen');

  // Export buttons
  const btnCopyClipboard = document.getElementById('btnCopyClipboard');
  const btnDownload = document.getElementById('btnDownload');

  // Tool Dock & Context Bar
  const dockBtns = document.querySelectorAll('.dock-btn');
  const colorSwatches = document.querySelectorAll('.color-swatch');
  const strokeBtns = document.querySelectorAll('.stroke-btn');
  const textSizeGroup = document.getElementById('textSizeGroup');
  const textSizeSelect = document.getElementById('textSizeSelect');
  const badgeGroup = document.getElementById('badgeGroup');
  const currentStepNum = document.getElementById('currentStepNum');
  const btnResetBadge = document.getElementById('btnResetBadge');
  const cropActionsGroup = document.getElementById('cropActionsGroup');
  const btnApplyCrop = document.getElementById('btnApplyCrop');
  const btnCancelCrop = document.getElementById('btnCancelCrop');

  // Initialize Canvas Engine
  const engine = new CanvasEngine(stageEl, baseCanvas, overlayCanvas);

  // Hook callbacks
  engine.onTransformChange = ({ scale }) => {
    zoomLevel.textContent = `${Math.round(scale * 100)}%`;
  };

  engine.onHistoryChange = () => {
    btnUndo.disabled = engine.annotations.length === 0;
    btnRedo.disabled = engine.redoStack.length === 0;
    currentStepNum.textContent = engine.stepNumber;
  };

  engine.onCropRectCreated = (rect) => {
    cropActionsGroup.style.display = 'flex';
  };

  // 1. Load capture from ID or fallback
  const urlParams = new URLSearchParams(window.location.search);
  const captureId = urlParams.get('id');

  if (captureId) {
    try {
      loaderText.textContent = 'Memuat data tangkapan layar...';
      const captureData = await getCapture(captureId);
      if (!captureData) throw new Error('Data tangkapan layar tidak ditemukan.');

      fileTitle.textContent = captureData.title || 'Screenshot';
      document.title = `${captureData.title || 'Screenshot'} - SnapScroll Editor`;

      if (captureData.type === 'fullpage') {
        loaderText.textContent = 'Menggabungkan potongan gambar (stitching)...';
        const stitchedImg = await stitchSlices(captureData);
        engine.loadImage(stitchedImg);
      } else if (captureData.type === 'selection') {
        loaderText.textContent = 'Memotong area pilihan...';
        const croppedImg = await cropSelection(captureData);
        engine.loadImage(croppedImg);
      } else {
        // Visible
        const img = await loadImageFromUrl(captureData.dataUrl);
        engine.loadImage(img);
      }

      fileDimensions.textContent = `${engine.originalWidth} × ${engine.originalHeight} px`;
      stageLoader.style.display = 'none';
    } catch (err) {
      console.error(err);
      loaderText.textContent = 'Gagal memuat gambar: ' + err.message;
    }
  } else {
    // If opened directly without capture ID, show a clean dropzone or demo canvas
    createBlankCanvas(engine);
    stageLoader.style.display = 'none';
    fileTitle.textContent = 'Kanvas Baru';
    fileDimensions.textContent = '1280 × 800 px';
  }

  // 2. Tool Dock Switching
  dockBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tool = btn.getAttribute('data-tool');
      dockBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      engine.setTool(tool);

      // Context bar display updates
      textSizeGroup.style.display = tool === 'text' ? 'flex' : 'none';
      badgeGroup.style.display = tool === 'badge' ? 'flex' : 'none';
      cropActionsGroup.style.display = tool === 'crop' && engine.cropRect ? 'flex' : 'none';

      if (tool === 'badge') {
        currentStepNum.textContent = engine.stepNumber;
      }
    });
  });

  // 3. Color Swatches
  colorSwatches.forEach((swatch) => {
    swatch.addEventListener('click', () => {
      const color = swatch.getAttribute('data-color');
      colorSwatches.forEach((s) => s.classList.remove('active'));
      swatch.classList.add('active');
      engine.strokeColor = color;
    });
  });

  // 4. Stroke Width Options
  strokeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const width = parseInt(btn.getAttribute('data-width'), 10);
      strokeBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      engine.strokeWidth = width;
    });
  });

  // 5. Text Size Select
  textSizeSelect.addEventListener('change', (e) => {
    engine.fontSize = parseInt(e.target.value, 10);
  });

  // 6. Badge Counter Reset
  btnResetBadge.addEventListener('click', () => {
    engine.stepNumber = 1;
    currentStepNum.textContent = '1';
    showToast('Nomor urut di-reset ke 1');
  });

  // 7. Crop Actions
  btnApplyCrop.addEventListener('click', () => {
    if (engine.cropRect) {
      engine.applyCrop(engine.cropRect);
      cropActionsGroup.style.display = 'none';
      fileDimensions.textContent = `${engine.originalWidth} × ${engine.originalHeight} px`;
      // Return to select tool
      const selectBtn = document.querySelector('.dock-btn[data-tool="select"]');
      if (selectBtn) selectBtn.click();
      showToast('Gambar berhasil dipotong!');
    }
  });

  btnCancelCrop.addEventListener('click', () => {
    engine.cropRect = null;
    engine.render();
    cropActionsGroup.style.display = 'none';
    const selectBtn = document.querySelector('.dock-btn[data-tool="select"]');
    if (selectBtn) selectBtn.click();
  });

  // 8. History & Zoom Actions
  btnUndo.addEventListener('click', () => engine.undo());
  btnRedo.addEventListener('click', () => engine.redo());
  btnClear.addEventListener('click', () => {
    if (confirm('Hapus semua coretan dan anotasi?')) {
      engine.clear();
      showToast('Semua anotasi dibersihkan');
    }
  });

  btnZoomIn.addEventListener('click', () => engine.setZoom(engine.scale * 1.2));
  btnZoomOut.addEventListener('click', () => engine.setZoom(engine.scale * 0.8));
  btnFitScreen.addEventListener('click', () => engine.fitToScreen());

  // 9. Export Actions
  // Copy to Clipboard
  btnCopyClipboard.addEventListener('click', async () => {
    try {
      const exportCanvas = engine.getExportCanvas();
      exportCanvas.toBlob(async (blob) => {
        if (!blob) throw new Error('Gagal mengonversi gambar.');
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob })
        ]);
        showToast('✓ Gambar berhasil disalin ke clipboard!');
      }, 'image/png');
    } catch (err) {
      console.error(err);
      showToast('Gagal menyalin gambar ke clipboard');
    }
  });

  // Download PNG
  btnDownload.addEventListener('click', () => {
    try {
      const exportCanvas = engine.getExportCanvas();
      const dataUrl = exportCanvas.toDataURL('image/png');
      const safeTitle = (fileTitle.textContent || 'screenshot')
        .replace(/[^a-z0-9]/gi, '_')
        .toLowerCase();
      const filename = `snap_${safeTitle}_${Date.now()}.png`;

      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      showToast('✓ Gambar berhasil diunduh!');
    } catch (err) {
      console.error(err);
      showToast('Gagal mengunduh gambar');
    }
  });

  // Toast Helper
  let toastTimer = null;
  function showToast(msg) {
    if (toastTimer) clearTimeout(toastTimer);
    toastMsg.textContent = msg;
    toast.classList.add('show');
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // Stitching Full Page Slices (Universal Window & SPA/Dashboard Support)
  async function stitchSlices(captureData) {
    const { slices, metrics } = captureData;
    if (!slices || slices.length === 0) {
      throw new Error('Tidak ada potongan gambar (slices) yang tersimpan.');
    }

    const dpr = metrics.dpr || 1;

    // Load first image slice to determine true pixel dimensions
    const firstImg = await loadImageFromUrl(slices[0].dataUrl);
    const slicePixelWidth = firstImg.naturalWidth;
    const slicePixelHeight = firstImg.naturalHeight;

    // Handle Inner Container Scroll (SPA / Dashboard like Kemendikdasmen)
    if (metrics.type === 'element' && metrics.rect) {
      const rect = metrics.rect;
      const bottomFooterHeight = Math.max(0, metrics.windowHeight - (rect.y + rect.height));
      const totalPixelHeight = Math.max(
        slicePixelHeight,
        Math.round((rect.y + metrics.fullHeight + bottomFooterHeight) * dpr)
      );
      const totalPixelWidth = slicePixelWidth;

      const stitchCanvas = document.createElement('canvas');
      stitchCanvas.width = totalPixelWidth;
      stitchCanvas.height = totalPixelHeight;
      const sctx = stitchCanvas.getContext('2d');

      // 1. Draw initial full-screen slice (captures header, sidebar, and top content)
      sctx.drawImage(firstImg, 0, 0);

      // 2. If there is a sidebar on the left (rect.x > 0), extend sidebar background cleanly to bottom
      if (rect.x > 0) {
        const sidebarW = Math.round(rect.x * dpr);
        const sampleH = Math.min(20, slicePixelHeight - 20);
        const sampleY = slicePixelHeight - sampleH;
        sctx.drawImage(
          firstImg,
          0, sampleY, sidebarW, sampleH,
          0, slicePixelHeight, sidebarW, Math.max(0, totalPixelHeight - slicePixelHeight)
        );
      }

      // 3. Draw each scrolled slice for the content container region
      const sx = Math.round(rect.x * dpr);
      const sy = Math.round(rect.y * dpr);
      const sw = Math.round(rect.width * dpr);
      const sh = Math.round(rect.height * dpr);

      for (let i = 0; i < slices.length; i++) {
        const slice = slices[i];
        const img = (i === 0) ? firstImg : await loadImageFromUrl(slice.dataUrl);

        let destY = Math.round((rect.y + slice.y) * dpr);
        if (slice.isLast || i === slices.length - 1) {
          destY = Math.round((rect.y + metrics.fullHeight - rect.height) * dpr);
          destY = Math.max(Math.round(rect.y * dpr), destY);
        }

        sctx.drawImage(img, sx, sy, sw, sh, sx, destY, sw, sh);
      }

      return stitchCanvas;
    }

    // Standard Window Full Page Stitching
    const totalPixelHeight = Math.max(slicePixelHeight, Math.round(metrics.fullHeight * dpr));
    const totalPixelWidth = slicePixelWidth;

    const stitchCanvas = document.createElement('canvas');
    stitchCanvas.width = totalPixelWidth;
    stitchCanvas.height = totalPixelHeight;
    const sctx = stitchCanvas.getContext('2d');

    // Draw slices in order
    for (let i = 0; i < slices.length; i++) {
      const slice = slices[i];
      const img = (i === 0) ? firstImg : await loadImageFromUrl(slice.dataUrl);

      let destY = Math.round(slice.y * dpr);
      // For last slice, ensure it aligns strictly to bottom
      if (slice.isLast || i === slices.length - 1) {
        destY = Math.max(0, totalPixelHeight - slicePixelHeight);
      }

      sctx.drawImage(img, 0, destY);
    }

    return stitchCanvas;
  }

  // Crop Selection
  async function cropSelection(captureData) {
    const { dataUrl, cropArea } = captureData;
    const img = await loadImageFromUrl(dataUrl);

    const cropCanvas = document.createElement('canvas');
    cropCanvas.width = cropArea.width;
    cropCanvas.height = cropArea.height;
    const ctx = cropCanvas.getContext('2d');

    ctx.drawImage(
      img,
      cropArea.x,
      cropArea.y,
      cropArea.width,
      cropArea.height,
      0,
      0,
      cropArea.width,
      cropArea.height
    );

    return cropCanvas;
  }

  function loadImageFromUrl(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = (e) => reject(new Error('Gagal memuat potongan gambar slice.'));
      img.src = url;
    });
  }

  function createBlankCanvas(engine) {
    const blankCanvas = document.createElement('canvas');
    blankCanvas.width = 1280;
    blankCanvas.height = 800;
    const ctx = blankCanvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 1280, 800);
    engine.loadImage(blankCanvas);
  }
});
