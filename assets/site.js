(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('fringelle.' + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('fringelle.' + k, JSON.stringify(v)); } catch { /* private mode */ } }
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

  /* header */
  const top = $('.top');
  addEventListener('scroll', () => top.classList.toggle('slim', scrollY > 40), { passive: true });
  $('#theme').onclick = () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    store.set('theme', root.dataset.theme);
  };
  const menu = $('#menu'), nav = $('.nav');
  menu.onclick = () => menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
  nav.onclick = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', false); };

  /* stars */
  const STAR = '<path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" stroke-linejoin="round"/>';
  const stars = n => `<span class="stars" role="img" aria-label="${n} out of 5">${[1, 2, 3, 4, 5].map(i => `<svg viewBox="0 0 24 24" class="${i <= n ? 'f' : ''}">${STAR}</svg>`).join('')}</span>`;
  function starPick(el, name, value, onPick) {
    el.innerHTML = [1, 2, 3, 4, 5].map(i => `<label><input type="radio" name="${name}" value="${i}" aria-label="${i} out of 5" ${i === value ? 'checked' : ''}><svg viewBox="0 0 24 24">${STAR}</svg></label>`).join('');
    const paint = v => $$('label', el).forEach((l, i) => l.classList.toggle('f', i < v));
    paint(value);
    el.onchange = e => { paint(+e.target.value); onPick(+e.target.value); };
  }

  /* drawings: a head in profile, facing left */
  const FACE = 'M70 66C60 74 56 88 56 99L45 120C44 125 49 127 53 127L52 134L55 138L52 144C51 153 57 160 68 160L88 158C92 170 92 184 84 196C70 202 54 206 44 216M140 146C136 164 138 184 150 196C164 202 178 206 188 216M70 66C88 40 126 36 146 58C166 82 160 122 140 146M57 99C60 96 65 96 68 98';
  const EAR = 'M106 100C114 94 122 102 118 112C116 120 110 126 106 122';
  let uid = 0;
  /* strands fan out from the crown and are clipped to the shape of the cut */
  const FLOW = [...Array(15)].map((_, i) => { const x = 52 + i * 10; return `M112 24C${112 + (x - 112) * .9} 30 ${x + (x - 112) * .32} 84 ${x + (x > 112 ? 6 : -4)} 226`; }).join('');
  const hairDrawing = s => {
    const id = 'h' + (++uid), curl = s.curl;
    const inner = curl ? [...Array(110)].map((_, i) => `<circle cx="${46 + (i % 10) * 15 + (i / 10 & 1) * 7}" cy="${24 + (i / 10 | 0) * 19}" r="6.5"/>`).join('') : `<path d="${FLOW}"/>`;
    const ear = `<path class="face" d="${EAR}"/>`, over = s.length === 'cropped' || s.id === 'swept';
    return `<svg class="diagram" viewBox="20 8 180 218" role="img" aria-label="Outline of ${esc(s.name)} from the side"><clipPath id="${id}"><path d="${s.path}"/></clipPath><path class="face" d="${FACE}"/><path class="hair" d="${s.path}"/><g class="flow" clip-path="url(#${id})">${inner}</g>${over ? ear.replace('face', 'ear') : ''}</svg>`;
  };
  const blankHead = view => {
    const head = {
      front: '<path class="face" d="M66 92C64 40 146 40 144 92C144 130 128 158 105 160C82 158 66 130 66 92M92 158L90 184C70 194 48 196 40 216M118 158L120 184C140 194 162 196 170 216M84 98h10M116 98h10M105 104v16M96 134c6 4 12 4 18 0"/>',
      left: `<path class="face" d="${FACE}"/><path class="face" d="${EAR}"/>`,
      right: `<g transform="matrix(-1 0 0 1 220 0)"><path class="face" d="${FACE}"/><path class="face" d="${EAR}"/></g>`,
      back: '<path class="face" d="M66 92C64 40 146 40 144 92C144 126 132 146 120 156L122 184C142 194 162 196 170 216M90 156L88 184C68 194 48 196 40 216M90 156C78 146 66 126 66 92M105 54v96"/>',
      top: '<path class="face" d="M105 46C140 46 156 82 154 118C152 158 134 180 105 180C76 180 58 158 56 118C54 82 70 46 105 46M98 47L105 34L112 47M56 104c-10-2-12 22-2 24M154 104c10-2 12 22 2 24M105 60v104"/>'
    }[view];
    return `<svg class="diagram" viewBox="20 8 180 218" aria-hidden="true">${head}</svg>`;
  };
  /* lift: angle between the held section and its natural fall, at the back of the head */
  function liftDrawing(deg, style) {
    if (deg === null) return hairDrawing(style);
    const a = (90 - deg) * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), ox = 154, oy = 88, len = 54;
    const at = (d, o) => `${(ox + ux * d - uy * o).toFixed(1)} ${(oy + uy * d + ux * o).toFixed(1)}`;
    const strands = [-6, -3, 0, 3, 6].map(o => `M${at(0, o)}L${at(len, o)}`).join('');
    return `<svg class="diagram" viewBox="20 8 210 218" role="img" aria-label="${deg ? 'Section lifted ' + deg + ' degrees' : 'Section held in its natural fall'}"><path class="face" d="${FACE}"/><path class="face" d="${EAR}"/><path class="hair ghost" d="${style.path}"/><path class="strand" d="${strands}"/><path class="cut" d="M${at(len, -15)}L${at(len, 15)}"/><text x="${deg === 90 ? 176 : deg ? 184 : 174}" y="${deg === 90 ? 68 : deg ? 154 : 150}">${deg ? deg + '°' : 'No lift'}</text></svg>`;
  }

  /* three-view picture sheet */
  const CUT = { today: null, layers: null, lob: [63, 63, 68], bob: [50, 51, 53] };
  function sheet(el, ids, first, list) {
    const names = { today: 'Today', layers: 'Long layers', lob: 'Collarbone lob', bob: 'Graduated bob' };
    const views = ['front', 'side', 'back'], label = ['Front', 'Side', 'Back'];
    const pickers = ids.map(id => `<button class="chip" data-id="${id}">${names[id]}</button>`).join('');
    if (list) list.innerHTML = pickers.replaceAll('class="chip"', 'class="name"');
    el.innerHTML = (list ? '' : `<div class="sheetbar"><div class="pick" role="group" aria-label="Haircut">${pickers}</div>
      <div class="pick viewpick" role="group" aria-label="View">${views.map((v, i) => `<button class="chip" data-v="${v}" aria-pressed="${!i}">${label[i]}</button>`).join('')}</div></div>`) + `
      <div class="sheet" data-view="front">${views.map((v, i) => `<div class="pane">${ids.map(id => `<img src="assets/img/${id}-${v}.webp" alt="${names[id]}, ${v} view" data-id="${id}" width="632" height="1076">`).join('')}<i class="cutline"></i><span class="view">${label[i]}</span></div>`).join('')}</div>`;
    const box = $('.sheet', el);
    const show = id => {
      $$('img', box).forEach(im => { const on = im.dataset.id === id; im.classList.toggle('on', on); im.setAttribute('aria-hidden', !on); });
      $$('button[data-id]', list || el).forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id));
      $$('.cutline', box).forEach((l, i) => {
        l.classList.remove('draw'); l.hidden = !CUT[id];
        if (!CUT[id]) return;
        /* the sheet is cropped by object-fit, so convert from picture height to pane height */
        const own = l.parentElement, pane = own.clientWidth ? own : $$('.pane', box).find(p => p.clientWidth); if (!pane) return;
        const w = 632, h = 1076, ph = w * pane.clientHeight / pane.clientWidth;
        l.style.top = ((CUT[id][i] / 100 * h - (h - ph) * .12) / ph * 100) + '%';
        void l.offsetWidth; l.classList.add('draw');
      });
    };
    el.addEventListener('click', e => {
      const b = e.target.closest('.chip'); if (!b) return;
      if (b.dataset.id) show(b.dataset.id);
      else { box.dataset.view = b.dataset.v; $$('[data-v]', el).forEach(x => x.setAttribute('aria-pressed', x === b)); }
    });
    if (list) list.onclick = e => { const b = e.target.closest('button'); if (b) show(b.dataset.id); };
    show(first);
    if (list) { let was = innerWidth; addEventListener('resize', () => { if (innerWidth !== was) { was = innerWidth; show($('.on', box).dataset.id); } }); }
  }

  function toast(t, ms = 3200) { const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), ms); }

  /* sample salon account: 120 looks a month, 78 already used */
  const looks = { total: 120, used: () => store.get('looksUsed', 78), left() { return this.total - this.used(); }, spend() { store.set('looksUsed', this.used() + 1); } };

  window.Fringelle = { $, $$, store, esc, stars, starPick, hairDrawing, blankHead, liftDrawing, sheet, toast, looks };

  const h = $('[data-sheet]'); if (h) sheet(h, h.dataset.sheet.split(','), h.dataset.first, h.dataset.names && $(h.dataset.names));
  $$('[data-lift]').forEach(d => { d.innerHTML = liftDrawing(d.dataset.lift ? +d.dataset.lift : null, STYLES.find(s => s.id === d.dataset.style)); });
  $$('[data-stars]').forEach(d => { d.innerHTML = stars(+d.dataset.stars); });
})();
