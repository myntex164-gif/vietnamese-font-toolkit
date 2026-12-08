import assert from 'node:assert/strict';
import {
  VIETNAMESE_134_CHARS,
  UNI_LOWER,
  detectVietnameseEncoding,
  convertVietnameseEncoding,
  inspectFontBuffer,
} from './index.mjs';

// 1. 100% lossless round-trip across ALL 134 Vietnamese VNI characters
const all134 = VIETNAMESE_134_CHARS.join('');
const toVni = convertVietnameseEncoding(all134, 'unicode', 'vni');
assert.equal(detectVietnameseEncoding(toVni), 'vni');
assert.equal(convertVietnameseEncoding(toVni, 'vni', 'unicode'), all134);

// 2. 100% lossless round-trip across TCVN3 lowercase + special uppercase
const tcvnSource = UNI_LOWER.join('') + 'ĂÂĐÊÔƠƯ';
const toTcvn = convertVietnameseEncoding(tcvnSource, 'unicode', 'tcvn3');
assert.equal(detectVietnameseEncoding(toTcvn), 'tcvn3');
assert.equal(convertVietnameseEncoding(toTcvn, 'tcvn3', 'unicode'), tcvnSource);

// 3. Short phrase auto-detection & ASCII stripping
assert.equal(convertVietnameseEncoding('Vieät Nam Ñaïi Hoïc', 'auto', 'unicode'), 'Việt Nam Đại Học');
assert.equal(convertVietnameseEncoding('Thiết kế Đồ họa Việt Nam', 'unicode', 'ascii'), 'Thiet ke Do hoa Viet Nam');

// 4. Composite NFD -> NFC normalization
const nfd = 'Thiết kế đồ họa Việt Nam'.normalize('NFD');
assert.equal(detectVietnameseEncoding(nfd), 'composite');
assert.equal(convertVietnameseEncoding(nfd, 'auto', 'unicode'), 'Thiết kế đồ họa Việt Nam');

// 5. Invalid buffer handling
const badRes = await inspectFontBuffer(new TextEncoder().encode('NOT_A_FONT').buffer);
assert.equal(badRes.valid, false);
assert.equal(badRes.supportedCount, 0);

console.log('PASS: All vietnamese-font-toolkit assertions succeeded (134 VNI + 74 TCVN3 + NFD + ASCII + binary guard).');
