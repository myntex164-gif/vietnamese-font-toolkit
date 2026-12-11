/**
 * vietnamese-font-toolkit — Zero-dependency Vietnamese Font Encoding Converter
 * (Unicode NFC/NFD <-> VNI-Windows <-> TCVN3/ABC <-> ASCII)
 * and Binary OpenType (.TTF / .OTF / .WOFF) 134-Diacritic cmap Inspector.
 *
 * Maintained by MynPix (https://mynpix.io.vn) — MIT License.
 */

export const UNI_LOWER = [
  'à','á','ả','ã','ạ',
  'ă','ằ','ắ','ẳ','ẵ','ặ',
  'â','ầ','ấ','ẩ','ẫ','ậ',
  'đ',
  'è','é','ẻ','ẽ','ẹ',
  'ê','ề','ế','ể','ễ','ệ',
  'ì','í','ỉ','ĩ','ị',
  'ò','ó','ỏ','õ','ọ',
  'ô','ồ','ố','ổ','ỗ','ộ',
  'ơ','ờ','ớ','ở','ỡ','ợ',
  'ù','ú','ủ','ũ','ụ',
  'ư','ừ','ứ','ử','ữ','ự',
  'ỳ','ý','ỷ','ỹ','ỵ',
];

export const UNI_UPPER = UNI_LOWER.map((c) => c.toUpperCase());
export const VIETNAMESE_134_CHARS = UNI_UPPER.concat(UNI_LOWER);

const VNI_LOWER = [
  'aø','aù','aû','aõ','aï',
  'aê','aè','aé','aú','aü','aë',
  'aâ','aà','aá','aå','aã','aä',
  'ñ',
  'eø','eù','eû','eõ','eï',
  'eâ','eà','eá','eå','eã','eä',
  'ì','í','æ','ó','ò',
  'oø','où','oû','oõ','oï',
  'oâ','oà','oá','oå','oã','oä',
  'ô','ôø','ôù','ôû','ôõ','ôï',
  'uø','uù','uû','uõ','uï',
  'ö','öø','öù','öû','öõ','öï',
  'yø','yù','yû','yõ','î',
];

const VNI_UPPER = [
  'AØ','AÙ','AÛ','AÕ','AÏ',
  'AÊ','AÈ','AÉ','AÚ','AÜ','AË',
  'AÂ','AÀ','AÁ','AÅ','AÃ','AÄ',
  'Ñ',
  'EØ','EÙ','EÛ','EÕ','EÏ',
  'EÂ','EÀ','EÁ','EÅ','EÃ','EÄ',
  'Ì','Í','Æ','Ó','Ò',
  'OØ','OÙ','OÛ','OÕ','OÏ',
  'OÂ','OÀ','OÁ','OÅ','OÃ','OÄ',
  'Ô','ÔØ','ÔÙ','ÔÛ','ÔÕ','ÔÏ',
  'UØ','UÙ','UÛ','UÕ','UÏ',
  'Ö','ÖØ','ÖÙ','ÖÛ','ÖÕ','ÖÏ',
  'YØ','YÙ','YÛ','YÕ','Î',
];

const TCVN_LOWER = [
  '\u00B5','\u00B8','\u00B6','\u00B7','\u00B9',
  '\u00A8','\u00BB','\u00BE','\u00BC','\u00BD','\u00C6',
  '\u00A9','\u00C7','\u00CA','\u00C8','\u00C9','\u00CB',
  '\u00AE',
  '\u00CC','\u00D0','\u00CE','\u00CF','\u00D1',
  '\u00AA','\u00D2','\u00D5','\u00D3','\u00D4','\u00D6',
  '\u00D7','\u00DD','\u00D8','\u00DC','\u00DE',
  '\u00DF','\u00E3','\u00E1','\u00E2','\u00E4',
  '\u00AB','\u00E5','\u00E8','\u00E6','\u00E7','\u00E9',
  '\u00AC','\u00EA','\u00ED','\u00EB','\u00EC','\u00EE',
  '\u00EF','\u00F3','\u00F1','\u00F2','\u00F4',
  '\u00AD','\u00F5','\u00F8','\u00F6','\u00F7','\u00F9',
  '\u00FA','\u00FD','\u00FB','\u00FC','\u00FE',
];

