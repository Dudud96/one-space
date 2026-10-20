// Canvas Annotation Engine for Full-Page Screenshots
// Self-contained, high-performance HTML5 Canvas drawing & annotation system

export class CanvasEngine {
  constructor(containerEl, baseCanvas, overlayCanvas) {
    this.container = containerEl;
    this.baseCanvas = baseCanvas;
    this.baseCtx = baseCanvas.getContext('2d');
    this.overlayCanvas = overlayCanvas;
    this.overlayCtx = overlayCanvas.getContext('2d');

    // Viewport transforms (Zoom & Pan)
    this.scale = 1;
    this.panX = 0;
    this.panY = 0;
    this.isPanning = false;
    this.panStartX = 0;
    this.panStartY = 0;

    // Active tool settings
    this.currentTool = 'select'; // 'select', 'pen', 'highlighter', 'arrow', 'rect', 'circle', 'text', 'badge', 'blur', 'crop'
    this.strokeColor = '#ef4444'; // default red
    this.strokeWidth = 4;
    this.fillColor = 'transparent';
    this.fontSize = 20;
    this.stepNumber = 1;

    // Annotation Elements and Undo/Redo History
    this.annotations = [];
    this.redoStack = [];

    // Interaction state
    this.isDrawing = false;
    this.drawStartX = 0;
    this.drawStartY = 0;
    this.currentPath = [];
    this.cropRect = null; // { x, y, w, h } when in crop mode

    // Event listeners
    this.initEvents();
  }

  // Set the base image (Image or OffscreenCanvas/Bitmap)
  loadImage(imgElement) {
    this.image = imgElement;
    this.originalWidth = imgElement.naturalWidth || imgElement.width;
    this.originalHeight = imgElement.naturalHeight || imgElement.height;

    // Set canvas internal resolution to original image resolution
    this.baseCanvas.width = this.originalWidth;
    this.baseCanvas.height = this.originalHeight;
    this.overlayCanvas.width = this.originalWidth;
    this.overlayCanvas.height = this.originalHeight;

    // Draw base image
    this.baseCtx.clearRect(0, 0, this.originalWidth, this.originalHeight);
    this.baseCtx.drawImage(imgElement, 0, 0);

    // Fit to container initially
    this.fitToScreen();
    this.render();
  }

  // Zoom to fit the entire image nicely inside viewport container
  fitToScreen() {
    if (!this.originalWidth || !this.originalHeight) return;
    const containerW = this.container.clientWidth - 48;
    const containerH = this.container.clientHeight - 48;

    const scaleX = containerW / this.originalWidth;
    const scaleY = containerH / this.originalHeight;

    // For long full-page screenshots, fitting width often provides the best viewing experience
    this.scale = Math.min(scaleX, 1);
    if (this.scale * this.originalHeight < containerH) {
      // If it fits vertically too
      this.scale = Math.min(scaleX, scaleY, 1);
    }
    this.scale = Math.max(0.05, Math.min(this.scale, 3.0));

    // Center image
    this.panX = Math.max(24, (this.container.clientWidth - this.originalWidth * this.scale) / 2);
    this.panY = 24;

    this.applyTransform();
  }

  // Set zoom level relative to a focal point
  setZoom(newScale, focalX, focalY) {
    newScale = Math.max(0.05, Math.min(newScale, 5.0));

    if (focalX === undefined || focalY === undefined) {
      focalX = this.container.clientWidth / 2;
      focalY = this.container.clientHeight / 2;
    }

    const mouseImgX = (focalX - this.panX) / this.scale;
    const mouseImgY = (focalY - this.panY) / this.scale;

    this.scale = newScale;
    this.panX = focalX - mouseImgX * this.scale;
    this.panY = focalY - mouseImgY * this.scale;

    this.applyTransform();
  }

  applyTransform() {
    const transform = `translate(${this.panX}px, ${this.panY}px) scale(${this.scale})`;
    this.baseCanvas.style.transform = transform;
    this.overlayCanvas.style.transform = transform;

    if (this.onTransformChange) {
      this.onTransformChange({
        scale: this.scale,
        panX: this.panX,
        panY: this.panY
      });
    }
  }

