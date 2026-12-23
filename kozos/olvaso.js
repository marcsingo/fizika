/* A jegyzetek olvasóoldala: a jelszóval titkosított PDF lapjait a PDF.js rajzolja ki, széles képernyőn a margójegyzetek
   a szöveg mellett, telefonon a lap alatt állnak. A lapok beosztását (window.HN.jegyzet) a jegyzetek.py számolja. */
const { ut, gyoker, jegyzet: J } = window.HN, KULCS = 'hn-jegyzet-jelszo', lap = document.getElementById('lap');
const el = (nev, attr = {}, ...gy) => { const e = document.createElement(nev); for (const k in attr) k in e && k !== 'style' ? e[k] = attr[k] : e.setAttribute(k, attr[k]); e.append(...gy); return e; };
const tar = { be() { try { return localStorage.getItem(KULCS) } catch { return null } }, ki(s) { try { s === null ? localStorage.removeItem(KULCS) : localStorage.setItem(KULCS, s) } catch { /* tiltott tárhely: minden alkalommal kérjük */ } } };
const PDF_UT = `${gyoker}jegyzet/pdf/${J.az}.pdf`, SZEL = 410, MARGO = 108;     // a szövegtükör és a margó szélessége pontban
let konyvtar;
const pdfjs = () => konyvtar ??= import('./pdfjs/pdf.min.mjs').then(m => { m.GlobalWorkerOptions.workerSrc = new URL('./pdfjs/pdf.worker.min.mjs', import.meta.url).href; return m; });

const urlap = el('form', { className: 'zar' }), mezo = el('input', { type: 'password', id: 'jelszo', autocomplete: 'current-password', required: true }), hiba = el('p', { className: 'hiba', role: 'alert' });
const jegy = el('input', { type: 'checkbox', checked: true }), mehet = el('button', { className: 'fo', type: 'submit' }, 'Megnyitás');
urlap.append(el('label', { htmlFor: 'jelszo' }, 'A jegyzet jelszava'), el('div', {}, mezo, mehet), el('label', { className: 'kap' }, jegy, ' Jegyezze meg ezen az eszközön'), hiba, el('p', { className: 'tip' }, 'A jelszót az órán kapod meg. Egy jelszó nyitja az összes jegyzetet.'));
const hely = el('main', { className: 'b' }, urlap);
lap.replaceChildren(el('header', { className: 'b fej' }, el('div', {}, el('div', { className: 'ut' }, el('a', { href: gyoker }, 'Minden szimuláció'), el('a', { href: `${gyoker}jegyzet/` }, 'Minden jegyzet')), el('h1', {}, J.cim))), hely);

async function nyit(jelszo, mentett) {
  mehet.disabled = true; hiba.textContent = ''; mehet.textContent = 'Megnyitás…';
  try {
    const P = await pdfjs(), d = await P.getDocument({ url: PDF_UT, password: jelszo, isEvalSupported: false }).promise;
    if (!mentett) tar.ki(jegy.checked ? jelszo : null);
    await olvaso(P, d);
  } catch (e) {
    if (e?.name === 'PasswordException') { if (mentett) tar.ki(null); hiba.textContent = mentett ? 'A jelszó megváltozott. Írd be az újat!' : 'Ez a jelszó nem jó. Figyelj a kis- és nagybetűkre!'; }
    else { console.error(e); hiba.textContent = 'A jegyzet most nem töltődik be. Ellenőrizd az internetkapcsolatot, és próbáld újra!'; }
    mehet.disabled = false; mehet.textContent = 'Megnyitás'; mezo.focus();
  }
}
urlap.onsubmit = e => { e.preventDefault(); nyit(mezo.value.trim(), false); };

