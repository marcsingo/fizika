/* Több fejezetben használt rajzelemek és számítások. */
const auto = (g, x, y, sz) => { g.doboz(x, y, 46, 13, 0, sz); const c = g.c, a = g.X(x), b = g.Y(y); c.fillStyle = g.sz[sz]; c.beginPath(); c.moveTo(a - 16, b - 6); c.lineTo(a - 9, b - 17); c.lineTo(a + 6, b - 17); c.lineTo(a + 14, b - 6); c.fill(); for (const k of [-13, 13]) { c.beginPath(); c.arc(a + k, b + 8, 5, 0, 7); c.fillStyle = g.sz.ink; c.fill(); } };

/** Sima görbe adott pontokon át (monoton szakaszos köbös, vízszintes érintőkkel a szélső helyeken); f(x) magasság, d(x) meredekség. */
const simaPalya = P => {
  const n = P.length, m = P.map((q, i) => i && i < n - 1 ? (P[i + 1][1] - q[1]) * (q[1] - P[i - 1][1]) > 0 ? (P[i + 1][1] - P[i - 1][1]) / (P[i + 1][0] - P[i - 1][0]) : 0 : 0);
  const hol = x => { let i = 0; while (i < n - 2 && x > P[i + 1][0]) i++; const h = P[i + 1][0] - P[i][0]; return [i, h, hat((x - P[i][0]) / h, 0, 1)]; };
  return { f(x) { const [i, h, u] = hol(x); return P[i][1] * (1 + 2 * u) * (1 - u) ** 2 + m[i] * h * u * (1 - u) ** 2 + P[i + 1][1] * u * u * (3 - 2 * u) + m[i + 1] * h * u * u * (u - 1); },
    d(x) { const e = 1e-3 * (P[n - 1][0] - P[0][0]); return (this.f(x + e) - this.f(x - e)) / 2 / e; } };
};
/** Sűrűn vonalkázott rögzített felület (fal, mennyezet, talaj): (x0,y0)–(x1,y1), a vonalkázás a menetirány bal oldalán. */
const fal = (g, x0, y0, x1, y1) => {
  const c = g.c, a = g.X(x0), b = g.Y(y0), dx = g.X(x1) - a, dy = g.Y(y1) - b, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L; c.strokeStyle = g.sz.ink; c.lineWidth = 2; c.beginPath(); c.moveTo(a, b); c.lineTo(a + dx, b + dy); c.stroke();
  c.lineWidth = 1; c.beginPath(); for (let s = 4; s < L; s += 9) { c.moveTo(a + ux * s, b + uy * s); c.lineTo(a + ux * (s - 6) + uy * 8, b + uy * (s - 6) - ux * 8); } c.stroke();
};

