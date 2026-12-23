/* Közös motor: rajzvászon világkoordinátákkal, lejátszó, csúszkák, kiírások.
   Egy szimuláció = egy objektum a SZIM táblában, kulcsa a weboldalon belüli útvonal. */
const SZIM = {};
const G = 10;                                   // a jegyzet végig g = 10 m/s²-tel számol
const RAD = Math.PI / 180;
/** Szám magyarosan: tizedesvessző, valódi mínuszjel. */
const sz = (x, n = 2) => (Math.abs(x) < 0.5 * 10 ** -n ? 0 : x).toFixed(n).replace('.', ',').replace('-', '−');
const szin = nev =>
  (szin.el ??= document.body.appendChild(Object.assign(document.createElement('i'), { hidden: true })),
   szin.el.style.color = `var(--${nev})`, getComputedStyle(szin.el).color);
const SERIF = "'STIX Two Text', Cambria, Georgia, serif";
const lepes = (tart, db) => {                   // „kerek” osztásköz
  const n = tart / db, e = 10 ** Math.floor(Math.log10(n)), m = n / e;
  return (m > 5 ? 10 : m > 2 ? 5 : m > 1 ? 2 : 1) * e;
};
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
/** Véletlen mérési hiba: x-et rel arányú szórással, n tizedesre kerekítve adja vissza. */
const mert = (x, rel, n = 2) => +(x * (1 + rel * gauss())).toFixed(n);
const hat = (x, a, b) => Math.max(a, Math.min(b, x));      // x az [a; b] közé szorítva
/** Tíz hatványaival írt szám, például 3,2·10⁵. */
const tiz = (x, n = 2) => { if (!x) return '0'; let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { m /= 10; e++; } return `${sz(m, n)}·10${String(e).replace(/./g, c => c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])}`; };
/** Hajítás vízszintes talajról. */
const lo = (v, a) => { const vx = v * Math.cos(a * RAD), vy = v * Math.sin(a * RAD), T = 2 * vy / G; return { vx, vy, T, R: vx * T, m: vy * vy / 20, x: t => vx * t, y: t => vy * t - G * t * t / 2 }; };
const kerekFel = (x, s) => Math.ceil(x / s - 1e-9) * s;

