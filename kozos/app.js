/* Útvonalválasztó és oldalak. Az adatok az adat.js-ből (katalogus.txt) jönnek. */
{
  const TEMA = { mechanika: 'Mechanika', hotan: 'Hőtan', elektromossagtan: 'Elektromosságtan', optika: 'Optika', 'modern-fizika': 'Modern fizika' };
  const TIP = { peldafeladat: 'Példafeladat', elmelet: 'Elmélet', kiserlet: 'Kísérlet' };
  const H = window.HN || {}, gyoker = H.gyoker ?? './', ELO = !!H.elonezet, lap = document.getElementById('lap');
  // Rendes oldalon valódi mappák, az egyfájlos előnézetben #horgony.
  const cim = ut => ELO ? '#' + (ut ? 'f' + ut.replaceAll('/', '-') : 'lista') : gyoker + (ut ? ut + '/' : '');
  const most = () => ELO ? (KATALOGUS.map(k => k.ut).find(u => cim(u) === location.hash) || (location.hash.match(/^#f(\d)-(.+)-(\d+)$/) || []).slice(1).join('/')) : (H.ut || '');
  const kesz = KATALOGUS.filter(k => k.kesz);
  const AJANLOTT = ['1/mechanika/3/kiserlet/1', '1/mechanika/6/peldafeladat/8', '1/mechanika/15/elmelet/2', '2/elektromossagtan/24/elmelet/1', '2/optika/37/elmelet/1', '2/modern-fizika/41/elmelet/1'];
  const jcim = az => `${gyoker}jegyzet/${az}`, jlink = f => ELO ? '' : JEGYZETEK.filter(j => j.fej.includes(f)).map((j, i, t) => `<br><a class="jegy" href="${jcim(j.az)}/">Jegyzet${t.length > 1 ? ': ' + j.cim : ''}</a>`).join('');   // az egyfájlos előnézetben nincsenek jegyzetek
  let leall = null;

  function cimlap() {                          // 15–75°-os pályák 20 m/s-mal, a címlap képe
    const ut = a => { const d = lo(20, a), n = 40; return Array.from({ length: n + 1 }, (_, i) => { const t = d.T * i / n; return (i ? 'L' : 'M') + (20 + d.x(t) * 12).toFixed(1) + ' ' + (232 - d.y(t) * 12).toFixed(1); }).join(''); };
    const d = lo(20, 60), pt = Array.from({ length: 14 }, (_, i) => i * .25).map(t => `<circle cx="${20 + d.x(t) * 12}" cy="${232 - d.y(t) * 12}" r="5.5" fill="#fff"/>`).join('');
    return `<svg viewBox="0 0 520 233" aria-hidden="true">${[15, 30, 45, 75].map(a => `<path d="${ut(a)}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.6"/>`).join('')}<path d="${ut(60)}" fill="none" stroke="#fff" stroke-width="2"/>${pt}${[15, 30, 45, 60, 75].map(a => { const e = lo(20, a); return `<text x="${20 + e.R * 6}" y="${232 - e.m * 12 - 9}" fill="#fff" font-size="14" text-anchor="middle">${a}°</text>`; }).join('')}</svg>`;
  }
  const horgony = k => `<div class="sor"><span class="tip">${TIP[k.tipus]} ${k.szam}</span><div>${k.kesz ? `<a href="${cim(k.ut)}"><b>${k.cim}</b></a>` : `<b>${k.cim}</b>`}<p>${k.leiras}</p></div><span class="tip hol">${k.hol}${k.kesz ? '' : '<br>készül'}</span></div>`;

  function lista(elo) {
    const alap = elo ? KATALOGUS.filter(k => (k.ut + '/').startsWith(elo + '/')) : KATALOGUS;
    const f0 = elo && alap[0];
    document.title = f0 && elo.split('/').length > 2 ? `${f0.fejezet}. ${f0.fcim}` : 'Fizika szimulációk';
    lap.innerHTML = (elo ? `<header class="b fej"><div><div class="ut"><a href="${cim('')}">Minden szimuláció</a></div><h1>${elo.split('/').length > 2 ? `${f0.fejezet}. fejezet: ${f0.fcim}` : elo.split('/').length > 1 ? TEMA[f0.tema] : 'Fizika ' + f0.kot}</h1></div></header>`
      : `<header class="b cimlap"><div><div><h1>Fizika szimulációk</h1><p>Mozgatható ábrák, példafeladatok és kísérletek az emelt szintű jegyzethez. A jegyzetben található QR-kód egyenesen a megfelelő szimulációhoz visz.</p>${ELO || !JEGYZETEK.length ? '' : `<p><a href="${gyoker}jegyzet/">Minden jegyzet fejezetenként</a></p>`}</div>${cimlap()}</div></header>`)
      + `<main class="b lista"><div>${elo ? '' : `<h2>Ezekkel érdemes kezdeni</h2><div class="kesz">${kesz.filter(k => AJANLOTT.includes(k.ut)).map(k => `<a href="${cim(k.ut)}"><span class="tip">${TIP[k.tipus]}, ${k.hol}</span><h3>${k.cim}</h3><p>${k.leiras}</p></a>`).join('')}</div><h2>Minden szimuláció fejezetenként</h2>`}
      <div class="szur"><button data-t="">Mind (${alap.length})</button>${Object.entries(TIP).map(([t, n]) => `<button data-t="${t}">${n} (${alap.filter(k => k.tipus === t).length})</button>`).join('')}<input id="keres" type="search" placeholder="Keresés, például: inga" aria-label="Keresés"></div><div id="ki"></div></div></main>
      <footer class="b lab"><div>A szimulációk g = 10 m/s²-tel számolnak, és ahol más nincs írva, a légellenállást elhanyagolják.</div></footer>`;
    let tip = ''; const gb = [...lap.querySelectorAll('.szur button')], mez = lap.querySelector('#keres');
    const ki = () => {
      const s = mez.value.trim().toLowerCase(); let u = '', fj = '', h = '';
      for (const k of alap) {
        if (tip && k.tipus !== tip || s && !`${k.cim} ${k.leiras} ${k.fcim}`.toLowerCase().includes(s)) continue;
        if (k.tema !== u) { h += (fj && '</div></section>') + `<h2 class="tema">${TEMA[k.tema]}</h2>`; u = k.tema; fj = ''; }
        if (k.fejezet !== fj) { h += (fj && '</div></section>') + `<section class="fejezet"><h3><span>${k.fejezet}. fejezet</span>${k.fcim}${jlink(k.fejezet)}</h3><div>`; fj = k.fejezet; }
        h += horgony(k);
      }
      lap.querySelector('#ki').innerHTML = h ? h + '</div></section>' : '<p style="padding:20px 0">Nincs találat. Próbálj rövidebb szót.</p>';
      gb.forEach(b => b.setAttribute('aria-pressed', b.dataset.t === tip));
    };
    gb.forEach(b => b.onclick = () => { tip = b.dataset.t; ki(); }); mez.oninput = ki; ki();
  }

  function jegyzetlista() {
    document.title = 'Jegyzetek';
    const resz = (cim, f) => `<h2 class="tema">${cim}</h2><div class="kesz">${JEGYZETEK.filter(f).map(j => `<a href="${jcim(j.az)}/"><span class="tip">${j.fej.length ? (j.fej.length > 2 ? j.fej[0] + '–' + j.fej.at(-1) : j.fej.join('. és ')) + '. fejezet' : 'Bevezetés'}</span><h3>${j.cim}</h3></a>`).join('')}</div>`;
    lap.innerHTML = `<header class="b fej"><div><div class="ut"><a href="${cim('')}">Minden szimuláció</a></div><h1>Jegyzetek</h1><p>A megnyitáshoz jelszó kell, ezt az órán kapod meg.</p></div></header><main class="b lista"><div>${resz('Fizika 1', j => !(j.fej[0] >= 24))}${resz('Fizika 2', j => j.fej[0] >= 24)}</div></main>`;
  }

  function oldal(k) {
    const s = SZIM[k.ut]; document.title = k.cim;
    const i = kesz.indexOf(k), sz1 = kesz[i - 1], sz2 = kesz[i + 1];
    lap.innerHTML = `<header class="b fej"><div><div class="ut"><a href="${cim('')}">Minden szimuláció</a><a href="${cim(k.ut.split('/').slice(0, 3).join('/'))}">${k.fejezet}. ${k.fcim}</a>${k.jegyzet && !ELO ? `<a href="${jcim(k.jegyzet)}">A jegyzetben: ${k.hol}</a>` : `<span>A jegyzetben: ${k.hol}</span>`}</div><h1>${k.cim}</h1><p>${k.leiras}</p></div></header>`
      + (s ? `<main><div class="b szin"><div id="hely"></div></div>
        <section class="b tan"><div><div><h2>Próbáld ki</h2><ol>${s.feladatok.map(([q, a]) => `<li>${q}<details><summary>Válasz</summary><p>${a}</p></details></li>`).join('')}</ol></div><div><h2>Összefüggések</h2><div class="kep">${s.keplet}</div>${s.otthon ? `<div style="margin-top:26px">${s.otthon}</div>` : ''}</div></div></section></main>`
        : `<main class="b lista"><div><p><b>Ez a szimuláció még készül.</b> A címe már végleges, ezért a jegyzetben lévő kód később is ide fog vezetni.</p><p><a href="${cim('')}">Vissza a listához</a></p></div></main>`)
      + `<footer class="b lab"><div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap">${s && sz1 ? `<a href="${cim(sz1.ut)}">Előző: ${sz1.cim}</a>` : '<span></span>'}${s && sz2 ? `<a href="${cim(sz2.ut)}">Következő: ${sz2.cim}</a>` : ''}</div></footer>`;
    if (s) leall = futtat(document.getElementById('hely'), s);
  }
  const mutat = () => { leall?.(); leall = null; const u = most(); if (u === 'jegyzet') return jegyzetlista(); const k = KATALOGUS.find(k => k.ut === u); k ? oldal(k) : lista(KATALOGUS.some(k => (k.ut + '/').startsWith(u + '/')) ? u : ''); };
  if (ELO) addEventListener('hashchange', () => { mutat(); scrollTo(0, 0); });
  mutat();
}
