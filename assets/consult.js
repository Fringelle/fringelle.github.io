(() => {
  const { $, $$, store, esc, stars, starPick, hairDrawing, blankHead, liftDrawing, sheet, toast, looks } = Fringelle;
  const VIEWS = [['front', 'Front', 'Face the camera, hair down'], ['left', 'Left side', 'Ear level with the lens'], ['right', 'Right side', 'Same distance as the left'], ['back', 'Back', 'Include the full length'], ['top', 'Top', 'Tilt the head forward']];
  const HAIR = { straight: 'straight', wavy: 'wavy', curly: 'curly', coily: 'coily' };
  const AIM = { easy: 'easier mornings', volume: 'more volume', bulk: 'less bulk', length: 'keeping the length' };
  const state = { step: 0, sample: false, photos: {}, upkeep: 3, daily: 3, rating: {}, shown: {}, pick: null };
  const NET = 1; /* cm gained a month: 1.25 average growth, less 0.5 trimmed every 8 weeks */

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
      video.srcObject = stream; $('#camtip').textContent = VIEWS.find(v => v[0] === current).slice(1).join('. ') + '. Fit the head inside the oval.'; cam.showModal();
    } catch { file.click(); }
  }
  const stop = () => { stream?.getTracks().forEach(t => t.stop()); stream = null; };
  cam.onclose = stop;
  $('#snap').onclick = () => { if (video.videoWidth) { take(video, video.videoWidth, video.videoHeight); cam.close(); } };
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
    setPhoto(current, c.toDataURL('image/jpeg', .85)); const [t, k] = quality(c); note(current, t, k);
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
  function setPhoto(k, src) { state.photos[k] = src; const f = $(`[data-k="${k}"]`); f.innerHTML = `<img alt="${k} photo" src="${src}">`; f.classList.add('full'); $('#photoerr').hidden = true; }
  function clearPhotos() { state.photos = {}; state.sample = false; VIEWS.forEach(([k, , tip]) => { const f = $(`[data-k="${k}"]`); f.innerHTML = blankHead(k); f.classList.remove('full'); note(k, tip, ''); }); }
  $('#sample').onclick = () => {
    clearPhotos(); state.sample = true;
    [['front', 'front'], ['left', 'side'], ['back', 'back']].forEach(([k, v]) => { setPhoto(k, `assets/img/today-${v}.webp`); note(k, 'Sample client', 'ok'); });
    const set = (n, v) => { $(`[name=${n}][value=${v}]`).checked = true; };
    set('len', 'long'); set('hair', 'wavy'); set('dens', 'thick'); set('aim', 'volume');
    $('#consent').checked = true; go(1);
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
    $('#hairerr').hidden = !miss; if (miss) return;
    state.len = LENGTHS.find(l => l.id === f.get('len')); state.hair = f.get('hair'); state.dens = f.get('dens'); state.aims = f.getAll('aim'); state.name = (f.get('client') || '').trim();
    go(2);
  };

  /* 3. matching */
  const months = s => Math.max(0, Math.ceil((s.cm - state.len.cm) / NET));
  function score(s) {
    const why = [], no = []; let p = 0;
    if (s.hair.includes(state.hair)) { p += 40; why.push(`Suits ${HAIR[state.hair]} hair`); } else no.push(`Not planned for ${HAIR[state.hair]} hair`);
    if (s.density.includes(state.dens)) p += 15; else no.push(`Harder with ${state.dens} density`);
    const m = months(s); if (!m) { p += 20; why.push('Enough length to cut today'); } else { p += Math.max(0, 14 - m); why.push(`About ${m} months to grow`); }
    if (s.upkeep <= state.upkeep) p += 12; else { p -= 10 * (s.upkeep - state.upkeep); no.push('More salon visits than you asked for'); }
    if (s.daily <= state.daily) p += 12; else { p -= 8 * (s.daily - state.daily); no.push('More daily styling than you asked for'); }
    const a = state.aims.filter(x => s.aims.includes(x)); p += a.length * 14; if (a.length) why.push('Good for ' + a.map(x => AIM[x]).join(' and '));
    return { s, p, why, no };
  }
  const rates = s => `<dl class="rates"><div><dt>Salon upkeep</dt><dd>${stars(s.upkeep)}</dd></div><div><dt>Daily styling</dt><dd>${stars(s.daily)}</dd></div></dl>`;
  const picture = s => s.photo ? `<img src="assets/img/${s.photo}-front.webp" alt="${s.name} on the sample client">` : hairDrawing(s);
  function results() {
    const list = STYLES.map(score).filter(r => r.s.hair.includes(state.hair)).sort((a, b) => b.p - a.p);
    $('#count').textContent = `${list.length} of ${STYLES.length} styles suit ${HAIR[state.hair]} hair, best match first. ${looks.left()} looks left this month in the sample account.`;
    $('#results').innerHTML = list.map(({ s, why, no }) => `<article class="look"><button class="pic" data-open="${s.id}" aria-label="Open the plan for ${s.name}">${picture(s)}</button><h3>${s.name}</h3><ul>${why.map(w => `<li>${w}</li>`).join('')}${no.map(w => `<li class="no">${w}</li>`).join('')}</ul>${rates(s)}<button class="btn line" data-open="${s.id}">Open the plan</button></article>`).join('');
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
    const s = STYLES.find(x => x.id === state.pick), box = $('#plan'), shown = state.shown[s.id], who = state.name ? ` for ${esc(state.name)}` : '';
    const pic = r => r.id ? (r.id.photo ? `<img src="assets/img/${r.id.photo}-front.webp" alt="${r.t} on the sample client">` : hairDrawing(r.id)) : `<img src="${state.photos.front}" alt="Client today">`;
    const m = months(s);
    box.innerHTML = `<div class="planhead"><div><h1>${s.name}${who}</h1><p class="soft" style="margin:0">${s.line} ${m ? `Reached in about ${m} months.` : 'Can be cut today.'}</p></div><button class="btn line noprint" id="print">Print the sheet</button></div>
    <div id="preview"></div>
    <section class="block"><h2>${m ? 'The way there' : 'Cuts and upkeep'}</h2><p class="soft">${m ? 'Dates use average growth of 1.25 cm a month, less half a centimetre trimmed every 8 weeks. Adjust them for the client.' : 'What to book, and when.'}</p><ol class="route">${route(s).map(r => `<li class="${r.goal ? 'goal' : ''}"><span class="when">${r.when}</span><div class="pic">${pic(r)}</div><h3>${r.t}</h3><p>${r.p}</p></li>`).join('')}</ol></section>
    <section class="block two"><div class="washbox"><h2 style="font-size:30px">${s.wash[0]}</h2><p>${s.wash[1]}</p></div><dl class="rates"><div><dt>Salon upkeep</dt><dd>${stars(s.upkeep)}</dd></div><div><dt>Daily styling</dt><dd>${stars(s.daily)}</dd></div><div><dt>Skill needed</dt><dd>${stars(s.skill)}</dd></div><div><dt>Chair time</dt><dd>About ${s.minutes} minutes</dd></div></dl></section>
    <section class="block"><h2>How to cut it</h2><ol class="cutsheet">${s.steps.map(([t, p, a]) => `<li><div class="dia">${liftDrawing(a, s)}</div><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol></section>
    <section class="block two"><div><h2 style="font-size:30px">Finish</h2><p>${s.finish}</p><p class="soft small">Draft cutting notes. A qualified stylist needs to check them before use on a client.</p></div><div class="noprint"><h2 style="font-size:30px">Client's rating</h2><p style="margin:0">How much do they like this one?</p><fieldset class="starpick" id="rate"><legend class="skip">Rating</legend></fieldset></div></section>
    <div class="actions"><button class="btn" id="back">Compare other styles</button><button class="btn line" id="again">New client</button></div>`;
    const pv = $('#preview');
    if (shown) sheet(pv, ['today', s.photo], s.photo);
    else if (s.photo) {
      pv.innerHTML = `<div class="washbox noprint"><h3>See it on ${state.sample ? 'the client' : 'our sample client'}</h3><p>${state.sample ? 'Turn the cut from front to side to back.' : 'The demo cannot draw on your own photos. The live service will.'} This uses 1 look. ${looks.left()} left.</p><div class="actions"><button class="btn" id="show" ${looks.left() < 1 ? 'disabled' : ''}>Show the haircut</button></div></div>`;
      $('#show').onclick = () => { looks.spend(); state.shown[s.id] = true; toast('1 look used'); plan(); };
    } else pv.innerHTML = '<p class="soft noprint">The demo has client pictures for long layers, the collarbone lob and the graduated bob. This style shows its outline.</p>';
    starPick($('#rate'), 'rate', state.rating[s.id] || 0, v => { state.rating[s.id] = v; toast('Rating saved for this visit'); });
    $('#print').onclick = () => print(); $('#back').onclick = () => go(2); $('#again').onclick = () => location.reload();
  }
  go(0);
  if (new URLSearchParams(location.search).has('sample')) $('#sample').click();
})();