class Rajz {
  constructor(vaszon) { this.v = vaszon; this.c = vaszon.getContext('2d'); }
  /** Előkészítés; egyenlo = ugyanaz a lépték a két tengelyen. */
  kezd(h, { egyenlo = true, mag } = {}) {
    const W = this.v.clientWidth, H = mag, d = devicePixelRatio || 1;
    if (this.v.width !== Math.round(W * d) || this.v.height !== Math.round(H * d)) {
      this.v.style.height = H + 'px'; this.v.width = Math.round(W * d); this.v.height = Math.round(H * d);
    }
    this.c.setTransform(d, 0, 0, d, 0, 0); this.c.clearRect(0, 0, W, H);
    this.W = W; this.H = H; [this.bal, this.le, this.fel, this.jobb] = h.sima ? [10, 10, 10, 10] : [46, 44, 22, 20];
    const w = W - this.bal - this.jobb, m = H - this.le - this.fel;
    this.sx = w / (h.x1 - h.x0); this.sy = m / (h.y1 - h.y0);
    if (egyenlo) this.sx = this.sy = Math.min(this.sx, this.sy);
    this.h = { ...h, x1: h.x0 + w / this.sx, y1: h.y0 + m / this.sy };
    if (h.sima && egyenlo) {                       // tengely nélküli jelenet: középre kerül
      const a = (this.h.x1 - h.x1) / 2, b = h.lent ? 0 : (this.h.y1 - h.y1) / 2; this.h.x0 -= a; this.h.x1 -= a; this.h.y0 -= b; this.h.y1 -= b;
    }
    this.sz = {}; for (const n of ['bg', 'ink', 'halk', 'racs', 'vonal', 'kek', 'voros', 'fold', 'viz', 'ko', 'lap', 'zold', 'arany']) this.sz[n] = szin(n);
  }
  X(x) { return this.bal + (x - this.h.x0) * this.sx; }
  Y(y) { return this.H - this.le - (y - this.h.y0) * this.sy; }
  ir(px, py, s, { sz = 'ink', ig = 'left', dolt = false, m = 15, alap = 'middle' } = {}) {
    const c = this.c; c.font = `${dolt ? 'italic ' : ''}${m}px ${dolt ? SERIF : "'Source Sans 3', Arial, sans-serif"}`;
    c.textAlign = ig; c.textBaseline = alap; c.lineJoin = 'round'; c.lineWidth = 4;
    const [fo, also] = String(s).split('_');       // 'v_y': az aláhúzás után alsó index áll
    const w = c.measureText(fo).width + (also ? c.measureText(also).width * .7 : 0), e = ig === 'left' ? 0 : ig === 'right' ? w : w / 2;
    if (w < this.W) px = hat(px, e + 3, this.W - w + e - 3); py = hat(py, m * .55, this.H - m * .55);      // a felirat ne lógjon ki
    c.strokeStyle = this.sz.bg; c.fillStyle = this.sz[sz]; const korvonal = sz !== 'bg'; if (korvonal) c.strokeText(fo, px, py); c.fillText(fo, px, py);
    if (also) { const x = px + c.measureText(fo).width * (ig === 'center' ? .5 : 1); c.textAlign = 'left'; c.font = c.font.replace(/[\d.]+px/, m * .7 + 'px'); if (korvonal) c.strokeText(also, x, py + m * .3); c.fillText(also, x, py + m * .3); }
  }
  racs(xn, yn, { xl, yl } = {}) {
    const c = this.c, h = this.h, dx = xl || lepes(h.x1 - h.x0, Math.max(3, this.W / 90)), dy = yl || lepes(h.y1 - h.y0, Math.max(3, this.H / 65));
    c.lineWidth = 1; c.strokeStyle = this.sz.racs; c.beginPath();
    const xs = [], ys = [];
    for (let x = Math.ceil(h.x0 / dx) * dx; x <= h.x1 + 1e-9; x += dx) xs.push(x);
    for (let y = Math.ceil(h.y0 / dy) * dy; y <= h.y1 + 1e-9; y += dy) ys.push(y);
    for (const x of xs) { c.moveTo(this.X(x), this.fel); c.lineTo(this.X(x), this.H - this.le); }
    for (const y of ys) { c.moveTo(this.bal, this.Y(y)); c.lineTo(this.W - this.jobb, this.Y(y)); }
    c.stroke();
    const nx = Math.max(0, -Math.floor(Math.log10(dx) + 1e-9)), ny = Math.max(0, -Math.floor(Math.log10(dy) + 1e-9));
    for (const x of xs) if (this.X(x) < this.W - this.jobb - 48) this.ir(this.X(x), this.H - this.le + 14, sz(x, nx), { sz: 'halk', ig: 'center', m: 13 });
    for (const y of ys) if (this.Y(y) > this.fel + 14) this.ir(this.bal - 7, this.Y(y), sz(y, ny), { sz: 'halk', ig: 'right', m: 13 });
    this.ir(this.W - this.jobb, this.H - this.le + 15, xn, { ig: 'right', dolt: true, m: 16 });
    this.ir(6, 12, yn, { dolt: true, m: 16 });
  }
  vonal(pt, sz = 'ink', { v = 2, sr = [], a = 1 } = {}) {
    const c = this.c; c.save(); c.globalAlpha = a; c.setLineDash(sr); c.lineWidth = v; c.lineJoin = 'round'; c.strokeStyle = this.sz[sz];
    c.beginPath(); pt.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](this.X(x), this.Y(y))); c.stroke(); c.restore();
  }
  folt(pt, sz, a = 1) {
    const c = this.c; c.save(); c.globalAlpha = a; c.fillStyle = this.sz[sz]; c.beginPath();
    pt.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](this.X(x), this.Y(y))); c.fill(); c.restore();
  }
  pont(x, y, sz = 'ink', r = 7, { a = 1, ures = false } = {}) {
    const c = this.c; c.save(); c.globalAlpha = a; c.beginPath(); c.arc(this.X(x), this.Y(y), r, 0, 7);
    if (ures) { c.fillStyle = this.sz.bg; c.fill(); c.lineWidth = 2; c.strokeStyle = this.sz[sz]; c.stroke(); } else { c.fillStyle = this.sz[sz]; c.fill(); } c.restore();
  }
  /** Nyíl a világ (x,y) pontjából; (dx,dy) képpontban, felfelé pozitív. */
  nyil(x, y, dx, dy, sz = 'ink', felirat = '') {
    const c = this.c, L = Math.hypot(dx, dy); if (L < 3) return;
    const a = this.X(x), b = this.Y(y), ux = dx / L, uy = -dy / L, f = Math.min(11, L * .5), e = a + dx, g = b - dy;
    c.strokeStyle = c.fillStyle = this.sz[sz]; c.lineWidth = 3; c.beginPath(); c.moveTo(a, b); c.lineTo(e - ux * f * .7, g - uy * f * .7); c.stroke();
    c.beginPath(); c.moveTo(e, g); c.lineTo(e - ux * f - uy * f * .42, g - uy * f + ux * f * .42); c.lineTo(e - ux * f + uy * f * .42, g - uy * f - ux * f * .42); c.fill();
    if (felirat && L > 11) this.ir(hat(e + ux * 13, 12, this.W - 16), hat(g + uy * 13, 12, this.H - 12), felirat, { sz, dolt: true, m: 18, ig: 'center' });
  }
  /** Nyíl világegységben megadott hosszal. */
  vek(x, y, dx, dy, sz, felirat) { this.nyil(x, y, dx * this.sx, dy * this.sy, sz, felirat); }
  /** Az f függvény grafikonja a és b között. */
  gorbe(f, a, b, sz = 'ink', o = {}) { const n = o.n || 160; this.vonal(Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, f(x)]; }), sz, { v: 2.5, ...o }); }
  teg(x0, y0, x1, y1, sz, a = 1) { this.folt([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], sz, a); }
  keret(x0, y0, x1, y1, sz = 'ink', o) { this.vonal([[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0], [x1, y0]], sz, o); }
  /** Kör világegységben megadott sugárral; toltes: kitöltés színe. */
  kor(x, y, r, sz = 'ink', { v = 2, toltes, a = 1, sr = [], a0 = 0, a1 = 360 } = {}) {
    const c = this.c; c.save(); c.globalAlpha = a; c.beginPath(); c.arc(this.X(x), this.Y(y), Math.max(0, r * this.sx), -a0 * RAD, -a1 * RAD, true);
    if (toltes) { c.fillStyle = this.sz[toltes]; c.fill(); } if (v) { c.setLineDash(sr); c.lineWidth = v; c.strokeStyle = this.sz[sz]; c.stroke(); } c.restore();
  }
  /** Forgatott téglalap: középpont világegységben, méret képpontban, szög fokban. */
  doboz(x, y, w, h, fok = 0, sz = 'ko', { a = 1, sarok = 3, keret } = {}) {
    const c = this.c; c.save(); c.translate(this.X(x), this.Y(y)); c.rotate(-fok * RAD); c.globalAlpha = a; c.fillStyle = this.sz[sz]; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, sarok); c.fill();
    if (keret) { c.lineWidth = 2; c.strokeStyle = this.sz[keret]; c.stroke(); } c.restore();
  }
  /** Rugó két világpont között, n menettel, w képpont széles. */
  rugo(x0, y0, x1, y1, { n = 12, w = 16, sz = 'ink', v = 2 } = {}) {
    const a = this.X(x0), b = this.Y(y0), dx = this.X(x1) - a, dy = this.Y(y1) - b, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, c = this.c, e = Math.min(10, L * .1);
    c.lineWidth = v; c.lineJoin = 'round'; c.strokeStyle = this.sz[sz]; c.beginPath(); c.moveTo(a, b); c.lineTo(a + ux * e, b + uy * e);
    for (let i = 0; i < n * 2; i++) { const s = e + (L - 2 * e) * (i + .5) / (n * 2), k = (i % 2 ? -1 : 1) * w / 2; c.lineTo(a + ux * s - uy * k, b + uy * s + ux * k); }
    c.lineTo(a + ux * (L - e), b + uy * (L - e)); c.lineTo(a + dx, b + dy); c.stroke();
  }
  /** Felirat világkoordinátában, képpontos eltolással. */
  cimke(x, y, s, o = {}) { this.ir(this.X(x) + (o.dx || 0), this.Y(y) - (o.dy || 0), s, o); }
  /** Két pont közötti méretvonal felirattal. */
  meret(x0, y0, x1, y1, s, sz = 'halk') {
    const L = Math.hypot(this.X(x1) - this.X(x0), this.Y(y1) - this.Y(y0)) || 1, nx = (this.Y(y1) - this.Y(y0)) / L, ny = -(this.X(x1) - this.X(x0)) / L, c = this.c;
    this.vonal([[x0, y0], [x1, y1]], sz, { v: 1.3 }); c.lineWidth = 1.3; c.strokeStyle = this.sz[sz]; c.beginPath();
    for (const [x, y] of [[x0, y0], [x1, y1]]) { const a = this.X(x), b = this.Y(y); c.moveTo(a - nx * 5, b - ny * 5); c.lineTo(a + nx * 5, b + ny * 5); } c.stroke();
    this.ir((this.X(x0) + this.X(x1)) / 2 + nx * 13, (this.Y(y0) + this.Y(y1)) / 2 + ny * 13, s, { ig: Math.abs(nx) > .7 ? (nx > 0 ? 'left' : 'right') : 'center', sz: sz === 'halk' ? 'ink' : sz });
  }
  /** Pozitív vagy negatív töltés. */
  tolt(x, y, q, r = 13) { this.pont(x, y, q > 0 ? 'voros' : q < 0 ? 'kek' : 'ko', r); if (q) { const c = this.c, a = this.X(x), b = this.Y(y), k = r * .5; c.strokeStyle = this.sz.bg; c.lineWidth = 2.2; c.beginPath(); c.moveTo(a - k, b); c.lineTo(a + k, b); if (q > 0) { c.moveTo(a, b - k); c.lineTo(a, b + k); } c.stroke(); } }
  /** Vízszintes oszlopok (energiák, hőmérleg): [név, érték, szín] sorok, közös max-szal; negatív érték balra nő. */
  savok(sorok, max, egys, { n = 1, min = 0 } = {}) {
    const c = this.c, bal = Math.min(170, this.W * .36), sor = (this.H - 16) / sorok.length, h = Math.min(26, sor * .6), hely = this.W - bal - 96, k = hely / (max - min || 1), nulla = bal - min * k;
    sorok.forEach(([nev, e, szn], i) => {
      const y = 8 + sor * (i + .5); this.ir(bal - 12, y, nev, { ig: 'right', m: 15 }); c.fillStyle = this.sz.racs; c.fillRect(bal, y - h / 2, hely, h);
      const L = hat(e, min, max) * k; c.fillStyle = this.sz[szn]; c.fillRect(nulla + Math.min(0, L), y - h / 2, Math.abs(L), h); this.ir(bal + hely + 8, y, `${sz(e, n)} ${egys}`, { m: 15 });
    });
    if (min < 0) { c.strokeStyle = this.sz.ink; c.lineWidth = 1.5; c.beginPath(); c.moveTo(nulla, 6); c.lineTo(nulla, this.H - 6); c.stroke(); }
  }
  /** Szögív a vízszintestől (fokban), felirattal. */
  iv(x, y, a0, a1, r, felirat, sz = 'ink') {
    const c = this.c, px = this.X(x), py = this.Y(y); c.lineWidth = 1.5; c.strokeStyle = this.sz[sz];
    c.beginPath(); c.arc(px, py, r, -a0 * RAD, -a1 * RAD, a1 > a0); c.stroke();
    const k = (a0 + a1) / 2 * RAD; this.ir(px + (r + 17) * Math.cos(k), py - (r + 17) * Math.sin(k), felirat, { ig: 'center', sz });
  }
}

