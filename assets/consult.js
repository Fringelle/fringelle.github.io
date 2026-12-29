(() => {
  const { $, $$, store, esc, stars, starPick, hairDrawing, blankHead, liftDrawing, sheet, toast, looks } = Fringelle, live = window.FringelleLive, practice = Fringelle.practice;
  const VIEWS = [['front', 'Front', 'Face the camera, hair down'], ['left', 'Left side', 'Ear level with the lens'], ['right', 'Right side', 'Same distance as the left'], ['back', 'Back', 'Include the full length'], ['top', 'Top', 'Tilt the head forward']];
  const HAIR = { straight: 'straight', wavy: 'wavy', curly: 'curly', coily: 'coily' };
  const AIM = { easy: 'easier mornings', volume: 'more volume', bulk: 'less bulk', length: 'keeping the length' };
  const state = { step: 0, sample: false, photos: {}, upkeep: 3, daily: 3, rating: {}, shown: {}, pick: null, notes: [], care: [], growth: 1.25, only: 'all', no: [], floor: '', change: '', idea: '', tick: null };
  $('#idea').insertAdjacentHTML('beforeend', STYLES.map(s => `<option value="${s.id}">${s.name}</option>`).join(''));
  const net = () => state.growth - .25; /* cm gained a month: growth, less 0.5 trimmed every 8 weeks */

  function go(n) {
    state.step = n;
    $$('[data-step]').forEach(s => { s.hidden = +s.dataset.step !== n; });
    $$('.steps button').forEach((b, i) => { i === n ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); b.disabled = i > n && !(i <= state.max); });
    state.max = Math.max(state.max || 0, n);
    if (n === 2) results(); if (n === 3) plan();
    scrollTo({ top: 0 }); const h = $(`[data-step="${n}"] h1`); h.tabIndex = -1; h.focus({ preventScroll: true }); h.style.outline = 'none';
  }
  $$('.steps button').forEach((b, i) => { b.onclick = () => go(i); });

  /* 1. photos */
  const shots = $('#shots');
  shots.innerHTML = VIEWS.map(([k, t, tip]) => `<div class="shot"><button class="frame" data-k="${k}" aria-label="Add ${t.toLowerCase()} photo">${blankHead(k)}</button><b>${t}</b><small data-note="${k}">${tip}</small></div>`).join('');
  const file = $('#file'), cam = $('#cam'), video = $('video', cam); let current, stream;
  shots.onclick = e => { const f = e.target.closest('.frame'); if (!f) return; current = f.dataset.k; openCam(); };
  async function openCam() {
    if (!navigator.mediaDevices?.getUserMedia) return file.click();
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 } } });
      video.srcObject = stream; tip(); cam.showModal();
    } catch { file.click(); }
  }
  /* front, one side and the back follow each other without closing the camera */
  const tip = (say = '') => { $('#camtip').textContent = say + VIEWS.find(v => v[0] === current).slice(1).join('. ') + '. Fit the head inside the oval.'; };
  const missing = () => !state.photos.front ? 'front' : !state.photos.left && !state.photos.right ? 'left' : !state.photos.back ? 'back' : null;
  const stop = () => { stream?.getTracks().forEach(t => t.stop()); stream = null; };
  cam.onclose = stop;
  $('#snap').onclick = () => {
    if (!video.videoWidth) return;
    const [say, kind] = take(video, video.videoWidth, video.videoHeight), next = missing();
    if (kind === 'warn') return tip(say + ' ');
    if (!next) { cam.close(); return $('#consent').checked || $('#consent').focus(); }
    const was = VIEWS.find(v => v[0] === current)[1]; current = next; tip(`${was} done. Next: `);
  };
  $('#upload').onclick = () => { cam.close(); file.click(); };
  $('#camclose').onclick = () => cam.close();
  file.onchange = () => {
    const f = file.files[0]; file.value = ''; if (!f) return;
    const im = new Image(), url = URL.createObjectURL(f);
    im.onload = () => { take(im, im.naturalWidth, im.naturalHeight); URL.revokeObjectURL(url); };
    im.onerror = () => { URL.revokeObjectURL(url); note(current, 'This file could not be opened as a photo. Try a JPG or PNG.', 'warn'); };
    im.src = url;
  };
  const note = (k, t, c) => { const n = $(`[data-note="${k}"]`); n.textContent = t; n.className = c; };
  function take(src, w, h) {
    const c = document.createElement('canvas'), s = Math.min(1, 900 / Math.max(w, h));
    c.width = w * s; c.height = h * s; c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
    if (state.sample) clearPhotos();
    setPhoto(current, c.toDataURL('image/jpeg', .85)); const q = quality(c); note(current, ...q); return q;
  }
  /* light and sharpness check, done on the device */
  function quality(c) {
    const t = document.createElement('canvas'); t.width = 160; t.height = Math.round(160 * c.height / c.width);
    const x = t.getContext('2d'); x.drawImage(c, 0, 0, t.width, t.height);
    const d = x.getImageData(0, 0, t.width, t.height).data, g = [];
    for (let i = 0; i < d.length; i += 4) g.push(.3 * d[i] + .59 * d[i + 1] + .11 * d[i + 2]);
    const mean = g.reduce((a, b) => a + b, 0) / g.length; let e = 0, n = 0;
    for (let y = 1; y < t.height - 1; y++) for (let i = 1; i < 159; i++) { const p = y * 160 + i; e += (4 * g[p] - g[p - 1] - g[p + 1] - g[p - 160] - g[p + 160]) ** 2; n++; }
    if (mean < 55) return ['Too dark. Face a window and retake.', 'warn'];
    if (mean > 225) return ['Too bright. Move out of direct light and retake.', 'warn'];
    if (e / n < 25) return ['Looks blurred. Hold still and retake.', 'warn'];
    return ['Light and focus are good', 'ok'];
  }
  function setPhoto(k, src) { if (state.old) { clearPhotos(); state.old = false; } state.photos[k] = src; state.saved = null; state.looks = []; const f = $(`[data-k="${k}"]`); f.innerHTML = `<img alt="${k} photo" src="${src}">`; f.classList.add('full'); $('#photoerr').hidden = true; }
  function clearPhotos() { state.photos = {}; state.sample = false; VIEWS.forEach(([k, , tip]) => { const f = $(`[data-k="${k}"]`); f.innerHTML = blankHead(k); f.classList.remove('full'); note(k, tip, ''); }); }
  $('#sample').onclick = () => {
    clearPhotos(); state.sample = true;
    [['front', 'front'], ['left', 'side'], ['back', 'back']].forEach(([k, v]) => { setPhoto(k, `assets/img/today-${v}.webp`); note(k, 'Sample client', 'ok'); });
    const set = (n, v) => { $(`[name=${n}][value=${v}]`).checked = true; };
    set('len', 'long'); set('hair', 'wavy'); set('dens', 'thick'); set('aim', 'volume');
    $('#consent').checked = true; go(practice ? 0 : 1);
  };
  $('#toHair').onclick = () => {
    const m = !state.photos.front || !(state.photos.left || state.photos.right) || !state.photos.back ? 'Add at least the front, one side and the back.' : !$('#consent').checked ? 'Confirm age and consent to continue.' : '';
    $('#photoerr').textContent = m; $('#photoerr').hidden = !m; if (!m) go(1);
  };

  /* 2. hair */
  starPick($('#upkeep'), 'upkeep', state.upkeep, v => { state.upkeep = v; });
  starPick($('#daily'), 'daily', state.daily, v => { state.daily = v; });
  $('#hairform').onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target), miss = ['len', 'hair', 'dens'].some(k => !f.get(k));
    const who = live && !(f.get('client') || '').trim(); $('#hairerr').textContent = miss ? 'Choose the length, hair type and density.' : "Enter the client's name or initials."; $('#hairerr').hidden = !miss && !who; if (miss || who) return;
    state.len = LENGTHS.find(l => l.id === f.get('len')); state.hair = f.get('hair'); state.dens = f.get('dens'); state.aims = f.getAll('aim'); state.notes = f.getAll('note'); state.care = f.getAll('care'); state.growth = +f.get('growth') || 1.25; state.no = f.getAll('no'); state.floor = f.get('floor') || ''; state.change = f.get('change') || ''; state.idea = f.get('idea') || ''; state.tick = null;
    /* the same visit keeps its pictures when only the answers change */
    if (state.old && !state.recent) { state.saved = null; state.looks = []; state.chosen = null; } else state.stale = true; state.name = (f.get('client') || '').trim();
    go(2);
  };

  /* 3. matching */
  const FIT = {
    swirl: { good: ['bluntbob', 'lob', 'ucut'], bad: ['pixie', 'crop', 'bob'], yes: 'Weight helps a crown swirl lie flat', no: 'A crown swirl may stick up when this short' },
    thinning: { good: ['buzz', 'crop', 'bluntbob', 'pixie'], bad: ['shag', 'layers', 'step', 'swept'], yes: 'Keeps thinning hair looking fuller', no: 'Long layers can show thin areas' },
    receding: { good: ['buzz', 'crop'], bad: ['fade', 'swept', 'sidepart'], yes: 'Works with a receding hairline', no: 'Shows the hairline at the front' }
  };
  const CARE = {
    bleach: ['Bleached hair', 'Stretch a few strands first. Avoid a razor and slide cutting on weak ends.'],
    colour: ['Coloured hair', 'New layers can expose uneven colour. Show the client where before cutting.'],
    keratin: ['Keratin treatment', 'Roots may be curlier than the ends. Check both textures before setting the length.'],
    straightened: ['Permanent straightening', 'New growth will not match the straight lengths. Agree how the line between them will look.']
  };
  /* free questions: each one removes cuts before any picture is made */
  const FLOOR = { cropped: 0, short: 12, jaw: 23, collarbone: 33, long: 44 };
  const OUT = {
    clip: s => ['crop', 'fade', 'buzz', 'midfade'].includes(s.id), layers: s => ['layers', 'shag', 'step', 'longcurls', 'swept'].includes(s.id),
    fringe: s => ['layers', 'shag', 'crop'].includes(s.id), notie: s => s.cm < 33, grow: s => months(s) > 0
  };
  const allowed = s => s.id === state.idea || (s.hair.includes(state.hair) && s.cm >= (FLOOR[state.floor] || 0) && !state.no.some(k => OUT[k](s)));
  const GROUP = { cropped: s => s.length === 'cropped', mid: s => s.cm > 9 && s.cm < 30, long: s => s.cm >= 30 };
  $('#lens').onclick = e => { const b = e.target.closest('button'); if (!b) return; state.only = b.dataset.l; $$('#lens button').forEach(x => x.setAttribute('aria-pressed', x === b)); results(); };
  const months = s => Math.max(0, Math.ceil((s.cm - state.len.cm) / net()));
  function score(s) {
    const why = [], no = []; let p = 0;
    if (s.hair.includes(state.hair)) { p += 40; why.push(`Suits ${HAIR[state.hair]} hair`); } else no.push(`Not planned for ${HAIR[state.hair]} hair`);
    if (s.density.includes(state.dens)) p += 15; else no.push(`Harder with ${state.dens} density`);
    const m = months(s); if (!m) { p += 20; why.push('Enough length to cut today'); } else { p += Math.max(0, 14 - m); why.push(`About ${m} months to grow`); }
    if (s.upkeep <= state.upkeep) p += 12; else { p -= 10 * (s.upkeep - state.upkeep); no.push('More salon visits than you asked for'); }
    if (s.daily <= state.daily) p += 12; else { p -= 8 * (s.daily - state.daily); no.push('More daily styling than you asked for'); }
    const a = state.aims.filter(x => s.aims.includes(x)); p += a.length * 14; if (a.length) why.push('Good for ' + a.map(x => AIM[x]).join(' and '));
    const gap = Math.abs(s.cm - state.len.cm), size = gap <= 8 ? 'small' : gap <= 25 ? 'clear' : 'big';
    if (state.change) p += state.change === size ? 14 : -8;
    if (s.id === state.idea) { p += 500; why.unshift('The cut they have in mind'); }
    state.notes.forEach(n => { const f = FIT[n]; if (f.good.includes(s.id)) { p += 12; why.push(f.yes); } if (f.bad.includes(s.id)) { p -= 15; no.push(f.no); } });
    return { s, p, why, no };
  }
  const rates = s => `<dl class="rates"><div><dt>Salon upkeep</dt><dd>${stars(s.upkeep)}</dd></div><div><dt>Daily styling</dt><dd>${stars(s.daily)}</dd></div></dl>`;
  const picture = s => s.photo ? `<img src="assets/img/${s.photo}-front.webp" alt="${s.name} on the sample client">` : hairDrawing(s);
  function results() {
    const list = STYLES.filter(GROUP[state.only] || (() => true)).map(score).filter(r => allowed(r.s)).sort((a, b) => b.p - a.p);
    $('#count').textContent = `${list.length} of ${STYLES.length} cuts fit these answers, best match first. ${practice ? 'Practice uses no looks.' : live ? live.me.looks.left + ' looks left.' : looks.left() + ' looks left this month in the sample account.'}`;
    if (!list.length) { $('#results').innerHTML = '<p>No cut fits all of these answers. Choose another length here, or go back to Hair and rule out less.</p>'; if (live) live.tray(null, state); return; }
    if (live && !state.tick) state.tick = STYLES.map(score).filter(r => allowed(r.s)).sort((a, b) => b.p - a.p).slice(0, 4).map(r => r.s.id);
    $('#results').innerHTML = list.map(({ s, why, no }) => `<article class="look"><button class="pic" data-open="${s.id}" aria-label="Open the plan for ${s.name}">${live?.front(s, state) || picture(s)}</button>${live ? `<label class="chip tickbox"><input type="checkbox" data-tick="${s.id}" ${state.tick.includes(s.id) ? 'checked' : ''}>Compare on the client</label>` : ''}<h3>${s.name}</h3><ul>${why.map(w => `<li>${w}</li>`).join('')}${no.map(w => `<li class="no">${w}</li>`).join('')}</ul>${rates(s)}<button class="btn line" data-open="${s.id}">Open the plan</button></article>`).join('');
    if (live) live.tray(results, state);
  }
  $('#results').onclick = e => { const b = e.target.closest('[data-open]'); if (b) { state.pick = b.dataset.open; go(3); } };

  /* 4. plan */
  function route(s) {
    const cur = state.len.cm, out = [{ when: 'Today', id: null, t: state.len.label, p: 'Current length' }], m = months(s);
    const fits = x => x.id !== s.id && x.hair.includes(state.hair);
    if (m) {
      const mid = STYLES.filter(x => fits(x) && x.cm >= cur - 2 && x.cm < s.cm - 3).sort((a, b) => a.cm - b.cm);
      const pick = mid.length > 2 ? [mid[0], mid[Math.floor(mid.length / 2)]] : mid;
      pick.forEach(x => { const w = months(x); out.push({ when: w ? `Month ${w}` : 'First visit', id: x, t: x.name, p: `Wear this while it grows. Tidy every ${x.trim} weeks.` }); });
      out.push({ when: `Month ${m}`, id: s, goal: 1, t: s.name, p: `The goal. Then trim every ${s.trim} weeks.` });
    } else {
      const mid = STYLES.filter(x => fits(x) && x.cm > s.cm + 4 && x.cm < cur - 4).sort((a, b) => !!b.photo - !!a.photo || b.cm - a.cm)[0];
      if (mid) out.push({ when: 'First visit', id: mid, t: mid.name, p: 'A halfway cut for a client who is unsure. Skip it if they are ready.' });
      out.push({ when: mid ? 'Second visit' : 'First visit', id: s, goal: 1, t: s.name, p: mid ? 'About 6 weeks later, or today if they prefer.' : 'Can be cut today.' });
      out.push({ when: `Every ${s.trim} weeks`, id: s, t: 'Maintenance cut', p: s.upkeep >= 4 ? 'Loses its shape quickly. Book the next visit before they leave.' : 'Holds its shape well as it grows.' });
    }
    return out;
  }
  function plan() {
    const demoSay = practice ? 'Practice' : 'The demo', none = !practice && looks.left() < 1, s = STYLES.find(x => x.id === state.pick), box = $('#plan'), shown = state.shown[s.id], who = state.name ? ` for ${esc(state.name)}` : '';
    const pic = r => r.id ? (r.id.photo ? `<img src="assets/img/${r.id.photo}-front.webp" alt="${r.t} on the sample client">` : hairDrawing(r.id)) : state.photos.front ? `<img src="${state.photos.front}" alt="Client today">` : blankHead('front');
    const m = months(s);
    box.innerHTML = `<div class="planhead"><div><h1>${s.name}${who}</h1><p class="soft" style="margin:0">${s.line} ${m ? `Reached in about ${m} months.` : 'Can be cut today.'}</p></div><button class="btn line noprint" id="print">Print the sheet</button></div>
    <div id="preview"></div>
    <section class="block"><h2>${m ? 'The way there' : 'Cuts and upkeep'}</h2><p class="soft">${m ? 'Dates use growth of ${state.growth} cm a month, less half a centimetre trimmed every 8 weeks.' : 'What to book, and when.'}</p><ol class="route">${route(s).map(r => `<li class="${r.goal ? 'goal' : ''}"><span class="when">${r.when}</span><div class="pic">${pic(r)}</div><h3>${r.t}</h3><p>${r.p}</p></li>`).join('')}</ol></section>
    <section class="block two"><div class="washbox"><h2 style="font-size:30px">${s.wash[0]}</h2><p>${s.wash[1]}</p></div><dl class="rates"><div><dt>Salon upkeep</dt><dd>${stars(s.upkeep)}</dd></div><div><dt>Daily styling</dt><dd>${stars(s.daily)}</dd></div><div><dt>Skill needed</dt><dd>${stars(s.skill)}</dd></div><div><dt>Chair time</dt><dd>About ${s.minutes} minutes</dd></div></dl></section>
    ${state.care.length ? `<section class="block"><h2>Before you start</h2><dl class="facts">${state.care.map(k => `<div><dt>${CARE[k][0]}</dt><dd>${CARE[k][1]}</dd></div>`).join('')}</dl></section>` : ''}
    <section class="block"><h2>How to cut it</h2><ol class="cutsheet">${s.steps.map(([t, p, a]) => `<li><div class="dia">${liftDrawing(a, s)}</div><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol></section>
    <section class="block two"><div><h2 style="font-size:30px">Finish</h2><p>${s.finish}</p><p class="soft small">${live?.me.checks[s.id] ? `Cutting notes checked by ${esc(live.me.checks[s.id].who)}.` : 'Draft cutting notes. A qualified stylist needs to check them before use on a client.'}</p></div><div class="noprint"><h2 style="font-size:30px">Client's rating</h2><p style="margin:0">How much do they like this one?</p><fieldset class="starpick" id="rate"><legend class="skip">Rating</legend></fieldset></div></section>
    <section class="block" id="finish" ${live || practice ? '' : 'hidden'}>${practice ? '<div class="washbox noprint"><h2>That is a whole visit</h2><p>With a real client you save the cut here and send them a link to their plan. Nothing from this practice was kept.</p><div class="actions"><a class="btn" href="consultation.html">Start with a real client</a><a class="btn line" href="consultation.html?practice=1">Practise again</a></div></div>' : ''}</section>
    <div class="actions"><button class="btn${live ? ' line' : ''}" id="back">Compare other styles</button><button class="btn line" id="again">New client</button></div>`;
    const pv = $('#preview');
    if (live) { live.preview(pv, s, state, plan); live.finish($('#finish'), s, state); }
    else if (shown) sheet(pv, ['today', s.photo], s.photo);
    else if (s.photo) {
      pv.innerHTML = `<div class="washbox noprint"><h3>See it on ${state.sample ? 'the client' : 'our sample client'}</h3><p>${state.sample ? 'Turn the cut from front to side to back.' : 'The demo cannot draw on your own photos. The live service will.'} ${practice ? 'With a real client you compare up to 4 cuts from the front first, then see every side of the one they choose. Each picture uses 1 look. Practice uses none.' : `The live service shows up to 4 cuts from the front first, then all sides of the one they choose. Seeing every side uses 1 look. ${looks.left()} left.`}</p><div class="actions"><button class="btn" id="show" ${none ? 'disabled' : ''}>Show the haircut</button></div></div>`;
      $('#show').onclick = () => { if (!practice) looks.spend(); state.shown[s.id] = true; toast(practice ? 'With a real client this uses 1 look' : '1 look used'); plan(); };
    } else pv.innerHTML = `<p class="soft noprint">${demoSay} has client pictures for long layers, the collarbone lob and the graduated bob. This style shows its outline.</p>`;
    starPick($('#rate'), 'rate', state.rating[s.id] || 0, async v => { state.rating[s.id] = v; try { if (live) await live.api('consults/' + await live.save(state), { rate: { style: s.id, stars: v } }); toast('Rating saved for this visit'); } catch (e) { toast(e.message); } });
    $('#print').onclick = () => print(); $('#back').onclick = () => go(2); $('#again').onclick = () => { location.href = 'consultation.html'; };
  }
  go(0);
  function fill(a) {
    const f = $('#hairform'), tick = (n, vals) => (vals || []).forEach(x => { const i = $(`[name=${n}][value="${x}"]`, f); if (i) i.checked = true; });
    $$('.chip input', f).forEach(i => { i.checked = false; });
    tick('len', [a.len]); tick('hair', [a.hair]); tick('dens', [a.dens]); tick('aim', a.aims); tick('note', a.notes); tick('care', a.care); tick('growth', [a.growth]); tick('no', a.no); tick('floor', [a.floor]); tick('change', [a.change]); $('#idea').value = a.idea || '';
    $('#more').open = !!(a.no?.length || a.notes?.length || a.floor || a.change);
    state.upkeep = a.upkeep; state.daily = a.daily; starPick($('#upkeep'), 'upkeep', a.upkeep, x => { state.upkeep = x; }); starPick($('#daily'), 'daily', a.daily, x => { state.daily = x; });
  }
  /* a returning client starts from their last answers, with their last comment first */
  function again(l) {
    fill({ ...l.answers, change: '', idea: '' }); if ($('#phone')) { $('#phone').value = l.phone || ''; }
    const cut = STYLES.find(s => s.id === l.style), when = new Date(l.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    $('#hairform').insertAdjacentHTML('beforebegin', `<div class="washbox last" id="last">${l.stars ? `<p><b>Last time they gave ${l.stars} out of 5.</b>${l.words ? ` They said: ${esc(l.words)}` : ''}</p>` : ''}<p>Filled in from ${when}. Check the length and treatments, then change anything that is different.</p>${cut ? `<div class="actions"><button class="btn line" type="button" id="same">Same cut again: ${cut.name}</button></div>` : ''}</div>`);
    if (cut) $('#same').onclick = () => { $('#idea').value = cut.id; $('#hairform').requestSubmit(); };
  }
  Fringelle.again = again;
  /* a past visit opens on its plan */
  live?.ready.then(() => {
    if (live.last) { $('#client').value = live.last.name; again(live.last); }
    const v = live.visit; if (!v) return; const a = v.answers;
    Object.assign(state, { old: true, recent: Date.now() - Date.parse(v.created) < 432e5, visit: v.visit, no: a.no || [], floor: a.floor || '', change: a.change || '', idea: a.idea || '', saved: Promise.resolve(v.id), clientId: v.clientId, name: v.client, phone: v.phone, photos: v.photos, looks: v.looks, rating: v.rating, chosen: v.style, next: v.next, pick: v.style || v.looks.filter(l => l.kind === 'sides').at(-1)?.styles[0] || null, len: LENGTHS.find(l => l.id === a.len), hair: a.hair, dens: a.dens, aims: a.aims, notes: a.notes, care: a.care, growth: a.growth, upkeep: a.upkeep, daily: a.daily });
    fill(a); $('#client').value = v.client; $('#client').readOnly = true; $('#phone').value = v.phone || '';
    Object.entries(v.photos).forEach(([k, u]) => { const b = $(`[data-k="${k}"]`); b.innerHTML = `<img alt="${k} photo" src="${u}">`; b.classList.add('full'); });
    state.max = 3; go(state.pick ? 3 : 2);
  }).catch(() => {});
  if (practice) { $('#sample').click(); $('#consent').nextElementSibling.textContent = 'This is a sample client. With a real one, tick this only after they say they are 18 or over and agree to the photos.'; $('#sample').parentElement.hidden = true; $('#toHair').textContent = 'Continue'; $('#toHair').className = 'btn'; }
  if (!live && new URLSearchParams(location.search).has('sample')) $('#sample').click();
  /* demo of a repeat visit */
  if (!live && new URLSearchParams(location.search).has('again')) { $('#sample').click(); $('#client').value = 'Client 117'; again({ at: '2026-10-28T11:15:00Z', stars: 3, words: 'Nice, but the front was heavy.', style: 'lob', answers: { len: 'long', hair: 'wavy', dens: 'thick', aims: ['bulk'], notes: ['swirl'], care: [], growth: 1.25, upkeep: 3, daily: 2, no: ['clip'], floor: 'jaw' } }); }
})();
