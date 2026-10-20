'use strict';

/* exported base32Encode, base32Decode, parseMigrationUrl, parseMigrationPayload, parseOtpauthUri, parseAnyInput */


const B32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

/**
 * Base32 encode (RFC 4648, no padding kept simple) -> string
 * @param {Uint8Array} bytes
 * @returns {string}
 */
function base32Encode(bytes) {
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

/**
 * Base32 decode -> Uint8Array
 * @param {string} str
 * @returns {Uint8Array}
 */
function base32Decode(str) {
  const clean = str.replace(/=+$/g, '').replace(/\s+/g, '').toUpperCase();
  let bits = 0;
  let value = 0;
  const output = [];
  for (let i = 0; i < clean.length; i++) {
    const idx = B32_ALPHABET.indexOf(clean[i]);
    if (idx === -1) continue;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      output.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return new Uint8Array(output);
}

/**
 * Minimal Protobuf reader (wire format).
 */
class ProtobufReader {
  /**
   * @param {Uint8Array} bytes
   */
  constructor(bytes) {
    this.bytes = bytes;
    this.pos = 0;
  }

  get eof() {
    return this.pos >= this.bytes.length;
  }

  /**
   * Read unsigned varint.
   * @returns {number}
   */
  readVarint() {
    let result = 0;
    let shift = 0;
    while (this.pos < this.bytes.length) {
      const b = this.bytes[this.pos++];
      result += (b & 0x7f) * Math.pow(2, shift);
      if ((b & 0x80) === 0) {
        return shift > 28 ? result : (result >>> 0);
      }
      shift += 7;
      if (shift > 63) throw new Error('Varint too long');
    }
    throw new Error('Unexpected end of buffer');
  }

  /**
   * Read tag -> { field, wireType }
   * @returns {{field: number, wireType: number}}
   */
  readTag() {
    const tag = this.readVarint();
    return { field: tag >>> 3, wireType: tag & 7 };
  }

  /**
   * Read length-delimited payload -> Uint8Array
   * @returns {Uint8Array}
   */
  readBytes() {
    const len = this.readVarint();
    if (this.pos + len > this.bytes.length) {
      throw new Error(`Data payload terpotong (butuh ${len} bytes, sisa ${this.bytes.length - this.pos} bytes)`);
    }
    const chunk = this.bytes.subarray(this.pos, this.pos + len);
    this.pos += len;
    return chunk;
  }

  /**
   * Skip unknown field based on wire type.
   * @param {number} wireType
   */
  skip(wireType) {
    switch (wireType) {
      case 0:
        this.readVarint();
        break;
      case 1:
        if (this.pos + 8 > this.bytes.length) throw new Error('Unexpected end of buffer');
        this.pos += 8;
        break;
      case 2: {
        const len = this.readVarint();
        if (this.pos + len > this.bytes.length) throw new Error('Unexpected end of buffer');
        this.pos += len;
        break;
      }
      case 3:
      case 4:
        break; // deprecated groups
      case 5:
        if (this.pos + 4 > this.bytes.length) throw new Error('Unexpected end of buffer');
        this.pos += 4;
        break;
      default:
        throw new Error('Unsupported wire type: ' + wireType);
    }
  }
}

/**
 * Decode UTF-8 bytes -> string.
 * @param {Uint8Array} bytes
 * @returns {string}
 */
function utf8Decode(bytes) {
  return new TextDecoder('utf-8').decode(bytes);
}

/**
 * MigrationPayload proto schema (google_authenticator export):
 * message MigrationPayload {
 *   enum Algorithm { UNSPECIFIED=0; SHA1=1; SHA256=2; SHA512=3; MD5=4; }
 *   enum OtpType { UNSPECIFIED=0; HOTP=1; TOTP=2; }
 *   message OtpParameters {
 *     bytes secret = 1;
 *     string name = 2;
 *     string issuer = 3;
 *     Algorithm algorithm = 4;  // enum -> varint
 *     int32 digits = 5;
 *     OtpType type = 6;         // enum -> varint
 *     int64 counter = 7;        // varint (HOTP)
 *   }
 *   repeated OtpParameters otp_parameters = 1;
 *   int32 version = 2;
 *   int32 batch_size = 3;
 *   int32 batch_index = 4;
 *   int32 batch_id = 5;
 * }
 */
const GA_ALGO_NAMES = { 0: 'SHA-1', 1: 'SHA-1', 2: 'SHA-256', 3: 'SHA-512', 4: 'MD5' };
const GA_TYPE_NAMES = { 0: 'TOTP', 1: 'HOTP', 2: 'TOTP' };

/**
 * Parse otpauth-migration:// URL -> list of accounts.
 * @param {string} urlString raw URL text from exported QR
 * @returns {Array<object>} parsed accounts
 */
function parseMigrationUrl(urlString) {
  const trimmed = urlString.trim();
  const marker = 'otpauth-migration://';
  if (trimmed.toLowerCase().indexOf(marker) !== 0) {
    throw new Error('URL must start with otpauth-migration://');
  }

  const qIndex = trimmed.indexOf('?');
  if (qIndex === -1) throw new Error('Missing query parameters');

  const queryString = trimmed.substring(qIndex + 1);

  // CRITICAL: Do NOT use URLSearchParams directly because it converts '+' to ' ' (space)!
  // In Base64, '+' is a valid character and converting it to space ruins the buffer!
  let dataParam = '';
  const match = queryString.match(/(?:^|&)data=([^&]*)/i);
  if (match && match[1]) {
    dataParam = match[1];
  } else {
    const params = new URLSearchParams(queryString);
    dataParam = params.get('data') || '';
  }

  if (!dataParam) throw new Error('Missing "data" query parameter');

  try {
    const data = base64ToBytes(dataParam);
    return parseMigrationPayload(data);
  } catch (e) {
    throw new Error(e.message || 'Invalid migration data parameter');
  }
}

/**
 * Base64 -> bytes. Handles standard and URL-safe alphabets, with/without padding,
 * and preserves '+' characters that may have been URL-decoded into spaces.
 * @param {string} b64
 * @returns {Uint8Array}
 */
function base64ToBytes(b64) {
  let decoded = b64;
  if (b64.includes('%')) {
    try {
      decoded = decodeURIComponent(b64);
    } catch (e) {
      decoded = b64;
    }
  }

  // Base64 has no spaces! Any space was originally a '+' that was turned into space by URL parsers.
  let normalized = decoded
    .replace(/ /g, '+')
    .replace(/-/g, '+')
    .replace(/_/g, '/')
    .replace(/[\r\n\t]/g, '');

  // Add padding if missing
  const pad = (4 - (normalized.length % 4)) % 4;
  if (pad) {
    normalized += '='.repeat(pad);
  }

  const binary = atob(normalized);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Parse binary MigrationPayload.
 * @param {Uint8Array} bytes
 * @returns {Array<object>}
 */
function parseMigrationPayload(bytes) {
  const reader = new ProtobufReader(bytes);
  const accounts = [];
  let version = 0;
  let batchSize = 1;
  let batchIndex = 0;
  let batchId = 0;

  while (reader.pos < reader.bytes.length) {
    // If remaining bytes are padding 0s, stop
    if (reader.bytes[reader.pos] === 0) {
      let onlyZeros = true;
      for (let i = reader.pos; i < reader.bytes.length; i++) {
        if (reader.bytes[i] !== 0) {
          onlyZeros = false;
          break;
        }
      }
      if (onlyZeros) break;
    }

    const { field, wireType } = reader.readTag();
    if (field === 0) break; // invalid field 0 in protobuf

    if (field === 1 && wireType === 2) {
      accounts.push(parseOtpParameters(reader.readBytes()));
    } else if (field === 2 && wireType === 0) {
      version = reader.readVarint();
    } else if (field === 3 && wireType === 0) {
      batchSize = reader.readVarint();
    } else if (field === 4 && wireType === 0) {
      batchIndex = reader.readVarint();
    } else if (field === 5 && wireType === 0) {
      batchId = reader.readVarint();
    } else {
      reader.skip(wireType);
    }
  }

  // Attach batch metadata for multi-QR detection
  accounts.batchInfo = {
    version,
    batchSize,
    batchIndex,
    batchId,
  };

  return accounts;
}

/**
 * Parse OtpParameters submessage.
 * @param {Uint8Array} bytes
 * @returns {object}
 */
function parseOtpParameters(bytes) {
  const reader = new ProtobufReader(bytes);
  const account = {
    id: generateId(),
    secret: '',
    name: '',
    issuer: '',
    algorithm: 'SHA-1',
    digits: 6,
    type: 'TOTP',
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
          const algo = reader.readVarint();
          account.algorithm = GA_ALGO_NAMES[algo] || 'SHA-1';
        } else reader.skip(wireType);
        break;
      case 5:
        if (wireType === 0) {
          const d = reader.readVarint();
          if (d === 6 || d === 8) account.digits = d;
        } else reader.skip(wireType);
        break;
      case 6:
        if (wireType === 0) {
          const t = reader.readVarint();
          account.type = GA_TYPE_NAMES[t] || 'TOTP';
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

  if (!account.issuer && account.name.indexOf(':') !== -1) {
    const sep = account.name.indexOf(':');
    account.issuer = account.name.substring(0, sep).trim();
    account.name = account.name.substring(sep + 1).trim();
  }

  if (!account.secret) throw new Error('OTP entry missing secret');
  return account;
}

/**
 * Generate simple unique id.
 * @returns {string}
 */
function generateId() {
  return Date.now().toString(36) + '-' + Math.random().toString(36).substring(2, 10);
}

/**
 * Parse otpauth:// URI (standard TOTP/HOTP URI) as bonus input format.
 * @param {string} uri
 * @returns {Array<object>}
 */
function parseOtpauthUri(uri) {
  const trimmed = uri.trim();
  if (trimmed.toLowerCase().indexOf('otpauth://') !== 0) {
    throw new Error('Not an otpauth:// URI');
  }
  const schemeSplit = trimmed.substring('otpauth://'.length);
  const slashIndex = schemeSplit.indexOf('/');
  if (slashIndex === -1) throw new Error('Malformed otpauth URI');

  const type = schemeSplit.substring(0, slashIndex).toUpperCase();
  const qIndex = schemeSplit.indexOf('?');
  const labelPart = qIndex === -1 ? schemeSplit : schemeSplit.substring(0, qIndex);
  const params = new URLSearchParams(
    qIndex === -1 ? '' : schemeSplit.substring(qIndex + 1)
  );

  let label = decodeURIComponent(labelPart.substring(slashIndex + 1));
  let issuer = params.get('issuer') || '';
  if (label.indexOf(':') !== -1) {
    const sep = label.indexOf(':');
    if (!issuer) issuer = label.substring(0, sep).trim();
    label = label.substring(sep + 1).trim();
  }

  const secret = (params.get('secret') || '').replace(/\s+/g, '');
  if (!secret) throw new Error('otpauth URI missing secret');

  const digitsParam = parseInt(params.get('digits') || '6', 10);
  const period = parseInt(params.get('period') || '30', 10);
  const rawAlgo = (params.get('algorithm') || 'SHA1').toUpperCase();
  const algoMap = {
    'SHA1': 'SHA-1',
    'SHA-1': 'SHA-1',
    'SHA256': 'SHA-256',
    'SHA-256': 'SHA-256',
    'SHA512': 'SHA-512',
    'SHA-512': 'SHA-512',
    'MD5': 'MD5'
  };
  const normalizedAlgo = algoMap[rawAlgo] || 'SHA-1';
  const counterParam = parseInt(params.get('counter') || '0', 10);

  return [{
    id: generateId(),
    secret: secret.toUpperCase(),
    name: label,
    issuer: issuer,
    algorithm: normalizedAlgo,
    digits: digitsParam === 8 ? 8 : 6,
    type: type === 'HOTP' ? 'HOTP' : 'TOTP',
    counter: isNaN(counterParam) ? 0 : counterParam,
    period: type === 'HOTP' ? undefined : (period >= 1 && period <= 120 ? period : 30),
  }];
}

/**
 * Auto-detect input: migration URL, otpauth URI, or raw base64 payload.
 * @param {string} text
 * @returns {Array<object>}
 */
function parseAnyInput(text) {
  const trimmed = (text || '').trim();
  if (!trimmed) throw new Error('Empty input');
  const lower = trimmed.toLowerCase();
  if (lower.startsWith('otpauth-migration://')) return parseMigrationUrl(trimmed);
  if (lower.startsWith('otpauth://')) return parseOtpauthUri(trimmed);
  return parseMigrationPayload(base64ToBytes(trimmed));
}

// Attach to globalThis for extension scripts & testing
if (typeof globalThis !== 'undefined') {
  globalThis.base32Encode = base32Encode;
  globalThis.base32Decode = base32Decode;
  globalThis.base64ToBytes = base64ToBytes;
  globalThis.parseMigrationUrl = parseMigrationUrl;
  globalThis.parseMigrationPayload = parseMigrationPayload;
  globalThis.parseOtpauthUri = parseOtpauthUri;
  globalThis.parseAnyInput = parseAnyInput;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    base32Encode,
    base32Decode,
    base64ToBytes,
    parseMigrationUrl,
    parseMigrationPayload,
    parseOtpauthUri,
    parseAnyInput,
  };
}