const palya = (T, x, y, n = 90) => Array.from({ length: n + 1 }, (_, i) => [x(T * i / n), y(T * i / n)]);

/** Egy szimuláció felépítése a megadott elemben. Visszatér a leállító függvénnyel.
    Három fajta van:
    - ido(p) megadva: véges folyamat, az idő csúszkával is állítható (t = 0…T);
    - elo: true: folyamatosan futó jelenet, az állapotot indul(p) hozza létre és lep(p, dt, t) lépteti;
    - egyik sem: álló ábra, csak a csúszkák változtatják. */
function futtat(hely, s) {
  const elo = !!s.elo, allo = !elo && !s.ido;
  hely.innerHTML = `<div class="kepes"><canvas id="szinter" role="img" aria-label="${s.leiras}"${s.huz ? ' tabindex="0"' : ''}></canvas>
    <div class="lejatszo"${allo ? ' hidden' : ''}><button class="fo" id="indit">Lejátszás</button><button id="elore">${elo ? 'Újrakezdés' : 'Elejére'}</button>
    <input class="idocs" id="ido" type="range" min="0" max="1000" value="0" aria-label="Eltelt idő"${elo ? ' hidden' : ''}><output id="idoki"${s.idoNelkul ? ' hidden' : ''}></output>
    <div class="seb" role="group" aria-label="Lejátszási sebesség">${[[.1, '0,1×'], [.25, '¼×'], [.5, '½×'], [1, '1×']].map(([v, n]) => `<button data-v="${v}">${n}</button>`).join('')}</div></div>
    <div class="uzenet" id="uzenet" aria-live="${elo ? 'off' : 'polite'}"></div>${s.graf ? '<canvas id="graf" role="img" aria-label="' + s.grafLeiras + '" style="margin-top:14px"></canvas>' : ''}</div>
    <div class="vez"><div id="val"></div><div id="cs"></div><div id="kap"></div><div class="gombok" id="gombok"></div><dl id="adat"></dl></div>`;
  const $ = i => hely.querySelector('#' + i);
  const p = {}; for (const a of [...(s.params || []), ...(s.kapcs || []), ...(s.valaszt || [])]) p[a.id] = a.def;
  let t = 0, fut = 0, elozo = 0, seb = s.seb || 1, vege = null;
  const g = new Rajz($('szinter')), g2 = s.graf && new Rajz($('graf'));

  $('val').innerHTML = (s.valaszt || []).map(a => `<div class="valaszt" role="group" aria-label="${a.nev}"><span>${a.nev}</span><div>${a.opciok.map(([v, n]) => `<button data-a="${a.id}" data-v="${v}">${n}</button>`).join('')}</div></div>`).join('');
  $('cs').innerHTML = (s.params || []).map(a => `<label class="p" style="--c:var(--${a.szin || 'kek'})"><span>${a.nev}${a.jel ? `, <span class="k"><i>${a.jel}</i></span>` : ''}</span><b id="b-${a.id}"></b>
    <input type="range" id="p-${a.id}" min="${a.min}" max="${a.max}" step="${a.step}" value="${a.def}"></label>`).join('');
  $('kap').innerHTML = (s.kapcs || []).map(a => `<label class="kap"><input type="checkbox" id="p-${a.id}" ${a.def ? 'checked' : ''}><span>${a.nev}</span></label>`).join('');
  const valGomb = [...$('val').querySelectorAll('button')];
  const feliratok = () => {
    for (const a of s.params || []) $('b-' + a.id).textContent = a.ki ? a.ki(p[a.id], p) : sz(p[a.id], a.tiz || 0) + (a.egys === '°' ? '°' : a.egys ? ' ' + a.egys : '');
    valGomb.forEach(b => b.setAttribute('aria-pressed', String(p[b.dataset.a]) === b.dataset.v));
  };

  const T = () => elo ? Infinity : allo ? 1 : s.ido(p);
  function ujra() {
    if (!hely.isConnected) return;
    const W = $('szinter').clientWidth, mag = Math.round(Math.max(s.minMag || 300, Math.min(520, W * (s.arany || .56))));
    g.kezd(s.hatar(p, W / mag), { mag, egyenlo: s.egyenlo !== false }); s.rajz(g, p, t, T());
    if (g2) { g2.kezd(s.grafHatar ? s.grafHatar(p, t) : { x0: 0, x1: 1, y0: 0, y1: 1 }, { egyenlo: false, mag: s.grafMag || Math.max(210, Math.min(260, W * .34)) }); s.graf(g2, p, t, T()); }
    if (!elo) $('ido').value = t / T() * 1000;
    $('idoki').innerHTML = s.idoki ? s.idoki(p, t) : `<i>t</i> = ${sz(t)} s`;
    $('indit').textContent = fut ? 'Szünet' : 'Lejátszás';
    $('adat').innerHTML = s.adatok(p, t, T()).map(([n, e, c]) => `<div><dt>${n}</dt><dd${c ? ` style="color:var(--${c})"` : ''}>${e}</dd></div>`).join('');
    if (s.uzenet) { const u = s.uzenet(p, t, T()) || ''; if (u !== ujra.u) $('uzenet').innerHTML = ujra.u = u; }
    s.kesobb?.(api, t);
  }
  function kocka(most) {
    if (!fut || !hely.isConnected) return;
    const dt = Math.min(.1, Math.max(0, most - elozo) / 1000) * seb * (s.gyors ? s.gyors(p) : 1); elozo = most;
    if (elo) { s.lep?.(p, dt, t); t += dt; if (s.allj?.(p, t)) { fut = 0; ujra(); vege?.(); return; } ujra(); fut = fut && requestAnimationFrame(kocka); return; }
    t = Math.min(T(), t + dt);
    if (t >= T()) { if (s.ismetel) t = 0; else { fut = 0; ujra(); vege?.(); return; } }
    ujra(); fut = requestAnimationFrame(kocka);
  }
  const all = () => { cancelAnimationFrame(fut); fut = 0; };
  const megy = (elolrol) => { all(); if (elolrol || t >= T() - 1e-6 || elo && s.allj?.(p, t)) { t = 0; s.indul?.(p); } elozo = performance.now(); fut = requestAnimationFrame(kocka); ujra(); };
  const api = { p, $, hely, ujra, megy, all, fut: () => !!fut, ido: x => { all(); t = x; ujra(); }, most: () => t, vegen: f => vege = f,
    elejere() { t = 0; s.indul?.(p); ujra(); }, beallit(id, v) { p[id] = v; if ($('p-' + id)) $('p-' + id).value = v; feliratok(); } };

  $('indit').onclick = () => fut ? (all(), ujra()) : megy();
  $('elore').onclick = () => { if (elo) api.elejere(); else { s.indul?.(p); api.ido(0); } };
  $('ido').oninput = e => api.ido(e.target.value / 1000 * T());
  const sebk = [...hely.querySelectorAll('.seb button')], sebj = () => sebk.forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === seb));
  sebk.forEach(b => b.onclick = () => { seb = +b.dataset.v; sebj(); }); sebj();
  /** Paraméter változott: véges folyamatnál az idő aránya marad, a folyamatos jelenet szükség esetén újraindul. */
  const valtozas = (id, f) => { const r = elo ? 0 : t / T(); f(); if (elo) { if (s.ujraindit === true || s.ujraindit?.includes(id)) { t = 0; s.indul?.(p); } } else t = Math.min(r, 1) * T(); s.valtozott?.(api, id); feliratok(); ujra(); };
  for (const a of s.params || []) $('p-' + a.id).oninput = e => valtozas(a.id, () => p[a.id] = +e.target.value);
  for (const a of s.kapcs || []) $('p-' + a.id).onchange = e => valtozas(a.id, () => p[a.id] = e.target.checked);
  valGomb.forEach(b => b.onclick = () => valtozas(b.dataset.a, () => { const a = s.valaszt.find(a => a.id === b.dataset.a); p[a.id] = a.opciok.find(o => String(o[0]) === b.dataset.v)[0]; }));
  const gomb = (nev, f) => { const b = document.createElement('button'); b.textContent = nev; b.onclick = f; $('gombok').append(b); return b; };
  if (s.alap !== false && (s.params?.length > 1 || s.alap)) gomb(s.alap || 'A példa adatai', () => { for (const a of [...(s.params || []), ...(s.valaszt || [])]) api.beallit(a.id, a.def); s.alapra?.(p); if (elo) { t = 0; s.indul?.(p); } else t = Math.min(t, T()); s.valtozott?.(api); feliratok(); ujra(); });
  api.gomb = gomb; s.indul?.(p); s.extra?.(api, hely);

  // Húzható pontok: huz(p) → [{ x, y, be(x, y) }] világkoordinátában
  if (s.huz) {
    const v = $('szinter'); let fog = -1, utolso = 0;
    const hol = e => { const r = v.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const melyik = (x, y) => { let j = -1, d = 30; s.huz(p, t).forEach((h, i) => { const k = Math.hypot(g.X(h.x) - x, g.Y(h.y) - y); if (k < d) { d = k; j = i; } }); return j; };
    const tesz = (i, x, y) => { s.huz(p, t)[i].be(hat(x, g.h.x0, g.h.x1), hat(y, g.h.y0, g.h.y1)); s.valtozott?.(api); feliratok(); ujra(); };
    v.addEventListener('touchstart', e => { const r = v.getBoundingClientRect(), q = e.touches[0]; if (melyik(q.clientX - r.left, q.clientY - r.top) >= 0) e.preventDefault(); }, { passive: false });
    v.addEventListener('pointerdown', e => { fog = melyik(...hol(e)); if (fog >= 0) { utolso = fog; v.setPointerCapture(e.pointerId); v.style.cursor = 'grabbing'; } });
    v.addEventListener('pointermove', e => { const [x, y] = hol(e); if (fog < 0) v.style.cursor = melyik(x, y) >= 0 ? 'grab' : ''; else tesz(fog, g.h.x0 + (x - g.bal) / g.sx, g.h.y0 + (g.H - g.le - y) / g.sy); });
    const enged = () => { if (fog >= 0) { fog = -1; v.style.cursor = ''; s.elenged?.(api); } }; v.addEventListener('pointerup', enged); v.addEventListener('pointercancel', enged);
    v.addEventListener('keydown', e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; const h = s.huz(p, t); if (!d || !h.length) return; e.preventDefault(); const q = h[utolso % h.length], k = e.shiftKey ? 24 : 6; tesz(utolso % h.length, q.x + d[0] * k / g.sx, q.y + d[1] * k / g.sy); });
  }
  feliratok(); t = elo || allo ? 0 : (s.kezd ?? .4) * T(); ujra();
  if (elo && s.magatol !== false && !matchMedia('(prefers-reduced-motion: reduce)').matches) megy();
  const ro = new ResizeObserver(ujra); ro.observe($('szinter'));
  const mo = new MutationObserver(ujra); mo.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  const mq = matchMedia('(prefers-color-scheme: dark)'); mq.addEventListener('change', ujra);
  document.fonts?.ready.then(ujra);
  return () => { all(); ro.disconnect(); mo.disconnect(); mq.removeEventListener('change', ujra); };
}