const TCVN_UPPER_SPECIAL = {
  'Ă': '\u00A1',
  'Â': '\u00A2',
  'Đ': '\u00A7',
  'Ê': '\u00A3',
  'Ô': '\u00A4',
  'Ơ': '\u00A5',
  'Ư': '\u00A6',
};

const vniAll = VNI_UPPER.concat(VNI_LOWER);
const vniTwoCharTokens = vniAll.filter((t) => t.length === 2);
const vniToUniPairs = vniAll
  .map((tok, i) => [tok, VIETNAMESE_134_CHARS[i]])
  .sort((a, b) => b[0].length - a[0].length);
const uniToVniMap = new Map(VIETNAMESE_134_CHARS.map((u, i) => [u, vniAll[i]]));

const tcvnToUniMap = new Map();
const uniToTcvnMap = new Map();
UNI_LOWER.forEach((u, i) => {
  tcvnToUniMap.set(TCVN_LOWER[i], u);
  uniToTcvnMap.set(u, TCVN_LOWER[i]);
});
UNI_UPPER.forEach((u, i) => {
  if (TCVN_UPPER_SPECIAL[u]) {
    tcvnToUniMap.set(TCVN_UPPER_SPECIAL[u], u);
    uniToTcvnMap.set(u, TCVN_UPPER_SPECIAL[u]);
  } else {
    uniToTcvnMap.set(u, TCVN_LOWER[i]);
  }
});

/**
 * Automatically detect whether a string uses Unicode NFC, Unicode NFD (composite),
 * VNI-Windows, or TCVN3 (ABC).
 *
 * @param {string} text
 * @returns {'unicode' | 'composite' | 'vni' | 'tcvn3'}
 */
export function detectVietnameseEncoding(text) {
  if (!text) return 'unicode';
  if (/[\u0300\u0301\u0303\u0309\u0323]/.test(text)) return 'composite';
  const hasNativeVi = /[ăđơư\u1EA0-\u1EF9]/i.test(text);
  if (!hasNativeVi) {
    for (let i = 0; i < vniTwoCharTokens.length; i++) {
      if (text.includes(vniTwoCharTokens[i])) return 'vni';
    }
    if (/[ñÑ]/.test(text) && !/[áàảãạéèẻẽẹíìỉĩịóòỏõọúùủũụýỳỷỹỵ]/i.test(text)) return 'vni';
    let tcvnHits = 0;
    for (const ch of text) {
      if (tcvnToUniMap.has(ch) && ++tcvnHits >= 2) return 'tcvn3';
    }
  }
  return 'unicode';
}

/**
 * Convert Vietnamese text between 'auto' | 'unicode' | 'composite' | 'vni' | 'tcvn3' | 'ascii'.
 *
 * @param {string} text
 * @param {'auto' | 'unicode' | 'composite' | 'vni' | 'tcvn3'} [src='auto']
 * @param {'unicode' | 'vni' | 'tcvn3' | 'ascii'} [dst='unicode']
 * @returns {string}
 */
