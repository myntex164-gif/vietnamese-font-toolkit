# Vietnamese Font Toolkit (`vietnamese-font-toolkit`)

Zero-dependency JavaScript (ESM) toolkit for Vietnamese typography workflows:

1. **Lossless Vietnamese Encoding Converter**: Auto-detect and convert between **Unicode (NFC)**, **Unicode Composite (NFD)**, **VNI-Windows**, **TCVN3 (ABC / `.VnTime`)**, and **ASCII** across all **134 Vietnamese accented characters**.
2. **Pure-JS Binary OpenType `.TTF` / `.OTF` / `.WOFF` Diacritic Inspector**: Reads `cmap` (Format 4 & Format 12) and `maxp` tables directly from an `ArrayBuffer` (with native `DecompressionStream('deflate')` support for WOFF 1.0) to report exact 134-diacritic Vietnamese coverage and list every missing glyph — zero external dependencies, zero server uploads.

- **Full Production Tool:** [MynPix Vietnamese Font Converter & `.TTF/.OTF/.WOFF` Diacritic Checker](https://mynpix.io.vn/cong-cu/chuyen-ma-font)
- **GitHub Pages Interactive Playground:** [myntex164-gif.github.io/vietnamese-font-toolkit](https://myntex164-gif.github.io/vietnamese-font-toolkit/)
- **2026 Open Data Study (587 Fonts):** [MynPix Vietnamese Font OpenType Benchmark](https://mynpix.io.vn/thong-ke-font-viet-hoa)

---

## Quick Start

```js
import {
  detectVietnameseEncoding,
  convertVietnameseEncoding,
  inspectFontBuffer,
} from './index.mjs';

// 1. Auto-detect & convert legacy VNI / TCVN3 text to clean Unicode NFC
const legacyVni = 'Thieát keá ñoà hoïa Vieät Nam';
console.log(detectVietnameseEncoding(legacyVni)); // 'vni'
console.log(convertVietnameseEncoding(legacyVni, 'auto', 'unicode'));
// -> 'Thiết kế đồ họa Việt Nam'

// 2. Inspect a local .ttf, .otf, or .woff font ArrayBuffer in browser or Node 20+
const result = await inspectFontBuffer(arrayBuffer);
console.log(result);
// {
//   valid: true,
//   format: 'woff',
//   glyphCount: 246,
//   supportedCount: 134,
//   coveragePercent: 100,
//   missingChars: []
// }
```

Run built-in unit tests:

```bash
node test.mjs
```

---

## 2026 Vietnamese Font OpenType Benchmark (587 Localized Fonts Scanned)

Using this binary `cmap` inspector across **587 localized Vietnamese font families (719 `.TTF`/`.OTF` files)** hosted in the [MynPix Vietnamese Font Library](https://mynpix.io.vn/font-viet-hoa):

| Foundry Prefix | Families / Files | Full Diacritic Pass (`>=95%`) | Avg Glyphs / Font |
|---|---:|---:|---:|
| **UTM** | 205 / 254 | 91.7% (188/205) | 299 |
| **SVN** | 188 / 217 | 98.4% (185/188) | 409 |
| **MJ** | 102 / 152 | 100.0% (102/102) | 452 |
| **iCiel** | 46 / 46 | 97.8% (45/46) | 476 |
| **NVN** | 36 / 40 | 100.0% (36/36) | 650 |
| **Other** | 10 / 10 | 100.0% (10/10) | 427 |
| **Total** | **587 / 719** | **96.4% (566/587)** | **398** |

Read the complete interactive research report with live PUA Swash rankings at:
[MynPix 2026 Vietnamese Font Data Study](https://mynpix.io.vn/thong-ke-font-viet-hoa)

---

## Embeddable HTML Widget (For Blogs & Design Tutorials)

Embed the browser-side converter & font scanner directly into any tutorial, blog, or documentation page:

```html
<iframe
  src="https://mynpix.io.vn/embed/chuyen-ma-font?theme=dark"
  width="100%"
  height="520"
  style="border:0;border-radius:16px;overflow:hidden;"
  loading="lazy"
  title="Vietnamese Font Encoding Converter & Diacritic Inspector — MynPix"
></iframe>
<p style="font-size:12px;margin-top:6px;">
  Free tool by <a href="https://mynpix.io.vn/cong-cu/chuyen-ma-font" target="_blank" rel="noopener">MynPix Vietnamese Font Library</a>
</p>
```

### MynPix Brand Identity & Official Logo Kit

Official vector logos (`SVG`, transparent `PNG`), Royal Blue (`#0066FF`) / Electric Cyan (`#00D1FF`) color tokens, and Brand Guidelines v2.0 (PDF): [https://mynpix.io.vn/tin-tuc/gioi-thieu-bo-logo-mynpix](https://mynpix.io.vn/tin-tuc/gioi-thieu-bo-logo-mynpix)

## License

MIT © [MynPix](https://mynpix.io.vn)