/* ---- Elektromos mezők: Q = [{x, y, q}], n = 2 pontszerű töltésekre, n = 1 hosszú egyenes vezetőkre (síkbeli mező) ---- */
const mezo = (Q, x, y, n = 2) => { let a = 0, b = 0; for (const t of Q) { const u = x - t.x, v = y - t.y, r = Math.hypot(u, v) || 1e-9, e = t.q / r ** (n + 1); a += u * e; b += v * e; } return [a, b]; };
/** Erővonalak listája ([{P: pontok, be: végződik-e töltésen}]); egységnyi töltésből `db` vonal indul. */
function erovonalak(Q, h, db = 8, n = 2) {
  const w = h.x1 - h.x0, l = w / 260, r0 = w / 90, ki = [], hianyzo = new Map(Q.filter(t => t.q < 0).map(t => [t, []])), kint = (x, y) => Math.abs(x) + Math.abs(y) > 60 * w;
  const kovet = (t, f, s) => {
    let x = t.x + r0 * Math.cos(f), y = t.y + r0 * Math.sin(f); const P = [[t.x, t.y], [x, y]];
    for (let i = 0; i < 1500; i++) {
      let [a, b] = mezo(Q, x, y, n), e = Math.hypot(a, b); if (e < 1e-9) break;
      const d = l * Math.max(1, (Math.hypot(x - (h.x0 + h.x1) / 2, y - (h.y0 + h.y1) / 2) / w * 1.8) ** 1.2 * 3 - 2), u = x + s * a / e * d / 2, v = y + s * b / e * d / 2; [a, b] = mezo(Q, u, v, n); e = Math.hypot(a, b) || 1;
      x += s * a / e * d; y += s * b / e * d; P.push([x, y]); if (kint(x, y)) break;
      const c = Q.find(k => k !== t && k.q * t.q < 0 && Math.hypot(k.x - x, k.y - y) < r0 * 1.2); if (c) { P.push([c.x, c.y]); if (s < 0) P.reverse(); else hianyzo.get(c).push(Math.atan2(y - c.y, x - c.x)); return { P, be: true }; }
    }
    return { P: s > 0 ? P : P.reverse(), be: false };
  };
  for (const t of Q) if (t.q > 0) { const m = Math.round(t.q * db); for (let i = 0; i < m; i++) ki.push(kovet(t, (i + .5) * 2 * Math.PI / m, 1)); }
  for (const [t, F] of hianyzo) {                      // a negatív töltésre a végtelenből érkező vonalak a hézagokba kerülnek
    let m = Math.round(-t.q * db) - F.length; F.sort((a, b) => a - b); if (!F.length) { for (let i = 0; i < m; i++) ki.push(kovet(t, (i + .5) * 2 * Math.PI / m, -1)); continue; }
    while (m-- > 0) { let best = 0, hol = 0; for (let i = 0; i < F.length; i++) { const d = (i + 1 < F.length ? F[i + 1] : F[0] + 2 * Math.PI) - F[i]; if (d > best) { best = d; hol = F[i] + d / 2; } } F.push(hol); F.sort((a, b) => a - b); ki.push(kovet(t, hol, -1)); }
  }
  return ki;
}
/** Vonal rajzolása középen nyílheggyel. */
function nyilasVonal(g, P, sz = 'arany', o = {}) {
  g.vonal(P, sz, { v: 1.6, ...o }); const B = P.filter(q => q[0] > g.h.x0 && q[0] < g.h.x1 && q[1] > g.h.y0 && q[1] < g.h.y1), i = Math.floor(B.length * (o.hol || .5)); if (B.length < 12) return;
  const [a, b] = [B[i], B[Math.min(B.length - 1, i + 3)]], X = g.X(a[0]), Y = g.Y(a[1]), f = Math.atan2(g.Y(b[1]) - Y, g.X(b[0]) - X), c = g.c; c.save(); c.translate(X, Y); c.rotate(f); c.fillStyle = szin(sz); c.beginPath(); c.moveTo(7, 0); c.lineTo(-4, 5); c.lineTo(-4, -5); c.fill(); c.restore();
}

