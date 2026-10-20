import jsQR from 'jsqr';
import type { TotpAccount } from '../types';

declare const BarcodeDetector: any;

// ── Migration & URI Parser (Protobuf & Otpauth) ──────────────────────────────

const B32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

function base32Encode(bytes: Uint8Array): string {
  let bits = 0;
  let value = 0;
  let output = '';
  for (let i = 0; i < bytes.length; i++) {
    value = (value << 8) | bytes[i];
    bits += 8;
    while (bits >= 5) {
      output += B32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) {
    output += B32_ALPHABET[(value << (5 - bits)) & 31];
  }
  return output;
}

function base64ToBytes(b64: string): Uint8Array {
  const clean = decodeURIComponent(b64.trim())
    .replace(/-/g, '+')
    .replace(/_/g, '/')
    .replace(/\s+/g, '');
  const padLen = (4 - (clean.length % 4)) % 4;
  const padded = clean + '='.repeat(padLen);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function utf8Decode(bytes: Uint8Array): string {
  try {
    return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
  } catch {
    let s = '';
    for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return s;
  }
}

function generateId(): string {
  return Date.now().toString(36) + '-' + Math.random().toString(36).substring(2, 10);
}

class ProtobufReader {
  bytes: Uint8Array;
  pos: number;

  constructor(bytes: Uint8Array) {
    this.bytes = bytes;
    this.pos = 0;
  }

  readVarint(): number {
    let result = 0;
    let shift = 0;
    while (this.pos < this.bytes.length) {
      const b = this.bytes[this.pos++];
      result += (b & 0x7f) * Math.pow(2, shift);
      if ((b & 0x80) === 0) return shift > 28 ? result : (result >>> 0);
      shift += 7;
      if (shift > 63) throw new Error('Varint too long');
    }
    throw new Error('Unexpected end of buffer');
  }

  readTag(): { field: number; wireType: number } {
    const tag = this.readVarint();
    return { field: tag >>> 3, wireType: tag & 7 };
  }

  readBytes(): Uint8Array {
    const len = this.readVarint();
    if (this.pos + len > this.bytes.length) throw new Error('Buffer overflow');
    const slice = this.bytes.subarray(this.pos, this.pos + len);
    this.pos += len;
    return slice;
  }

  skip(wireType: number) {
    if (wireType === 0) this.readVarint();
    else if (wireType === 2) this.readBytes();
    else if (wireType === 5) this.pos += 4;
    else if (wireType === 1) this.pos += 8;
  }
}

function parseOtpParameters(bytes: Uint8Array): TotpAccount {
  const reader = new ProtobufReader(bytes);
  const account: TotpAccount = {
    id: generateId(),
    secret: '',
    name: '',
    issuer: '',
    algorithm: 'SHA-1',
    digits: 6,
    type: 'TOTP',
    period: 30,
    counter: 0,
  };

  while (reader.pos < reader.bytes.length) {
    if (reader.bytes[reader.pos] === 0) break;
    const { field, wireType } = reader.readTag();
    if (field === 0) break;

    switch (field) {
      case 1:
        if (wireType === 2) account.secret = base32Encode(reader.readBytes());
        else reader.skip(wireType);
        break;
      case 2:
        if (wireType === 2) account.name = utf8Decode(reader.readBytes());
        else reader.skip(wireType);
        break;
      case 3:
        if (wireType === 2) account.issuer = utf8Decode(reader.readBytes());
        else reader.skip(wireType);
        break;
      case 4:
        if (wireType === 0) {
          const algoCode = reader.readVarint();
          const algoMap: Record<number, string> = { 1: 'SHA-1', 2: 'SHA-256', 3: 'SHA-512' };
          account.algorithm = algoMap[algoCode] || 'SHA-1';
        } else reader.skip(wireType);
        break;
      case 5:
        if (wireType === 0) {
          const d = reader.readVarint();
          account.digits = d === 2 ? 8 : 6;
        } else reader.skip(wireType);
        break;
      case 6:
        if (wireType === 0) {
          const typeCode = reader.readVarint();
          account.type = typeCode === 1 ? 'HOTP' : 'TOTP';
        } else reader.skip(wireType);
        break;
      case 7:
        if (wireType === 0) account.counter = reader.readVarint();
        else reader.skip(wireType);
        break;
      default:
        reader.skip(wireType);
    }
  }

  // Fallback label parsing
  if (account.name.includes(':') && !account.issuer) {
    const parts = account.name.split(':');
    account.issuer = parts[0].trim();
    account.name = parts.slice(1).join(':').trim();
  }

  return account;
}

function parseMigrationPayload(bytes: Uint8Array): TotpAccount[] {
  const reader = new ProtobufReader(bytes);
  const accounts: TotpAccount[] = [];

  while (reader.pos < reader.bytes.length) {
    if (reader.bytes[reader.pos] === 0) break;
    const { field, wireType } = reader.readTag();
    if (field === 0) break;

    if (field === 1 && wireType === 2) {
      accounts.push(parseOtpParameters(reader.readBytes()));
    } else {
      reader.skip(wireType);
    }
  }

  return accounts;
}

function parseMigrationUrl(urlString: string): TotpAccount[] {
  const trimmed = urlString.trim();
  const qIndex = trimmed.indexOf('?');
  if (qIndex === -1) throw new Error('Missing query parameter in migration URL');

  const queryString = trimmed.substring(qIndex + 1);
  let dataParam = '';
  const match = queryString.match(/(?:^|&)data=([^&]*)/i);
  if (match && match[1]) {
    dataParam = match[1];
  } else {
    const params = new URLSearchParams(queryString);
    dataParam = params.get('data') || '';
  }

  if (!dataParam) throw new Error('Parameter "data" tidak ditemukan');
  return parseMigrationPayload(base64ToBytes(dataParam));
}

function parseOtpauthUri(uri: string): TotpAccount[] {
  const trimmed = uri.trim();
  const schemeSplit = trimmed.substring('otpauth://'.length);
  const slashIndex = schemeSplit.indexOf('/');
  if (slashIndex === -1) throw new Error('Format otpauth tidak valid');

  const type = schemeSplit.substring(0, slashIndex).toUpperCase() === 'HOTP' ? 'HOTP' : 'TOTP';
  const qIndex = schemeSplit.indexOf('?');
  const labelPart = qIndex === -1 ? schemeSplit : schemeSplit.substring(0, qIndex);
  const params = new URLSearchParams(qIndex === -1 ? '' : schemeSplit.substring(qIndex + 1));

  let label = decodeURIComponent(labelPart.substring(slashIndex + 1));
  let issuer = params.get('issuer') || '';
  if (label.includes(':')) {
    const sep = label.indexOf(':');
    if (!issuer) issuer = label.substring(0, sep).trim();
    label = label.substring(sep + 1).trim();
  }

  const secret = (params.get('secret') || '').replace(/\s+/g, '').toUpperCase();
  if (!secret) throw new Error('Secret key tidak ditemukan dalam URI');

  const digits = parseInt(params.get('digits') || '6', 10);
  const period = parseInt(params.get('period') || '30', 10);
  const rawAlgo = (params.get('algorithm') || 'SHA1').toUpperCase();
  const algoMap: Record<string, string> = {
    SHA1: 'SHA-1',
    'SHA-1': 'SHA-1',
    SHA256: 'SHA-256',
    'SHA-256': 'SHA-256',
    SHA512: 'SHA-512',
    'SHA-512': 'SHA-512',
  };

  return [{
    id: generateId(),
    name: label || 'Akun Baru',
    issuer: issuer || 'Platform',
    secret,
    algorithm: algoMap[rawAlgo] || 'SHA-1',
    digits: digits === 8 ? 8 : 6,
    type,
    period: type === 'HOTP' ? undefined : (period >= 1 && period <= 120 ? period : 30),
  }];
}

export function parseAnyQrText(text: string): TotpAccount[] {
  const trimmed = (text || '').trim();
  if (!trimmed) throw new Error('Konten QR kosong');
  const lower = trimmed.toLowerCase();
  if (lower.startsWith('otpauth-migration://')) return parseMigrationUrl(trimmed);
  if (lower.startsWith('otpauth://')) return parseOtpauthUri(trimmed);
  return parseMigrationPayload(base64ToBytes(trimmed));
}

// ── QR Code Decoder from Image / Canvas ─────────────────────────────────────

export async function decodeQrFromImage(image: HTMLImageElement | HTMLCanvasElement): Promise<string> {
  // Pass 1: Try Native BarcodeDetector if available in Chrome/Edge
  if (typeof BarcodeDetector !== 'undefined') {
    try {
      const formats: string[] = await BarcodeDetector.getSupportedFormats();
      if (formats.includes('qr_code')) {
        const detector = new BarcodeDetector({ formats: ['qr_code'] });
        const codes = await detector.detect(image);
        if (codes && codes.length > 0 && codes[0].rawValue) {
          return codes[0].rawValue;
        }
      }
    } catch {
      // Fall through to jsQR if BarcodeDetector fails
    }
  }

  // Pass 2: jsQR decoding
  const origW = (image as HTMLImageElement).naturalWidth || image.width || 800;
  const origH = (image as HTMLImageElement).naturalHeight || image.height || 600;

  // Try different scale factors: full size, and if large, scaled down
  const scales = [1.0];
  if (origW > 1600 || origH > 1600) {
    scales.push(0.5, 0.75);
  } else if (origW > 1000 || origH > 1000) {
    scales.push(0.75, 0.5);
  }

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  if (ctx) {
    for (const scale of scales) {
      const w = Math.round(origW * scale);
      const h = Math.round(origH * scale);
      canvas.width = w;
      canvas.height = h;
      ctx.drawImage(image, 0, 0, w, h);
      const imgData = ctx.getImageData(0, 0, w, h);
      const result = jsQR(imgData.data, imgData.width, imgData.height, {
        inversionAttempts: 'attemptBoth',
      });
      if (result && result.data && result.data.trim()) {
        return result.data.trim();
      }
    }
  }

  throw new Error('QR Code tidak terdeteksi pada layar. Pastikan QR code terlihat jelas di tab browser.');
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Gagal memuat gambar screenshot'));
    img.src = src;
  });
}

