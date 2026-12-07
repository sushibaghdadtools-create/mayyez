/* Minimal QR Code generator (byte mode, ECC M). Based on the public QR spec (ISO/IEC 18004). */
(function (g) {
  var ECC = { L: [-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],
              M: [-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28] };
  var BLK = { L: [-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],
              M: [-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49] };
  var FMT = { L: 1, M: 0 };
  function rawModules(v) { var r = (16 * v + 128) * v + 64; if (v >= 2) { var n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; } return r; }
  function dataCw(v, e) { return Math.floor(rawModules(v) / 8) - ECC[e][v] * BLK[e][v]; }
  function mul(x, y) { var z = 0; for (var i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z & 255; }
  function rsDiv(d) { var r = []; for (var i = 0; i < d - 1; i++) r.push(0); r.push(1); var root = 1;
    for (i = 0; i < d; i++) { for (var j = 0; j < r.length; j++) { r[j] = mul(r[j], root); if (j + 1 < r.length) r[j] ^= r[j + 1]; } root = mul(root, 2); } return r; }
  function rsRem(data, div) { var r = div.map(function () { return 0; });
    data.forEach(function (b) { var f = b ^ r.shift(); r.push(0); div.forEach(function (c, i) { r[i] ^= mul(c, f); }); }); return r; }
  function utf8(s) { var u = unescape(encodeURIComponent(s)), a = []; for (var i = 0; i < u.length; i++) a.push(u.charCodeAt(i)); return a; }
  function encode(text, e) {
    e = e || 'M'; var bytes = utf8(text), v, cap;
    for (v = 1; v <= 40; v++) { cap = dataCw(v, e) * 8; if (4 + (v < 10 ? 8 : 16) + bytes.length * 8 <= cap) break; }
    if (v > 40) throw new Error('Data too long');
    var bits = []; function app(val, n) { for (var i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); }
    app(4, 4); app(bytes.length, v < 10 ? 8 : 16); bytes.forEach(function (b) { app(b, 8); });
    app(0, Math.min(4, cap - bits.length)); app(0, (8 - bits.length % 8) % 8);
    for (var p = 0xEC; bits.length < cap; p ^= 0xEC ^ 0x11) app(p, 8);
    var data = []; for (var i = 0; i < bits.length; i += 8) { var b = 0; for (var k = 0; k < 8; k++) b = (b << 1) | bits[i + k]; data.push(b); }
    // ECC + interleave
    var nb = BLK[e][v], el = ECC[e][v], raw = Math.floor(rawModules(v) / 8), ns = nb - raw % nb, sl = Math.floor(raw / nb), dv = rsDiv(el), blocks = [], kk = 0;
    for (i = 0; i < nb; i++) { var dat = data.slice(kk, kk + sl - el + (i < ns ? 0 : 1)); kk += dat.length; var ec = rsRem(dat, dv); if (i < ns) dat.push(0); blocks.push(dat.concat(ec)); }
    var all = []; for (i = 0; i < blocks[0].length; i++) for (var j = 0; j < blocks.length; j++) if (i != sl - el || j >= ns) all.push(blocks[j][i]);
    // matrix
    var n = v * 4 + 17, m = [], fn = [];
    for (i = 0; i < n; i++) { m.push(new Array(n).fill(false)); fn.push(new Array(n).fill(false)); }
    function setF(x, y, val) { m[y][x] = val; fn[y][x] = true; }
    for (i = 0; i < n; i++) { setF(6, i, i % 2 == 0); setF(i, 6, i % 2 == 0); }
    [[3, 3], [n - 4, 3], [3, n - 4]].forEach(function (c) { for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) { var d = Math.max(Math.abs(dx), Math.abs(dy)), xx = c[0] + dx, yy = c[1] + dy; if (xx >= 0 && xx < n && yy >= 0 && yy < n) setF(xx, yy, d != 2 && d != 4); } });
    var ap = []; if (v > 1) { var na = Math.floor(v / 7) + 2, step = v == 32 ? 26 : Math.ceil((v * 4 + 4) / (na * 2 - 2)) * 2; ap = [6]; for (var pos = n - 7; ap.length < na; pos -= step) ap.splice(1, 0, pos); }
    for (i = 0; i < ap.length; i++) for (j = 0; j < ap.length; j++) { if ((i == 0 && j == 0) || (i == 0 && j == ap.length - 1) || (i == ap.length - 1 && j == 0)) continue;
      for (var dy2 = -2; dy2 <= 2; dy2++) for (var dx2 = -2; dx2 <= 2; dx2++) setF(ap[i] + dx2, ap[j] + dy2, Math.max(Math.abs(dx2), Math.abs(dy2)) != 1); }
    function fmt(mask) { var d = FMT[e] << 3 | mask, r = d; for (var t = 0; t < 10; t++) r = (r << 1) ^ ((r >>> 9) * 0x537); var b = (d << 10 | r) ^ 0x5412; function bt(q) { return ((b >>> q) & 1) != 0; }
      for (var q = 0; q <= 5; q++) setF(8, q, bt(q)); setF(8, 7, bt(6)); setF(8, 8, bt(7)); setF(7, 8, bt(8)); for (q = 9; q < 15; q++) setF(14 - q, 8, bt(q));
      for (q = 0; q < 8; q++) setF(n - 1 - q, 8, bt(q)); for (q = 8; q < 15; q++) setF(8, n - 15 + q, bt(q)); setF(8, n - 8, true); }
    fmt(0);
    if (v >= 7) { var r2 = v; for (i = 0; i < 12; i++) r2 = (r2 << 1) ^ ((r2 >>> 11) * 0x1F25); var vb = v << 12 | r2;
      for (i = 0; i < 18; i++) { var bit = ((vb >>> i) & 1) != 0, a = n - 11 + i % 3, bb = Math.floor(i / 3); setF(a, bb, bit); setF(bb, a, bit); } }
    var bi = 0;
    for (var right = n - 1; right >= 1; right -= 2) { if (right == 6) right = 5;
      for (var vert = 0; vert < n; vert++) for (j = 0; j < 2; j++) { var x = right - j, up = ((right + 1) & 2) == 0, y = up ? n - 1 - vert : vert;
        if (!fn[y][x] && bi < all.length * 8) { m[y][x] = ((all[bi >>> 3] >>> (7 - (bi & 7))) & 1) != 0; bi++; } } }
    function inv(mask, x, y) { switch (mask) { case 0: return (x + y) % 2 == 0; case 1: return y % 2 == 0; case 2: return x % 3 == 0; case 3: return (x + y) % 3 == 0;
      case 4: return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 == 0; case 5: return x * y % 2 + x * y % 3 == 0; case 6: return (x * y % 2 + x * y % 3) % 2 == 0; default: return ((x + y) % 2 + x * y % 3) % 2 == 0; } }
    function applyMask(mask) { for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (!fn[y][x] && inv(mask, x, y)) m[y][x] = !m[y][x]; }
    function penalty() { var s = 0, dark = 0, x, y;
      for (y = 0; y < n; y++) { var run = 1; for (x = 1; x < n; x++) { if (m[y][x] == m[y][x - 1]) { run++; if (run == 5) s += 3; else if (run > 5) s++; } else run = 1; } }
      for (x = 0; x < n; x++) { run = 1; for (y = 1; y < n; y++) { if (m[y][x] == m[y - 1][x]) { run++; if (run == 5) s += 3; else if (run > 5) s++; } else run = 1; } }
      for (y = 0; y < n - 1; y++) for (x = 0; x < n - 1; x++) { var c = m[y][x]; if (c == m[y][x + 1] && c == m[y + 1][x] && c == m[y + 1][x + 1]) s += 3; }
      for (y = 0; y < n; y++) for (x = 0; x < n; x++) if (m[y][x]) dark++;
      return s + Math.floor(Math.abs(dark * 20 - n * n * 10) / (n * n)) * 10; }
    var best = 0, bp = Infinity;
    for (var mk = 0; mk < 8; mk++) { applyMask(mk); fmt(mk); var pp = penalty(); if (pp < bp) { bp = pp; best = mk; } applyMask(mk); }
    applyMask(best); fmt(best);
    return { size: n, version: v, modules: m };
  }
  function svg(text, opts) { opts = opts || {}; var q = encode(text, opts.ecc || 'M'), b = opts.border == null ? 4 : opts.border, s = q.size + b * 2, d = '';
    for (var y = 0; y < q.size; y++) for (var x = 0; x < q.size; x++) if (q.modules[y][x]) d += 'M' + (x + b) + ' ' + (y + b) + 'h1v1h-1z';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + s + ' ' + s + '" shape-rendering="crispEdges" role="img" aria-label="' + (opts.label || 'QR code') + '"><rect width="100%" height="100%" fill="' + (opts.bg || '#fff') + '"/><path d="' + d + '" fill="' + (opts.fg || '#000') + '"/></svg>'; }
  g.MayyezQR = { encode: encode, svg: svg };
})(typeof window !== 'undefined' ? window : globalThis);