  // Coordinate conversion: Client viewport -> Canvas image coordinates
  clientToCanvas(clientX, clientY) {
    const rect = this.container.getBoundingClientRect();
    const xInContainer = clientX - rect.left;
    const yInContainer = clientY - rect.top;

    const canvasX = (xInContainer - this.panX) / this.scale;
    const canvasY = (yInContainer - this.panY) / this.scale;

    return {
      x: Math.round(canvasX),
      y: Math.round(canvasY)
    };
  }

  // Initialize mouse & touch events
  initEvents() {
    // Wheel zoom & pan
    this.container.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        // Zoom
        const zoomDelta = e.deltaY > 0 ? 0.9 : 1.1;
        this.setZoom(this.scale * zoomDelta, e.clientX, e.clientY);
      } else {
        // Pan
        this.panX -= e.deltaX;
        this.panY -= e.deltaY;
        this.applyTransform();
      }
    }, { passive: false });

    // Pointer down
    this.container.addEventListener('mousedown', (e) => {
      // Middle click or spacebar held down or tool is 'select' -> Pan
      if (e.button === 1 || this.currentTool === 'select' || e.spaceKey || this.isSpacePressed) {
        this.isPanning = true;
        this.panStartX = e.clientX - this.panX;
        this.panStartY = e.clientY - this.panY;
        this.container.style.cursor = 'grabbing';
        return;
      }

      if (e.button !== 0) return; // Only left click for drawing

      const pos = this.clientToCanvas(e.clientX, e.clientY);
      this.isDrawing = true;
      this.drawStartX = pos.x;
      this.drawStartY = pos.y;

      if (this.currentTool === 'pen' || this.currentTool === 'highlighter') {
        this.currentPath = [{ x: pos.x, y: pos.y }];
      } else if (this.currentTool === 'text') {
        this.spawnTextInput(e.clientX, e.clientY, pos.x, pos.y);
        this.isDrawing = false;
      } else if (this.currentTool === 'badge') {
        this.addAnnotation({
          type: 'badge',
          x: pos.x,
          y: pos.y,
          number: this.stepNumber++,
          color: this.strokeColor,
          size: Math.max(24, this.strokeWidth * 6)
        });
        this.isDrawing = false;
        this.render();
      }
    });

    // Pointer move
    window.addEventListener('mousemove', (e) => {
      if (this.isPanning) {
        this.panX = e.clientX - this.panStartX;
        this.panY = e.clientY - this.panStartY;
        this.applyTransform();
        return;
      }

      if (!this.isDrawing) return;

      const pos = this.clientToCanvas(e.clientX, e.clientY);

      if (this.currentTool === 'pen' || this.currentTool === 'highlighter') {
        this.currentPath.push({ x: pos.x, y: pos.y });
        this.drawPreview();
      } else {
        // Shapes preview (arrow, rect, circle, blur, crop)
        this.drawShapePreview(this.drawStartX, this.drawStartY, pos.x, pos.y);
      }
    });

    // Pointer up
    window.addEventListener('mouseup', (e) => {
      if (this.isPanning) {
        this.isPanning = false;
        this.container.style.cursor = this.currentTool === 'select' ? 'grab' : 'crosshair';
      }

      if (!this.isDrawing) return;
      this.isDrawing = false;

      const pos = this.clientToCanvas(e.clientX, e.clientY);
      const endX = pos.x;
      const endY = pos.y;

      // Ignore accidental tiny clicks
      const dist = Math.hypot(endX - this.drawStartX, endY - this.drawStartY);

      if (this.currentTool === 'pen' || this.currentTool === 'highlighter') {
        if (this.currentPath.length > 1) {
          this.addAnnotation({
            type: this.currentTool,
            points: [...this.currentPath],
            color: this.strokeColor,
            width: this.currentTool === 'highlighter' ? this.strokeWidth * 4 : this.strokeWidth,
            alpha: this.currentTool === 'highlighter' ? 0.38 : 1.0
          });
        }
      } else if (dist > 3) {
        if (this.currentTool === 'arrow') {
          this.addAnnotation({
            type: 'arrow',
            x1: this.drawStartX,
            y1: this.drawStartY,
            x2: endX,
            y2: endY,
            color: this.strokeColor,
            width: this.strokeWidth
          });
        } else if (this.currentTool === 'rect') {
          this.addAnnotation({
            type: 'rect',
            x: Math.min(this.drawStartX, endX),
            y: Math.min(this.drawStartY, endY),
            w: Math.abs(endX - this.drawStartX),
            h: Math.abs(endY - this.drawStartY),
            color: this.strokeColor,
            fill: this.fillColor,
            width: this.strokeWidth
          });
        } else if (this.currentTool === 'circle') {
          this.addAnnotation({
            type: 'circle',
            cx: (this.drawStartX + endX) / 2,
            cy: (this.drawStartY + endY) / 2,
            rx: Math.abs(endX - this.drawStartX) / 2,
            ry: Math.abs(endY - this.drawStartY) / 2,
            color: this.strokeColor,
            fill: this.fillColor,
            width: this.strokeWidth
          });
        } else if (this.currentTool === 'blur') {
          this.addAnnotation({
            type: 'blur',
            x: Math.min(this.drawStartX, endX),
            y: Math.min(this.drawStartY, endY),
            w: Math.abs(endX - this.drawStartX),
            h: Math.abs(endY - this.drawStartY),
            pixelSize: Math.max(8, this.strokeWidth * 3)
          });
        } else if (this.currentTool === 'crop') {
          this.cropRect = {
            x: Math.max(0, Math.min(this.drawStartX, endX)),
            y: Math.max(0, Math.min(this.drawStartY, endY)),
            w: Math.min(this.originalWidth, Math.abs(endX - this.drawStartX)),
            h: Math.min(this.originalHeight, Math.abs(endY - this.drawStartY))
          };
          if (this.onCropRectCreated) this.onCropRectCreated(this.cropRect);
        }
      }

      this.currentPath = [];
      this.render();
    });

    // Keyboard Shortcuts: Spacebar for pan, Ctrl+Z for undo, Ctrl+Y for redo
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space' && !this.isSpacePressed && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        this.isSpacePressed = true;
        this.container.style.cursor = 'grab';
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.preventDefault();
        this.undo();
      }
      if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.shiftKey && e.key === 'Z'))) {
        e.preventDefault();
        this.redo();
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'Space') {
        this.isSpacePressed = false;
        this.container.style.cursor = this.currentTool === 'select' ? 'grab' : 'crosshair';
      }
    });
  }

  // Set active tool
  setTool(tool) {
    this.currentTool = tool;
    this.container.style.cursor = tool === 'select' ? 'grab' : 'crosshair';
    if (tool !== 'crop') {
      this.cropRect = null;
      this.render();
    }
  }

  // Add an annotation and record to history
  addAnnotation(item) {
    this.annotations.push(item);
    this.redoStack = []; // clear redo on new action
    if (this.onHistoryChange) this.onHistoryChange();
  }

  undo() {
    if (this.annotations.length === 0) return;
    const removed = this.annotations.pop();
    this.redoStack.push(removed);
    this.render();
    if (this.onHistoryChange) this.onHistoryChange();
  }

  redo() {
    if (this.redoStack.length === 0) return;
    const restored = this.redoStack.pop();
    this.annotations.push(restored);
    this.render();
    if (this.onHistoryChange) this.onHistoryChange();
  }

  clear() {
    if (this.annotations.length === 0) return;
    this.annotations = [];
    this.redoStack = [];
    this.stepNumber = 1;
    this.render();
    if (this.onHistoryChange) this.onHistoryChange();
  }

  // Spawn inline editable text element
  spawnTextInput(clientX, clientY, canvasX, canvasY) {
    const existing = document.getElementById('__canvas_text_input__');
    if (existing) existing.remove();

    const input = document.createElement('textarea');
    input.id = '__canvas_text_input__';
    input.placeholder = 'Ketik teks di sini...';
    input.style.cssText = `
      position: absolute;
      left: ${clientX}px;
      top: ${clientY}px;
      z-index: 9999;
      font-size: ${Math.max(14, this.fontSize * this.scale)}px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-weight: 600;
      color: ${this.strokeColor};
      background: rgba(15, 23, 42, 0.85);
      border: 2px dashed ${this.strokeColor};
      border-radius: 6px;
      padding: 6px 10px;
      outline: none;
      resize: both;
      min-width: 140px;
      min-height: 40px;
      backdrop-filter: blur(8px);
      box-shadow: 0 4px 20px rgba(0,0,0,0.5);
    `;

    document.body.appendChild(input);
    input.focus();

    const commit = () => {
      const text = input.value.trim();
      if (text) {
        this.addAnnotation({
          type: 'text',
          text,
          x: canvasX,
          y: canvasY,
          color: this.strokeColor,
          size: this.fontSize
        });
        this.render();
      }
      input.remove();
    };

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey || !e.shiftKey)) {
        e.preventDefault();
        commit();
      } else if (e.key === 'Escape') {
        input.remove();
      }
    });

    input.addEventListener('blur', commit);
  }

  // Apply crop to the base image
  applyCrop(rect) {
    if (!rect || rect.w < 10 || rect.h < 10) return;

    // Create cropped canvas
    const croppedCanvas = document.createElement('canvas');
    croppedCanvas.width = rect.w;
    croppedCanvas.height = rect.h;
    const cctx = croppedCanvas.getContext('2d');

    // First render all current base + annotations onto cropped canvas
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = this.originalWidth;
    tempCanvas.height = this.originalHeight;
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx.drawImage(this.baseCanvas, 0, 0);
    this.drawAnnotationsOnCtx(tempCtx);

    cctx.drawImage(tempCanvas, rect.x, rect.y, rect.w, rect.h, 0, 0, rect.w, rect.h);

    // Update base image
    this.loadImage(croppedCanvas);
    this.annotations = [];
    this.redoStack = [];
    this.cropRect = null;
    this.setTool('select');
  }

  // Render main overlay canvas
  render() {
    this.overlayCtx.clearRect(0, 0, this.overlayCanvas.width, this.overlayCanvas.height);
    this.drawAnnotationsOnCtx(this.overlayCtx);

    // If crop overlay active
    if (this.currentTool === 'crop' && this.cropRect) {
      this.drawCropOverlay(this.overlayCtx, this.cropRect);
    }
  }

  // Draw annotations on given context (for live rendering or exporting)
  drawAnnotationsOnCtx(ctx) {
    for (const item of this.annotations) {
      ctx.save();
      switch (item.type) {
        case 'pen':
        case 'highlighter':
          this.renderPath(ctx, item);
          break;
        case 'arrow':
          this.renderArrow(ctx, item.x1, item.y1, item.x2, item.y2, item.color, item.width);
          break;
        case 'rect':
          this.renderRect(ctx, item);
          break;
        case 'circle':
          this.renderCircle(ctx, item);
          break;
        case 'text':
          this.renderText(ctx, item);
          break;
        case 'badge':
          this.renderBadge(ctx, item);
          break;
        case 'blur':
          this.renderBlur(ctx, item);
          break;
      }
      ctx.restore();
    }
  }

  renderPath(ctx, item) {
    if (!item.points || item.points.length < 2) return;
    ctx.beginPath();
    ctx.strokeStyle = item.color;
    ctx.lineWidth = item.width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.globalAlpha = item.alpha || 1.0;

    ctx.moveTo(item.points[0].x, item.points[0].y);
    for (let i = 1; i < item.points.length; i++) {
      ctx.lineTo(item.points[i].x, item.points[i].y);
    }
    ctx.stroke();
  }

  renderArrow(ctx, x1, y1, x2, y2, color, width) {
    const headLength = Math.max(16, width * 3.5);
    const angle = Math.atan2(y2 - y1, x2 - x1);

    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Main line
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    // Arrowhead
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(
      x2 - headLength * Math.cos(angle - Math.PI / 6),
      y2 - headLength * Math.sin(angle - Math.PI / 6)
    );
    ctx.lineTo(
      x2 - (headLength * 0.7) * Math.cos(angle),
      y2 - (headLength * 0.7) * Math.sin(angle)
    );
    ctx.lineTo(
      x2 - headLength * Math.cos(angle + Math.PI / 6),
      y2 - headLength * Math.sin(angle + Math.PI / 6)
    );
    ctx.closePath();
    ctx.fill();
  }

  renderRect(ctx, item) {
    ctx.strokeStyle = item.color;
    ctx.lineWidth = item.width;
    ctx.lineJoin = 'round';

    if (item.fill && item.fill !== 'transparent') {
      ctx.fillStyle = item.fill;
      ctx.fillRect(item.x, item.y, item.w, item.h);
    }
    ctx.strokeRect(item.x, item.y, item.w, item.h);
  }

  renderCircle(ctx, item) {
    ctx.strokeStyle = item.color;
    ctx.lineWidth = item.width;
    ctx.beginPath();
    ctx.ellipse(item.cx, item.cy, item.rx, item.ry, 0, 0, Math.PI * 2);

    if (item.fill && item.fill !== 'transparent') {
      ctx.fillStyle = item.fill;
      ctx.fill();
    }
    ctx.stroke();
  }

  renderText(ctx, item) {
    ctx.font = `bold ${item.size}px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`;
    const lines = item.text.split('\n');
    const lineHeight = item.size * 1.3;

    // Measure text width for background pill
    let maxWidth = 0;
    for (const line of lines) {
      const w = ctx.measureText(line).width;
      if (w > maxWidth) maxWidth = w;
    }

    const pad = 8;
    const boxW = maxWidth + pad * 2;
    const boxH = lines.length * lineHeight + pad * 2;

    // Draw background pill for maximum readability
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    this.roundRect(ctx, item.x - pad, item.y - item.size, boxW, boxH, 6);
    ctx.fill();

    // Border around text pill
    ctx.strokeStyle = item.color;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Draw text lines
    ctx.fillStyle = '#ffffff';
    lines.forEach((line, idx) => {
      ctx.fillText(line, item.x, item.y + idx * lineHeight);
    });
  }

  renderBadge(ctx, item) {
    const r = item.size / 2;
    // Shadow
    ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;

    // Outer Circle
    ctx.fillStyle = item.color;
    ctx.beginPath();
    ctx.arc(item.x, item.y, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowColor = 'transparent';

    // White Border
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Number text
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${Math.round(r * 1.1)}px -apple-system, BlinkMacSystemFont, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(item.number.toString(), item.x, item.y);
  }

  // Pixelate / Blur sensitive information
  renderBlur(ctx, item) {
    const { x, y, w, h, pixelSize } = item;
    if (w <= 0 || h <= 0) return;

    // Get pixel data from base canvas
    const imgData = this.baseCtx.getImageData(x, y, w, h);
    const data = imgData.data;

    for (let py = 0; py < h; py += pixelSize) {
      for (let px = 0; px < w; px += pixelSize) {
        // Sample average color in block
        let r = 0, g = 0, b = 0, count = 0;
        for (let dy = 0; dy < pixelSize && py + dy < h; dy++) {
          for (let dx = 0; dx < pixelSize && px + dx < w; dx++) {
            const idx = ((py + dy) * w + (px + dx)) * 4;
            r += data[idx];
            g += data[idx + 1];
            b += data[idx + 2];
            count++;
          }
        }
        r = Math.round(r / count);
        g = Math.round(g / count);
        b = Math.round(b / count);

        // Fill the entire block with average color
        for (let dy = 0; dy < pixelSize && py + dy < h; dy++) {
          for (let dx = 0; dx < pixelSize && px + dx < w; dx++) {
            const idx = ((py + dy) * w + (px + dx)) * 4;
            data[idx] = r;
            data[idx + 1] = g;
            data[idx + 2] = b;
          }
        }
      }
    }

    ctx.putImageData(imgData, x, y);
  }

  // Helper for rounded rectangle
  roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  // Live drawing preview during drag
  drawPreview() {
    this.render();
    if (this.currentPath.length < 2) return;
    this.renderPath(this.overlayCtx, {
      points: this.currentPath,
      color: this.strokeColor,
      width: this.currentTool === 'highlighter' ? this.strokeWidth * 4 : this.strokeWidth,
      alpha: this.currentTool === 'highlighter' ? 0.38 : 1.0
    });
  }

  drawShapePreview(x1, y1, x2, y2) {
    this.render();
    const ctx = this.overlayCtx;
    ctx.save();

    if (this.currentTool === 'arrow') {
      this.renderArrow(ctx, x1, y1, x2, y2, this.strokeColor, this.strokeWidth);
    } else if (this.currentTool === 'rect') {
      this.renderRect(ctx, {
        x: Math.min(x1, x2),
        y: Math.min(y1, y2),
        w: Math.abs(x2 - x1),
        h: Math.abs(y2 - y1),
        color: this.strokeColor,
        fill: this.fillColor,
        width: this.strokeWidth
      });
    } else if (this.currentTool === 'circle') {
      this.renderCircle(ctx, {
        cx: (x1 + x2) / 2,
        cy: (y1 + y2) / 2,
        rx: Math.abs(x2 - x1) / 2,
        ry: Math.abs(y2 - y1) / 2,
        color: this.strokeColor,
        fill: this.fillColor,
        width: this.strokeWidth
      });
    } else if (this.currentTool === 'blur') {
      ctx.strokeStyle = '#6366f1';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.fillStyle = 'rgba(99, 102, 241, 0.2)';
      const bx = Math.min(x1, x2);
      const by = Math.min(y1, y2);
      const bw = Math.abs(x2 - x1);
      const bh = Math.abs(y2 - y1);
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeRect(bx, by, bw, bh);
    } else if (this.currentTool === 'crop') {
      this.drawCropOverlay(ctx, {
        x: Math.min(x1, x2),
        y: Math.min(y1, y2),
        w: Math.abs(x2 - x1),
        h: Math.abs(y2 - y1)
      });
    }

    ctx.restore();
  }

  drawCropOverlay(ctx, rect) {
    // Dim background outside crop box
    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.fillRect(0, 0, this.originalWidth, rect.y);
    ctx.fillRect(0, rect.y, rect.x, rect.h);
    ctx.fillRect(rect.x + rect.w, rect.y, this.originalWidth - (rect.x + rect.w), rect.h);
    ctx.fillRect(0, rect.y + rect.h, this.originalWidth, this.originalHeight - (rect.y + rect.h));

    // Crop box outline
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.strokeRect(rect.x, rect.y, rect.w, rect.h);

    // Rule of thirds grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(rect.x + rect.w / 3, rect.y);
    ctx.lineTo(rect.x + rect.w / 3, rect.y + rect.h);
    ctx.moveTo(rect.x + (rect.w * 2) / 3, rect.y);
    ctx.lineTo(rect.x + (rect.w * 2) / 3, rect.y + rect.h);
    ctx.moveTo(rect.x, rect.y + rect.h / 3);
    ctx.lineTo(rect.x + rect.w, rect.y + rect.h / 3);
    ctx.moveTo(rect.x, rect.y + (rect.h * 2) / 3);
    ctx.lineTo(rect.x + rect.w, rect.y + (rect.h * 2) / 3);
    ctx.stroke();
  }

  // Export merged high-res image
  getExportCanvas() {
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = this.originalWidth;
    exportCanvas.height = this.originalHeight;
    const exportCtx = exportCanvas.getContext('2d');

    // Draw base screenshot
    exportCtx.drawImage(this.baseCanvas, 0, 0);

    // Draw all vector annotations
    this.drawAnnotationsOnCtx(exportCtx);

    return exportCanvas;
  }
}