export function convertVietnameseEncoding(text, src = 'auto', dst = 'unicode') {
  if (!text) return '';
  const actualSrc = src === 'auto' ? detectVietnameseEncoding(text) : src;

  let uni = '';
  if (actualSrc === 'vni') {
    for (let i = 0; i < text.length; ) {
      const two = text.slice(i, i + 2);
      let matched = false;
      for (let p = 0; p < vniToUniPairs.length; p++) {
        const [vk, uv] = vniToUniPairs[p];
        if (vk.length === 2 && two === vk) {
          uni += uv;
          i += 2;
          matched = true;
          break;
        }
        if (vk.length === 1 && text[i] === vk) {
          uni += uv;
          i += 1;
          matched = true;
          break;
        }
      }
      if (!matched) {
        uni += text[i];
        i += 1;
      }
    }
  } else if (actualSrc === 'tcvn3') {
    for (const ch of text) {
      uni += tcvnToUniMap.has(ch) ? tcvnToUniMap.get(ch) : ch;
    }
  } else {
    uni = text.normalize('NFC');
  }

  if (dst === 'unicode') return uni;
  if (dst === 'ascii') {
    return uni.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
  }
  if (dst === 'vni') {
    let out = '';
    for (const ch of uni) out += uniToVniMap.get(ch) ?? ch;
    return out;
  }
  if (dst === 'tcvn3') {
    let out = '';
    for (const ch of uni) out += uniToTcvnMap.get(ch) ?? ch;
    return out;
  }
  return uni;
}

async function inflateZlib(uint8Slice) {
  if (typeof DecompressionStream === 'function') {
    const ds = new DecompressionStream('deflate');
    const writer = ds.writable.getWriter();
    writer.write(uint8Slice);
    writer.close();
    return await new Response(ds.readable).arrayBuffer();
  }
  throw new Error('DecompressionStream is unavailable in this runtime.');
}

function parseCmapTableBuffer(cmapBuf) {
  const dv = new DataView(cmapBuf);
  const mapped = new Set();
  if (dv.byteLength < 4) return mapped;
  const subCnt = dv.getUint16(2, false);
  let fmt12 = null;
  let fmt4 = null;
  for (let i = 0; i < subCnt && 4 + (i + 1) * 8 <= dv.byteLength; i++) {
    const plat = dv.getUint16(4 + i * 8, false);
    const subOff = dv.getUint32(4 + i * 8 + 4, false);
    if ((plat === 0 || plat === 3) && subOff + 2 <= dv.byteLength) {
      const fmt = dv.getUint16(subOff, false);
      if (fmt === 12 && fmt12 === null) fmt12 = subOff;
      else if (fmt === 4 && fmt4 === null) fmt4 = subOff;
    }
  }
  if (fmt12 !== null && fmt12 + 16 <= dv.byteLength) {
    const nGroups = dv.getUint32(fmt12 + 12, false);
    for (let g = 0; g < nGroups && g < 4096; g++) {
      const p = fmt12 + 16 + g * 12;
      if (p + 12 > dv.byteLength) break;
      const s = dv.getUint32(p, false);
      const e = Math.min(dv.getUint32(p + 4, false), s + 2048);
      const gid = dv.getUint32(p + 8, false);
      for (let cp = s; cp <= e; cp++) {
        if (gid + (cp - s) > 0) mapped.add(cp);
      }
    }
  } else if (fmt4 !== null && fmt4 + 14 <= dv.byteLength) {
    const segX2 = dv.getUint16(fmt4 + 6, false);
    const segCnt = segX2 / 2;
    const endPos = fmt4 + 14;
    const startPos = endPos + segX2 + 2;
    const deltaPos = startPos + segX2;
    const rangePos = deltaPos + segX2;
    for (let s = 0; s < segCnt; s++) {
      if (rangePos + s * 2 + 2 > dv.byteLength) break;
      const endC = dv.getUint16(endPos + s * 2, false);
      const startC = dv.getUint16(startPos + s * 2, false);
      if (startC === 0xffff) break;
      const delta = dv.getUint16(deltaPos + s * 2, false);
      const rOff = dv.getUint16(rangePos + s * 2, false);
      const capE = Math.min(endC, startC + 1024);
      for (let cp = startC; cp <= capE; cp++) {
        let gid = 0;
        if (rOff === 0) {
          gid = (cp + delta) & 0xffff;
        } else {
          const idxP = rangePos + s * 2 + rOff + 2 * (cp - startC);
          if (idxP + 2 <= dv.byteLength) {
            const rawG = dv.getUint16(idxP, false);
            gid = rawG === 0 ? 0 : (rawG + delta) & 0xffff;
          }
        }
        if (gid > 0) mapped.add(cp);
      }
    }
  }
  return mapped;
}

