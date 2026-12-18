// Zero-dependency ISO/IEC 18004 Byte-mode QR Code SVG renderer (Versions 1-8, Level L)
(function (global) {
  'use strict';

  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

  const gfMul = (a, b) => (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]];

  function rsGenPoly(deg) {
    let p = [1];
    for (let i = 0; i < deg; i++) {
      const next = new Array(p.length + 1).fill(0);
      for (let j = 0; j < p.length; j++) {
        next[j] ^= p[j];
        next[j + 1] ^= gfMul(p[j], EXP[i]);
      }
      p = next;
    }
    return p;
  }

  function rsEncode(data, ecLen) {
    const gen = rsGenPoly(ecLen);
    const rem = new Uint8Array(ecLen);
    for (const byte of data) {
      const factor = byte ^ rem[0];
      rem.copyWithin(0, 1);
      rem[ecLen - 1] = 0;
      for (let j = 0; j < ecLen; j++) rem[j] ^= gfMul(gen[j + 1], factor);
    }
    return rem;
  }

  // [version, dataCodewords, ecPerBlock, blocksG1, dcG1, blocksG2, dcG2, alignCenters]
  const VERSIONS = [
    null,
    [1, 19, 7, 1, 19, 0, 0, []],
    [2, 34, 10, 1, 34, 0, 0, [6, 18]],
    [3, 55, 15, 1, 55, 0, 0, [6, 22]],
    [4, 80, 20, 1, 80, 0, 0, [6, 26]],
    [5, 108, 26, 1, 108, 0, 0, [6, 30]],
    [6, 136, 18, 2, 68, 0, 0, [6, 34]],
    [7, 156, 20, 2, 78, 0, 0, [6, 22, 38]],
    [8, 194, 24, 2, 97, 0, 0, [6, 24, 42]]
  ];

  // UTF-8 byte encoding without relying on TextEncoder in older environments
  function utf8Bytes(str) {
    const out = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c >= 0xd800 && c <= 0xdbff && i + 1 < str.length) {
        c = 0x10000 + ((c - 0xd800) << 10) + (str.charCodeAt(++i) - 0xdc00);
      }
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
      else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
      else out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    }
    return out;
  }

  function makeBitBuffer(bytes, verInfo) {
    const [, dataCap] = verInfo;
    const bits = [];
    const push = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
    push(0b0100, 4); // byte mode
    push(bytes.length, 8); // versions 1-9 use 8-bit length
    for (const b of bytes) push(b, 8);
    const maxBits = dataCap * 8;
    for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
    while (bits.length % 8) bits.push(0);
    const codewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let v = 0;
      for (let j = 0; j < 8; j++) v = (v << 1) | bits[i + j];
      codewords.push(v);
    }
    let padToggle = 0;
    while (codewords.length < dataCap) codewords.push(padToggle++ & 1 ? 0x11 : 0xec);
    return codewords;
  }

  function interleaveBlocks(codewords, verInfo) {
    const [, , ecLen, b1, d1, b2, d2] = verInfo;
    const dataBlocks = [], ecBlocks = [];
    let pos = 0;
    for (let i = 0; i < b1; i++) {
      const blk = codewords.slice(pos, pos + d1); pos += d1;
      dataBlocks.push(blk); ecBlocks.push(Array.from(rsEncode(blk, ecLen)));
    }
    for (let i = 0; i < b2; i++) {
      const blk = codewords.slice(pos, pos + d2); pos += d2;
      dataBlocks.push(blk); ecBlocks.push(Array.from(rsEncode(blk, ecLen)));
    }
    const out = [];
    const maxD = Math.max(d1, d2);
    for (let i = 0; i < maxD; i++) {
      for (const blk of dataBlocks) if (i < blk.length) out.push(blk[i]);
    }
    for (let i = 0; i < ecLen; i++) {
      for (const blk of ecBlocks) out.push(blk[i]);
    }
    return out;
  }

  function bchFormatBits(mask) {
    // Error correction level L = 01
    let d = (0b01 << 3) | mask;
    let rem = d << 10;
    for (let i = 14; i >= 10; i--) if ((rem >> i) & 1) rem ^= 0x537 << (i - 10);
    return ((d << 10) | rem) ^ 0x5412;
  }

  function bchVersionBits(ver) {
    let rem = ver << 12;
    for (let i = 17; i >= 12; i--) if ((rem >> i) & 1) rem ^= 0x1f25 << (i - 12);
    return (ver << 12) | rem;
  }

  function encodeMatrix(text) {
    const bytes = utf8Bytes(String(text));
    const verInfo = VERSIONS.find((v) => v && bytes.length + 2 <= v[1]);
    if (!verInfo) throw new Error('QR payload too long (max 192 UTF-8 bytes)');
    const ver = verInfo[0];
    const size = 17 + ver * 4;
    const grid = Array.from({ length: size }, () => new Array(size).fill(null));
    const func = Array.from({ length: size }, () => new Array(size).fill(false));

    const setF = (r, c, v) => { grid[r][c] = v ? 1 : 0; func[r][c] = true; };

    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr, c = c0 + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const on = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6 &&
            (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setF(r, c, on);
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    for (let i = 8; i < size - 8; i++) {
      setF(6, i, (i & 1) === 0);
      setF(i, 6, (i & 1) === 0);
    }

    const align = verInfo[7];
    for (const r0 of align) {
      for (const c0 of align) {
        if (func[r0][c0]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const on = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setF(r0 + dr, c0 + dc, on);
          }
        }
      }
    }

    setF(size - 8, 8, 1); // dark module
    for (let i = 0; i < 9; i++) {
      if (!func[8][i]) setF(8, i, 0);
      if (!func[i][8]) setF(i, 8, 0);
    }
    for (let i = 0; i < 8; i++) {
      if (!func[8][size - 1 - i]) setF(8, size - 1 - i, 0);
      if (!func[size - 1 - i][8]) setF(size - 1 - i, 8, 0);
    }

    if (ver >= 7) {
      const vb = bchVersionBits(ver);
      for (let i = 0; i < 18; i++) {
        const bit = (vb >> i) & 1;
        const a = Math.floor(i / 3), b = size - 11 + (i % 3);
        setF(a, b, bit);
        setF(b, a, bit);
      }
    }

    const codewords = interleaveBlocks(makeBitBuffer(bytes, verInfo), verInfo);
    const dataBits = [];
    for (const cw of codewords) for (let b = 7; b >= 0; b--) dataBits.push((cw >> b) & 1);

    let bi = 0, up = true;
    for (let col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (let step = 0; step < size; step++) {
        const r = up ? size - 1 - step : step;
        for (let dc = 0; dc < 2; dc++) {
          const c = col - dc;
          if (!func[r][c]) {
            grid[r][c] = bi < dataBits.length ? dataBits[bi++] : 0;
          }
        }
      }
      up = !up;
    }

    // Use mask pattern 0 ((r + c) % 2 === 0); shortcut: fixed mask keeps generator compact while fully ISO-valid
    const mask = 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!func[r][c] && ((r + c) & 1) === 0) grid[r][c] ^= 1;
      }
    }

    const fmt = bchFormatBits(mask);
    for (let i = 0; i < 15; i++) {
      const bit = (fmt >> i) & 1;
      if (i < 6) grid[8][i] = bit;
      else if (i < 8) grid[8][i + 1] = bit;
      else grid[14 - i][8] = bit;

      if (i < 8) grid[size - 1 - i][8] = bit;
      else grid[8][size - 15 + i] = bit;
    }

    return grid;
  }

  function toSVG(text, pxSize = 180) {
    const m = encodeMatrix(text);
    const n = m.length;
    const quiet = 3;
    const total = n + quiet * 2;
    let d = '';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (m[r][c]) d += `M${c + quiet},${r + quiet}h1v1h-1z`;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${pxSize}" height="${pxSize}" shape-rendering="crispEdges" role="img" aria-label="QR-kód"><rect width="${total}" height="${total}" fill="#ffffff"/><path d="${d}" fill="#111111"/></svg>`;
  }

  function selfTest() {
    const m = encodeMatrix('https://fizikaszertar.hu/');
    console.assert(m.length === 25, 'URL should fit in QR Version 2 (25x25)');
    console.assert(m[0][0] === 1 && m[0][6] === 1 && m[3][3] === 1, 'Top-left finder pattern');
    console.assert(m[m.length - 8][8] === 1, 'Dark module required');
    const svg = toSVG('https://fizikaszertar.hu/demos/8-aramkor.html?mode=parallel', 160);
    console.assert(svg.startsWith('<svg') && svg.includes('<path d="M'), 'Valid SVG output');
    console.assert(rsEncode([32, 91, 11, 120, 209, 114, 220, 77, 67, 64, 236, 17, 236, 17, 236, 17], 10).length === 10, 'RS parity length');
  }
  selfTest();

  const api = { encodeMatrix, toSVG, selfTest };
  global.FizQR = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