/* ---- Áramköri jelek; a koordináták a rajz világában, a méretek képpontban ---- */
const kapcsolasi = (g, x0, y0, x1, y1, hossz, f) => { const X = g.X(x0), Y = g.Y(y0), L = Math.hypot(g.X(x1) - X, g.Y(y1) - Y), c = g.c, a = Math.atan2(g.Y(y1) - Y, g.X(x1) - X), h = hossz / 2; c.save(); c.translate(X, Y); c.rotate(a); c.strokeStyle = c.fillStyle = szin('ink'); c.lineWidth = 2.5; c.beginPath(); c.moveTo(0, 0); c.lineTo(L / 2 - h, 0); c.moveTo(L / 2 + h, 0); c.lineTo(L, 0); c.stroke(); c.translate(L / 2, 0); f(c, h, a); c.restore(); };
const felirat = (g, x0, y0, x1, y1, s, d, o = {}) => { if (!s) return; const f = Math.abs(g.X(x1) - g.X(x0)) < Math.abs(g.Y(y1) - g.Y(y0)); g.cimke((x0 + x1) / 2, (y0 + y1) / 2, s, f ? { dx: d, ig: d < 0 ? 'right' : 'left', m: 15, ...o } : { dy: -Math.abs(d) * Math.sign(o.lent ? -1 : 1), ig: 'center', m: 15, ...o }); };
/** Ellenállás */
function ellen(g, x0, y0, x1, y1, s, d = 20, o) { kapcsolasi(g, x0, y0, x1, y1, 48, (c, h) => { c.fillStyle = szin('bg'); c.fillRect(-h, -9, 2 * h, 18); c.strokeRect(-h, -9, 2 * h, 18); }); felirat(g, x0, y0, x1, y1, s, d, o); }
/** Telep: a pozitív (hosszú, vékony) sarok a (x1, y1) vég felől van. */
function telep(g, x0, y0, x1, y1, s, d = 26, o) { kapcsolasi(g, x0, y0, x1, y1, 10, (c, h) => { c.lineWidth = 6; c.beginPath(); c.moveTo(-h, -9); c.lineTo(-h, 9); c.stroke(); c.lineWidth = 2.5; c.beginPath(); c.moveTo(h, -19); c.lineTo(h, 19); c.moveTo(h + 8, -15); c.lineTo(h + 16, -15); c.moveTo(h + 12, -19); c.lineTo(h + 12, -11); c.stroke(); }); felirat(g, x0, y0, x1, y1, s, d, o); }
/** Izzó: feny 0–1 (vagy több) között; kiegett: megszakadt izzószál. */
function izzo(g, x0, y0, x1, y1, s, feny = 0, kiegett = false, d = 30, o) {
  kapcsolasi(g, x0, y0, x1, y1, 34, (c, h) => {
    c.fillStyle = szin('bg'); c.beginPath(); c.arc(0, 0, h, 0, 7); c.fill();
    if (feny > .005 && !kiegett) { const f = Math.min(1.2, Math.sqrt(feny)), r = h + 34 * f, q = c.createRadialGradient(0, 0, h * .3, 0, 0, r); q.addColorStop(0, `rgba(245,190,60,${Math.min(.95, f)})`); q.addColorStop(1, 'rgba(245,190,60,0)'); c.fillStyle = q; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); }
    c.beginPath(); c.arc(0, 0, h, 0, 7); c.stroke(); const k = h * .707; c.lineWidth = 2; c.beginPath(); c.moveTo(-k, -k); if (kiegett) { c.lineTo(-k * .3, -k * .3); c.moveTo(k * .3, k * .3); } c.lineTo(k, k); c.moveTo(-k, k); if (kiegett) { c.lineTo(-k * .3, k * .3); c.moveTo(k * .3, -k * .3); } c.lineTo(k, -k); c.stroke();
  }); felirat(g, x0, y0, x1, y1, s, d, o);
}
/** Mérőműszer betűjellel. */
function muszer(g, x0, y0, x1, y1, betu, s, d = 30, o) { kapcsolasi(g, x0, y0, x1, y1, 34, (c, h, a) => { c.beginPath(); c.arc(0, 0, h, 0, 7); c.fillStyle = szin('bg'); c.fill(); c.stroke(); }); g.cimke((x0 + x1) / 2, (y0 + y1) / 2, betu, { ig: 'center', m: 18 }); felirat(g, x0, y0, x1, y1, s, d, o); }
function kapcsolo(g, x0, y0, x1, y1, zart, s, d = 24, o) { kapcsolasi(g, x0, y0, x1, y1, 40, (c, h) => { c.beginPath(); c.arc(-h, 0, 3.5, 0, 7); c.arc(h, 0, 3.5, 0, 7); c.fill(); c.beginPath(); c.moveTo(-h, 0); c.lineTo(zart ? h : h * .75, zart ? 0 : -h * .85); c.stroke(); }); felirat(g, x0, y0, x1, y1, s, d, o); }
function kondi(g, x0, y0, x1, y1, s, d = 28, o) { kapcsolasi(g, x0, y0, x1, y1, 12, (c, h) => { c.lineWidth = 4; c.beginPath(); c.moveTo(-h, -19); c.lineTo(-h, 19); c.moveTo(h, -19); c.lineTo(h, 19); c.stroke(); }); felirat(g, x0, y0, x1, y1, s, d, o); }
function tekercs(g, x0, y0, x1, y1, s, d = 26, o) { kapcsolasi(g, x0, y0, x1, y1, 72, (c, h) => { c.beginPath(); c.moveTo(-h, 0); for (let i = 0; i < 4; i++) c.arc(-h + 9 + 18 * i, 0, 9, Math.PI, 0); c.stroke(); }); felirat(g, x0, y0, x1, y1, s, d, o); }
/** Az áram haladó pontjai egy töröttvonal mentén; f a fázis képpontban, irány az előjele szerint. */
function aramlas(g, P, f, sz = 'kek', koz = 26) {
  const Q = P.map(([x, y]) => [g.X(x), g.Y(y)]), c = g.c; let s = ((f % koz) + koz) % koz; c.save(); c.globalCompositeOperation = 'destination-over'; c.fillStyle = szin(sz);
  for (let i = 1; i < Q.length; i++) { const [a, b] = Q[i - 1], [u, v] = Q[i], L = Math.hypot(u - a, v - b); for (; s < L; s += koz) { c.beginPath(); c.arc(a + (u - a) * s / L, b + (v - b) * s / L, 3.4, 0, 7); c.fill(); } s -= L; }
  c.restore();
}
/** Lineáris egyenletrendszer megoldása (Gauss-kiküszöbölés főelem-kiválasztással). */
function megold(A, b) {
  const n = b.length, M = A.map((r, i) => [...r, b[i]]);
  for (let i = 0; i < n; i++) { let k = i; for (let j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[k][i])) k = j; [M[i], M[k]] = [M[k], M[i]]; if (Math.abs(M[i][i]) < 1e-15) continue; for (let j = 0; j < n; j++) if (j !== i) { const q = M[j][i] / M[i][i]; if (q) for (let l = i; l <= n; l++) M[j][l] -= q * M[i][l]; } }
  return M.map((r, i) => Math.abs(r[i]) < 1e-15 ? 0 : r[n] / r[i]);
}
/** A látható fény színe a hullámhossz (nm) alapján; e a fényesség (0–1). */
function latszin(l, e = 1) {
  const s = l < 440 ? [(440 - l) / 60, 0, 1] : l < 490 ? [0, (l - 440) / 50, 1] : l < 510 ? [0, 1, (510 - l) / 20] : l < 580 ? [(l - 510) / 70, 1, 0] : l < 645 ? [1, (645 - l) / 65, 0] : [1, 0, 0], k = (l < 380 || l > 780 ? 0 : l < 420 ? .35 + .65 * (l - 380) / 40 : l > 700 ? .35 + .65 * (780 - l) / 80 : 1) * e;
  return `rgb(${s.map(x => Math.round(255 * Math.pow(Math.max(0, Math.min(1, x)) * k, .8)))})`;
}
/** Spektrum (hullámhossz → erősség) színe a képernyőn, a CIE-színillesztő görbék közelítésével; `erosseg` nélkül a legvilágosabb csatorna 1. */
function spektrumszin(f, erosseg) {
  const h = (l, m, a, b) => Math.exp(-.5 * ((l - m) / (l < m ? a : b)) ** 2); let X = 0, Y = 0, Z = 0;
  for (let l = 385; l < 750; l += 5) { const e = f(l); X += e * (1.056 * h(l, 599.8, 37.9, 31) + .362 * h(l, 442, 16, 26.7) - .065 * h(l, 501.1, 20.4, 26.2)); Y += e * (.821 * h(l, 568.8, 46.9, 40.5) + .286 * h(l, 530.9, 16.3, 31.1)); Z += e * (1.217 * h(l, 437, 11.8, 36) + .681 * h(l, 459, 26, 13.8)); }
  const C = [3.2406 * X - 1.5372 * Y - .4986 * Z, -.9689 * X + 1.8758 * Y + .0415 * Z, .0557 * X - .204 * Y + 1.057 * Z].map(x => Math.max(0, x)), m = erosseg ? erosseg : Math.max(...C, 1e-9);
  return `rgb(${C.map(x => { x = Math.min(1, x / m); return Math.round(255 * (x < .0031 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - .055)); })})`;
}
/** Kitöltött téglalap tetszőleges CSS-színnel, világkoordinátákban. */
const szines = (g, x0, y0, x1, y1, css) => { const a = Math.floor(g.X(Math.min(x0, x1))), b = Math.floor(g.Y(Math.max(y0, y1))); g.c.fillStyle = css; g.c.fillRect(a, b, Math.ceil(g.X(Math.max(x0, x1))) - a, Math.ceil(g.Y(Math.min(y0, y1))) - b); };