/**
 * Inspect an OpenType (.TTF / .OTF) or WOFF 1.0 (.WOFF) binary ArrayBuffer and report
 * exact Vietnamese 134-diacritic coverage, missing characters, and total glyph count.
 *
 * @param {ArrayBuffer} buffer
 * @returns {Promise<{valid: boolean, format: string, glyphCount: number, supportedCount: number, coveragePercent: number, missingChars: string[]}>}
 */
export async function inspectFontBuffer(buffer) {
  const dv = new DataView(buffer);
  if (dv.byteLength < 12) {
    return { valid: false, format: 'unknown', glyphCount: 0, supportedCount: 0, coveragePercent: 0, missingChars: [...VIETNAMESE_134_CHARS] };
  }

  const sig = dv.getUint32(0, false);
  let format = 'unknown';
  let glyphCount = 0;
  let mapped = new Set();

  if (sig === 0x774f4646 && dv.byteLength >= 44) {
    format = 'woff';
    const numTables = dv.getUint16(12, false);
    const tables = {};
    for (let i = 0; i < numTables && 44 + (i + 1) * 20 <= dv.byteLength; i++) {
      const base = 44 + i * 20;
      const tag = String.fromCharCode(dv.getUint8(base), dv.getUint8(base + 1), dv.getUint8(base + 2), dv.getUint8(base + 3));
      tables[tag] = {
        offset: dv.getUint32(base + 4, false),
        compLen: dv.getUint32(base + 8, false),
        origLen: dv.getUint32(base + 12, false),
      };
    }
    const readWoffTable = async (t) => {
      if (!t || t.offset + t.compLen > dv.byteLength) return null;
      const raw = new Uint8Array(buffer, t.offset, t.compLen);
      return t.compLen < t.origLen ? await inflateZlib(raw) : buffer.slice(t.offset, t.offset + t.compLen);
    };
    const maxpBuf = await readWoffTable(tables.maxp);
    if (maxpBuf && maxpBuf.byteLength >= 6) glyphCount = new DataView(maxpBuf).getUint16(4, false);
    const cmapBuf = await readWoffTable(tables.cmap);
    if (cmapBuf) mapped = parseCmapTableBuffer(cmapBuf);
  } else if ([0x00010000, 0x4f54544f, 0x74727565, 0x74797031].includes(sig)) {
    format = sig === 0x4f54544f ? 'otf' : 'ttf';
    const numTables = dv.getUint16(4, false);
    const tables = {};
    for (let i = 0; i < numTables && 12 + (i + 1) * 16 <= dv.byteLength; i++) {
      const base = 12 + i * 16;
      const tag = String.fromCharCode(dv.getUint8(base), dv.getUint8(base + 1), dv.getUint8(base + 2), dv.getUint8(base + 3));
      tables[tag] = { offset: dv.getUint32(base + 8, false), length: dv.getUint32(base + 12, false) };
    }
    if (tables.maxp && tables.maxp.offset + 6 <= dv.byteLength) {
      glyphCount = dv.getUint16(tables.maxp.offset + 4, false);
    }
    if (tables.cmap && tables.cmap.offset + tables.cmap.length <= dv.byteLength) {
      mapped = parseCmapTableBuffer(buffer.slice(tables.cmap.offset, tables.cmap.offset + tables.cmap.length));
    }
  }

  if (mapped.size === 0) {
    return { valid: false, format, glyphCount, supportedCount: 0, coveragePercent: 0, missingChars: [...VIETNAMESE_134_CHARS] };
  }

  const missingChars = VIETNAMESE_134_CHARS.filter((ch) => !mapped.has(ch.codePointAt(0)));
  const supportedCount = VIETNAMESE_134_CHARS.length - missingChars.length;
  return {
    valid: true,
    format,
    glyphCount,
    supportedCount,
    coveragePercent: Math.round((supportedCount / VIETNAMESE_134_CHARS.length) * 100),
    missingChars,
  };
}