async function olvaso(P, d) {
  let nagy = 1, s = 1, dbSor = 0;
  const lapok = el('div', { className: 'lapok' }), hol = el('span', { className: 'hol', role: 'status' }), ki = el('button', { title: 'Kicsinyítés', ariaLabel: 'Kicsinyítés' }, '−'), be = el('button', { title: 'Nagyítás', ariaLabel: 'Nagyítás' }, '+');
  const tj = el('nav', { className: 'tj', ariaLabel: 'Tartalom' }), tgomb = el('button', { className: 'tgomb', ariaExpanded: 'false' }, 'Tartalom');
  const sav = el('div', { className: 'osav' }, tgomb, hol, ki, be, el('a', { href: PDF_UT, target: '_blank', rel: 'noopener' }, 'PDF'));
  const zar = el('button', {}, 'Jelszó törlése erről az eszközről'); zar.onclick = () => { tar.ki(null); location.reload(); };
  const L = J.lapok.map((m, i) => { const fo = el('div', { className: 'fo-lap' }), mar = el('div', { className: 'margo' }), e = el('section', { className: 'lapja', ariaLabel: `${i + 1}. lap` }, fo, mar); lapok.append(e); return { m, i, e, fo, mar, sor: 0 }; });
  const cimke = i => i >= J.elso ? `${i - J.elso + 1}. oldal` : i ? 'Tartalomjegyzék' : 'Címlap';
  const keret = el('div', { className: 'olvaso' }, tj, el('div', { className: 'gorgo' }, lapok));
  hely.replaceChildren(sav, keret, el('p', { className: 'olv-lab' }, zar)); document.body.classList.add('olvas');

  // Méretezés: minden lap ugyanazzal a léptékkel; a kilógó táblázatos lapok csak annyival kisebbek, hogy elférjenek.
  const keskeny = () => lapok.parentElement.clientWidth < 640;
  function meretez() {
    const W = lapok.parentElement.clientWidth, k = keskeny(); lapok.classList.toggle('keskeny', k);
    s = (k ? W / SZEL : Math.min((W - 16) / (SZEL + MARGO), 1.75)) * nagy; dbSor++;
    lapok.style.width = k ? `${SZEL * s}px` : `${(SZEL + MARGO) * s + 16}px`;
    for (const l of L) {
      const [x0, y0, x1, y1] = l.m.t; l.s = s * Math.min(1, (k ? SZEL : SZEL + MARGO) / (x1 - x0));
      l.fo.style.cssText = `width:${(x1 - x0) * l.s}px;height:${(y1 - y0) * l.s}px`;
      const lent = l.m.m.length ? Math.max(...l.m.m.map(m => m[1])) : 0; l.y0 = Math.min(y0, ...l.m.m.map(m => m[0]));
      l.e.style.minHeight = k ? '' : `${(Math.max(y1, lent) - l.y0) * l.s}px`; l.fo.style.marginTop = k ? '' : `${(y0 - l.y0) * l.s}px`;
      l.mar.replaceChildren(...l.m.m.map(m => { const c = el('div', { className: 'jegyz' }); c.style.cssText = `width:${(l.m.x[1] - l.m.x[0]) * l.s}px;height:${(m[1] - m[0]) * l.s}px` + (k ? '' : `;top:${(m[0] - l.y0) * l.s}px`); return c; }));
      l.fo.replaceChildren(); l.kesz = 0;
    }
  }
  async function rajzol(l) {
    if (l.kesz === dbSor || l.fut === dbSor) return; const sor = l.fut = dbSor;
    try {
      const o = await d.getPage(l.i + 1), alap = o.getViewport({ scale: 1 }), dpr = Math.min(devicePixelRatio || 1, 3), q = Math.min(l.s * dpr, Math.sqrt(16e6 / alap.width / alap.height));
      const v = o.getViewport({ scale: q }), c = el('canvas', { width: Math.ceil(v.width), height: Math.ceil(v.height) });
      await o.render({ canvas: c, canvasContext: c.getContext('2d'), viewport: v }).promise;
      const hivatkozasok = (await o.getAnnotations()).filter(a => a.subtype === 'Link' && a.url);
      if (sor !== dbSor || !l.kell) return;
      const resz = (hova, [x0, y0, x1, y1]) => {
        const r = el('canvas', { width: Math.round((x1 - x0) * q), height: Math.round((y1 - y0) * q) }), g = r.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, r.width, r.height); g.drawImage(c, -x0 * q, -y0 * q); hova.replaceChildren(r);
        for (const a of hivatkozasok) {
          const [ax, ay, bx, by] = a.rect, b0 = alap.height - by, b1 = alap.height - ay; if ((ax + bx) / 2 < x0 || (ax + bx) / 2 > x1 || (b0 + b1) / 2 < y0 || (b0 + b1) / 2 > y1) continue;
          const m = a.url.match(/\/fizika\/([12]\/.+)$/), h = el('a', { href: m ? gyoker + m[1] : a.url, target: '_blank', rel: 'noopener', ariaLabel: m ? 'Szimuláció megnyitása' : a.url });
          h.style.cssText = `left:${(ax - x0) * l.s}px;top:${(b0 - y0) * l.s}px;width:${(bx - ax) * l.s}px;height:${(b1 - b0) * l.s}px`; hova.append(h);
        }
      };
      resz(l.fo, l.m.t); [...l.mar.children].forEach((e, i) => resz(e, [l.m.x[0], l.m.m[i][0], l.m.x[1], l.m.m[i][1]]));
      l.kesz = sor; c.width = 0;
      const t = el('div', { className: 'textLayer' }); t.style.cssText = `left:${-l.m.t[0] * l.s}px;top:${-l.m.t[1] * l.s}px;--total-scale-factor:${l.s};--scale-round-x:1px;--scale-round-y:1px`;
      await new P.TextLayer({ textContentSource: o.streamTextContent(), container: t, viewport: o.getViewport({ scale: l.s }) }).render();
      if (l.kesz === dbSor) l.fo.firstChild.after(t);        // kijelölhető szöveg a kép és a hivatkozások között
    } catch (e) { console.error(e); } finally { if (l.fut === sor) l.fut = 0; if (l.kell && l.kesz !== dbSor && sor !== dbSor) rajzol(l); }
  }
  const figy = new IntersectionObserver(B => { for (const b of B) { const l = L[b.target.dataset.i]; l.kell = b.isIntersecting; if (l.kell) rajzol(l); else if (l.kesz) { l.fo.replaceChildren(); [...l.mar.children].forEach(e => e.replaceChildren()); l.kesz = 0; } } }, { rootMargin: '150% 0px' });
  const most = () => { const y = sav.offsetHeight + 40; let r = L[0]; for (const l of L) if (l.e.getBoundingClientRect().top <= y) r = l; else break; return r; };
  const jelol = () => { const i = most().i; hol.textContent = cimke(i); const y = sav.offsetHeight + 40; let a = null; for (const t of pontok) if (L[t.i].e.getBoundingClientRect().top + (t.y - L[t.i].y0) * L[t.i].s <= y) a = t; for (const t of pontok) t.a.toggleAttribute('aria-current', t === a); };
  const ugor = (i, y) => { const l = L[Math.max(0, Math.min(L.length - 1, i))]; scrollTo(0, scrollY + l.e.getBoundingClientRect().top + Math.max(0, y - l.y0) * l.s - sav.offsetHeight - 10); };
  const pontok = [];
  function ujra(f) { const l = most(), r = (sav.offsetHeight - l.e.getBoundingClientRect().top) / l.e.offsetHeight; f?.(); meretez(); for (const x of L) if (x.kell) rajzol(x); scrollTo(0, scrollY + l.e.getBoundingClientRect().top + r * l.e.offsetHeight - sav.offsetHeight); ki.disabled = nagy <= .6; be.disabled = nagy >= 3; }
  meretez(); L.forEach(l => { l.e.dataset.i = l.i; figy.observe(l.e); });
  ki.onclick = () => ujra(() => nagy = Math.max(.6, nagy / 1.25)); be.onclick = () => ujra(() => nagy = Math.min(3, nagy * 1.25));
  let W0 = lapok.parentElement.clientWidth, ido; new ResizeObserver(() => { const w = lapok.parentElement.clientWidth; if (w === W0) return; W0 = w; clearTimeout(ido); ido = setTimeout(() => ujra(), 120); }).observe(lapok.parentElement);

  const sorok = async (lista, sz) => { for (const t of lista || []) { const c = typeof t.dest === 'string' ? await d.getDestination(t.dest) : t.dest; if (!c) continue; const i = typeof c[0] === 'number' ? c[0] : await d.getPageIndex(c[0]), y = c[3] ? 842 - c[3] : 0, a = el('a', { href: `#lap=${i + 1},${Math.round(y)}`, className: 'sz' + sz }, t.title); tj.append(a); pontok.push({ i, y, a }); await sorok(t.items, sz + 1); } };
  await sorok(await d.getOutline(), 1);
  const csuk = n => { keret.classList.toggle('nyitva', n); tgomb.setAttribute('aria-expanded', n); };
  tgomb.onclick = () => csuk(!keret.classList.contains('nyitva'));
  const horg = () => { const m = location.hash.match(/lap=(\d+)(?:,(\d+))?/); if (m) ugor(m[1] - 1, +(m[2] || 0)); };
  tj.onclick = e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); csuk(false); history.pushState(null, '', a.hash); horg(); };
  addEventListener('hashchange', horg); addEventListener('popstate', horg);
  let varo = 0; addEventListener('scroll', () => { if (!varo) varo = requestAnimationFrame(() => { varo = 0; jelol(); }); }, { passive: true });
  horg(); jelol();
}
const regi = tar.be(); if (regi) nyit(regi, true);