/** Mérési napló: táblázat, grafikon, illesztett egyenes és (ha van kérdés) a kiszámolt mennyiség ellenőrzése.
    cfg: { rogzit(p, t) → mérés vagy null, gombnev, oszlopok: [[fejléc, m → szöveg]], x(m), y(m), xn, yn, hatar, origo, cim,
           meredekseg(k, b) → szöveg, kerdes: { nev, egys, igazi(p), tures, segit, jo } } */
function meres(api, cfg) {
  const { p } = api; p.naplo = [];
  const d = document.createElement('div'); d.className = 'meres';
  d.innerHTML = `<div><h2>Mérési napló</h2><div class="tab"><table><thead><tr>${cfg.oszlopok.map(o => `<th>${o[0]}</th>`).join('')}</tr></thead><tbody></tbody></table></div></div>
    <div><h2>${cfg.cim}</h2><canvas role="img" aria-label="A mért pontok grafikonja" style="margin:8px 0"></canvas><label class="kap"><input type="checkbox" class="egy"><span>${cfg.atlag ? 'A mérések átlaga (legalább 3 mérés kell)' : 'Illesztett egyenes (legalább 3 különböző mérés kell)'}</span></label>
    ${cfg.kerdes ? `<div class="gombok" style="align-items:center"><label>Szerintem ${cfg.kerdes.nev} = <input type="text" inputmode="decimal" class="tipp" autocomplete="off"> ${cfg.kerdes.egys}</label><button class="ell">Ellenőrzés</button></div><div class="uzenet valasz" aria-live="polite"></div>` : ''}</div>`;
  api.hely.append(d);
  const q = c => d.querySelector(c), g = new Rajz(q('canvas')), egy = q('.egy');
  const illeszt = () => {
    const X = p.naplo.map(cfg.x), Y = p.naplo.map(cfg.y), n = X.length; if (cfg.atlag) return [0, Y.reduce((s, y) => s + y, 0) / n]; if (cfg.origo) return [X.reduce((s, x, i) => s + x * Y[i], 0) / X.reduce((s, x) => s + x * x, 0), 0];
    const a = X.reduce((s, x) => s + x, 0) / n, b = Y.reduce((s, x) => s + x, 0) / n, k = X.reduce((s, x, i) => s + (x - a) * (Y[i] - b), 0) / X.reduce((s, x) => s + (x - a) ** 2, 0); return [k, b - k * a];
  };
  const rajzol = () => {
    if (!d.isConnected) return;
    const eleg = cfg.atlag ? p.naplo.length >= 3 : new Set(p.naplo.map(m => cfg.x(m).toPrecision(4))).size >= 3; egy.disabled = !eleg; if (!eleg) egy.checked = false;
    q('tbody').innerHTML = p.naplo.map(m => `<tr>${cfg.oszlopok.map(o => `<td>${o[1](m)}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${cfg.oszlopok.length}" style="text-align:left">Az első mérés után itt jelennek meg az adatok.</td></tr>`;
    const h = typeof cfg.hatar === 'function' ? cfg.hatar(p) : cfg.hatar;
    g.kezd(h, { egyenlo: false, mag: 250 }); g.racs(cfg.xn, cfg.yn);
    if (egy.checked) { const [k, b] = illeszt(); g.vonal([[h.x0, k * h.x0 + b], [h.x1, k * h.x1 + b]], 'kek', { v: 2 }); const x = h.x0 + (h.x1 - h.x0) * .5, jobb = k > 0; g.ir(jobb ? g.W - 24 : g.W - 24, jobb ? g.H - g.le - 20 : g.fel + 14, cfg.meredekseg(k, b), { sz: 'kek', ig: 'right' }); }
    for (const m of p.naplo) g.pont(cfg.x(m), cfg.y(m), 'voros', 5, { a: .8 });
  };
  const uj = () => { p.naplo.length = 0; if (cfg.kerdes) { q('.valasz').innerHTML = ''; q('.tipp').value = ''; } api.ujra(); rajzol(); };
  const felvesz = () => { const m = cfg.rogzit(p, api.most()); if (m) { p.naplo.push(m); rajzol(); api.ujra(); } };
  if (cfg.gombnev !== null) api.gomb(cfg.gombnev || 'Mérés rögzítése', felvesz).className = 'fo';
  api.gomb('Utolsó mérés törlése', () => { p.naplo.pop(); rajzol(); api.ujra(); });
  egy.onchange = rajzol;
  if (cfg.kerdes) q('.ell').onclick = () => {
    const k = cfg.kerdes, v = parseFloat(q('.tipp').value.replace(',', '.').replace('−', '-')), j = k.igazi(p), e = Math.abs(v / j - 1);
    q('.valasz').innerHTML = Number.isNaN(v) ? '<p>Írj be egy számot.</p>' : e < (k.tures || .05) ? `<p><b>Jó mérés!</b> A valódi érték ${sz(j, k.tiz ?? 2)} ${k.egys}, az eltérésed ${sz(e * 100, 1)}%.</p>` : `<p>A valódi értéknél ${v > j ? 'nagyobb' : 'kisebb'}, az eltérés ${sz(Math.min(e, 9.99) * 100, 0)}%. ${k.segit}</p>`;
  };
  new ResizeObserver(rajzol).observe(q('canvas')); new MutationObserver(rajzol).observe(document.documentElement, { attributeFilter: ['data-theme'] }); document.fonts?.ready.then(rajzol);
  return { uj, felvesz, rajzol };
}
/** Rövidítések a szövegekhez. */
const i_ = s => `<i>${s}</i>`, v_ = s => `<i class="v">${s}</i>`, f_ = s => `<i class="f">${s}</i>`;