/* ---- Képalkotás tengelyközeli sugarakkal ---- */
const kepe = (f, t) => Math.abs(t - f) < 1e-6 ? Infinity : t * f / (t - f);
const lencse = (g, x, h, f, o = {}) => { const c = g.c, X = g.X(x), a = g.Y(h), b = g.Y(-h), w = 9; c.save(); c.fillStyle = szin('viz'); c.strokeStyle = szin('kek'); c.lineWidth = 2; c.beginPath(); if (f > 0) { c.moveTo(X, a); c.quadraticCurveTo(X + 2 * w, (a + b) / 2, X, b); c.quadraticCurveTo(X - 2 * w, (a + b) / 2, X, a); } else { c.moveTo(X - w, a); c.lineTo(X + w, a); c.quadraticCurveTo(X - w * .4, (a + b) / 2, X + w, b); c.lineTo(X - w, b); c.quadraticCurveTo(X + w * .4, (a + b) / 2, X - w, a); } c.fill(); c.stroke(); c.restore(); };
/** Tárgy vagy kép nyílként, világkoordinátákban. */
const targy = (g, x, h, sz, o = {}) => { const c = g.c, X = g.X(x), a = g.Y(0), b = g.Y(h), j = Math.sign(a - b) || 1; c.save(); c.strokeStyle = c.fillStyle = szin(sz); c.lineWidth = 4; c.setLineDash(o.sr || []); c.beginPath(); c.moveTo(X, a); c.lineTo(X, b + j * 8); c.stroke(); c.beginPath(); c.moveTo(X, b); c.lineTo(X - 7, b + j * 12); c.lineTo(X + 7, b + j * 12); c.fill(); c.restore(); };
/** Képszerkesztés: s = 1 lencse, s = −1 tükör; h a tárgy magassága, M az eszköz félmagassága. */
function kepszerk(g, { f, t, h, s, M, nev = true }) {
  const k = kepe(f, t), H = isFinite(k) ? -h * k / t : 0, L = Math.max(Math.abs(g.h.x0), Math.abs(g.h.x1)) * 1.1, S = [[h, 'voros'], [0, 'arany'], [-h * f / (t - f || 1e-9), 'zold']];
  g.vonal([[g.h.x0, 0], [g.h.x1, 0]], 'halk', { v: 1.2 }); const jel = (x, n) => { if (x < g.h.x0 || x > g.h.x1) return; g.vonal([[x, 0], [x, 0]], 'ink'); g.pont(x, 0, 'ink', 4); g.cimke(x, 0, n, { ig: 'center', dy: -15, dolt: true, m: 16 }); };
  for (const [y, sz] of S) { if (Math.abs(y) > M) continue; const te = (y - h) / t, ki = te - y / f; nyilasVonal(g, Array.from({ length: 40 }, (_, i) => [-t + t * i / 39, h + (y - h) * i / 39]), sz, { v: 2 }); nyilasVonal(g, Array.from({ length: 60 }, (_, i) => [s * L * i / 59, y + ki * L * i / 59]), sz, { v: 2, hol: .3 }); if (k < 0) g.vonal([[0, y], [s * k, H]], sz, { sr: [5, 5], v: 1.3 }); if (sz === 'zold' && f > 0 && t < f) g.vonal([[-f, 0], [-t, h]], sz, { sr: [5, 5], v: 1.3 }); if (sz === 'zold' && f < 0) g.vonal([[0, y], [-f, 0]], sz, { sr: [3, 5], v: 1.2 }); }
  jel(-f, 'F'); if (s > 0) jel(f, "F'"); else jel(-2 * f, 'G');
  if (s > 0) lencse(g, 0, M, f); else { const c = g.c, X = g.X(0), a = g.Y(M), b = g.Y(-M), w = f > 0 ? -1 : 1; c.save(); c.strokeStyle = szin('ko'); c.lineWidth = 6; c.beginPath(); c.moveTo(X + w * 14, a); c.quadraticCurveTo(X - w * 14, (a + b) / 2, X + w * 14, b); c.stroke(); c.restore(); }
  targy(g, -t, h, 'ink'); if (nev) g.cimke(-t, 0, 'tárgy', { ig: 'center', dy: h > 0 ? -34 : 20, m: 14 }); if (isFinite(k) && Math.abs(H) * g.sy > 3) { targy(g, s * k, H, 'kek', k < 0 ? { sr: [6, 4] } : {}); if (nev && s * k > g.h.x0 && s * k < g.h.x1) g.cimke(s * k, 0, 'kép', { ig: 'center', dy: H > 0 ? -34 : 20, m: 14, sz: 'kek' }); }
  return { k, H, N: H / h };
}
const kepadat = (f, t, h) => { const k = kepe(f, t), N = -k / t; return isFinite(k) && Math.abs(k) < 5000 ? [['képtávolság, <i>k</i>', sz(k, 1) + ' cm', 'kek'], ['a kép', `${k > 0 ? 'valódi' : 'látszólagos'}, ${N < 0 ? 'fordított' : 'egyenes állású'}`], ['nagyítás', sz(Math.abs(N)) + '-szoros']] : [['képtávolság, <i>k</i>', 'végtelen'], ['a kép', 'a kilépő sugarak párhuzamosak'], ['nagyítás', '–']]; };