/**
 * Scan QR Code from an image file / Blob or data URL
 */
export async function scanQrFromImageSource(src: string | Blob): Promise<{ rawText: string; accounts: TotpAccount[] }> {
  let url = '';
  let revoke = false;
  if (typeof src === 'string') {
    url = src;
  } else {
    url = URL.createObjectURL(src);
    revoke = true;
  }
  try {
    const img = await loadImage(url);
    const rawText = await decodeQrFromImage(img);
    const accounts = parseAnyQrText(rawText);
    if (!accounts || accounts.length === 0) {
      throw new Error('QR Code terdeteksi namun tidak berisi data 2FA/Google Authenticator yang valid.');
    }
    return { rawText, accounts };
  } finally {
    if (revoke) {
      try {
        URL.revokeObjectURL(url);
      } catch {
        // ignore
      }
    }
  }
}

/**
 * Capture visible tab in Chrome, decode QR, and extract TOTP accounts
 */
export async function captureAndScanActiveTab(): Promise<{ rawText: string; accounts: TotpAccount[] }> {
  if (typeof chrome === 'undefined' || !chrome.tabs || !chrome.tabs.captureVisibleTab) {
    throw new Error('Fitur ini membutuhkan akses ekstensi Chrome.');
  }

  const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!activeTab || !activeTab.id || (activeTab.url && (activeTab.url.startsWith('chrome://') || activeTab.url.startsWith('edge://')))) {
    throw new Error('Buka tab web biasa yang memuat QR code sebelum memindai layar.');
  }

  // Capture visible tab screenshot
  const screenshotUrl = await new Promise<string>((resolve, reject) => {
    chrome.tabs.captureVisibleTab(activeTab.windowId, { format: 'png' }, (dataUrl) => {
      if (chrome.runtime.lastError) {
        reject(new Error(chrome.runtime.lastError.message || 'Gagal menangkap layar'));
      } else if (!dataUrl) {
        reject(new Error('Layar tidak dapat ditangkap'));
      } else {
        resolve(dataUrl);
      }
    });
  });

  return await scanQrFromImageSource(screenshotUrl);
}