/** Egyenként becsapódó részecskék képe két résen át: közös alap a fotonos és az elektronos kísérlethez.
    c: {leiras, szin(p), csik(p) csíktávolság mm-ben, params, …a szimuláció többi mezője} */
function becsapodasok(c) {
  const el = (p, x) => { const u = x / 22, b = Math.abs(u) < 1e-9 ? 1 : (Math.sin(Math.PI * u) / (Math.PI * u)) ** 2; return b * (p.r === 'k' ? Math.cos(Math.PI * x / c.csik(p)) ** 2 : .5); };
  const lo = (p, n) => { for (let i = 0; i < n; i++) { let x, k = 0; do { x = Math.random() * 60 - 30; } while (Math.random() > el(p, x) && ++k < 200); p.B.push([x, Math.random() * 14 - 7]); p.H[Math.floor((x + 30) / .6)]++; } }, torol = p => { p.B = []; p.H = Array(100).fill(0); p.m = 0; };
  return {
    arany: .42, grafLeiras: 'A becsapódások száma a hely szerint', elo: true, idoNelkul: true, alap: false,
    valaszt: [{ id: 'r', nev: 'A rések', def: 'k', opciok: [['k', 'Mindkettő nyitva'], ['e', 'Csak az egyik']] }], ...c,
    indul(p) { torol(p); }, lep(p, dt) { p.m += p.n * dt; const k = Math.floor(p.m); p.m -= k; if (p.B.length < 20000) lo(p, k); },
    hatar: () => ({ x0: -31, x1: 31, y0: -7.6, y1: 7.6, sima: true }),
    rajz(g, p) { g.c.fillStyle = '#101216'; g.c.fillRect(g.X(-30), g.Y(7.4), 60 * g.sx, 14.8 * g.sy); g.c.fillStyle = c.szin(p); const s = p.B.length > 4000 ? 1.4 : p.B.length > 800 ? 2 : 3; for (const [x, y] of p.B) g.c.fillRect(g.X(x) - s / 2, g.Y(y) - s / 2, s, s); },
    grafHatar: p => ({ x0: -30, x1: 30, y0: 0, y1: Math.max(8, ...(p.H || [0])) * 1.12 }),
    graf(g, p) { g.racs('x (mm)', 'darab', { xl: 10 }); p.H.forEach((n, i) => { if (n) g.teg(-30 + i * .6, 0, -30 + i * .6 + .52, n, 'kek', .75); }); if (p.g && p.B.length) { let s = 0; for (let i = 0; i < 100; i++) s += el(p, -29.7 + i * .6); g.gorbe(x => el(p, x) / s * p.B.length, -30, 30, 'voros', { v: 2, n: 400 }); } },
    valtozott(api, id) { if (id !== 'n' && id !== 'g') torol(api.p); },
    extra(api) { for (const n of [1, 100, 2000]) api.gomb(`+${n}`, () => { if (api.p.B.length < 20000) lo(api.p, n); api.ujra(); }); api.gomb('Törlés', () => { torol(api.p); api.ujra(); }); }
  };
}
