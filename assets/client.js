/* The client's own page, in English or Hindi. Shared by the demo and the app */
(() => {
  const { $, $$, esc, store, starPick, toast } = Fringelle, box = $('#shared'), demo = 'demo' in box.dataset, key = { 'X-Share': location.hash.slice(1) };
  const EN = {
    for: '{salon}, for {client}', guide: 'The picture is a guide. Real hair will differ.',
    next: 'Next visit', about: 'About {n} weeks after your cut', trim: 'Trim every', every: '{n} weeks', home: 'Styling at home',
    front: 'Front', left: 'Left side', right: 'Right side', side: 'Side', back: 'Back', view: '{cut}, {side} view',
    think: 'What do you think of the plan?', rating: 'Your rating', change: 'Anything to change before the cut? (optional)', send: 'Send to {salon}', again: 'Send again', sent: 'Sent to the salon', sees: 'The salon sees your answer and when you opened this page.', stars: 'Choose 1 to 5 stars.',
    ask: 'Ask for your next visit', askhelp: 'Choose a day and a time. The salon will get in touch to confirm it.', day: 'Day', part: 'Time of day', morning: 'Morning', afternoon: 'Afternoon', evening: 'Evening', note: 'Anything the salon should know? (optional)', askgo: 'Ask for this time', askagain: 'Ask for another time',
    waiting: 'You asked for {day}, {part}. It is not booked yet. The salon will get in touch.', booked: 'Your visit is booked for {day}.', closed: 'The salon has seen your request. Choose another time below if you need one.', noday: 'Choose a day and a time.',
    gone: 'Link not available', goneline: 'Ask the salon for a new one.', fail: 'This could not be sent. Check the internet and try again.', out: '{n} out of 5'
  };
  let lang = store.get('lang', navigator.language?.toLowerCase().startsWith('hi') ? 'hi' : 'en'), plan, panes = [], other = false;
  const t = (k, v = {}) => (lang === 'hi' ? HINDI.text[k] : EN[k]).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
  const date = d => new Date(d + 'T12:00').toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
  const send = async (path, body) => {
    if (demo) return;
    let r; try { r = await fetch('/api/share/' + path, { method: 'POST', headers: { ...key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); } catch { throw Error(t('fail')); }
    if (!r.ok) { const j = await r.json().catch(() => ({})); throw Error(lang === 'hi' ? t('fail') : j.error || t('fail')); }
  };
  const sample = () => {
    const day = n => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10), s = STYLES.find(x => x.id === 'lob');
    plan = { client: 'Client 117', salon: 'Sample salon', styleId: s.id, style: s.name, line: s.line, trim: s.trim, finish: s.finish, next: day(56), today: day(0), ask: null, review: null };
    panes = ['front', 'side', 'back'].map(v => ({ v, src: `assets/img/lob-${v}.webp`, css: 'width:100%;left:0' }));
  };
  async function load() {
    if (demo) return sample();
    const r = await fetch('/api/share', { headers: key }), j = await r.json(); if (!r.ok) throw Object.assign(Error(j.error), { known: true }); plan = j;
    if (!j.picture) return; const p = await fetch('/api/share/picture', { headers: key }); if (!p.ok) return;
    const src = URL.createObjectURL(await p.blob()); panes = (j.picture.panels === 4 && j.picture.views.length === 4 ? ['front', 'left', 'right', 'back'] : ['front']).map((v, i) => ({ v, src, css: `width:${j.picture.panels * 100}%;left:-${(i + j.picture.first) * 100}%` }));
  }
  const status = a => !a ? '' : !a.done ? t('waiting', { day: date(a.day), part: t(a.part).toLowerCase() }) : a.booked ? t('booked', { day: date(a.booked) }) : t('closed');
  /* what was typed but not sent survives a change of language */
  const typed = () => { const o = {}; $$('form', box).forEach(f => new FormData(f).forEach((v, k) => { o[k] = v; })); return o; };
  function draw(keep = {}) {
    const hi = lang === 'hi' && HINDI.cuts[plan.styleId], [cut, line, finish] = hi || [plan.style, plan.line, plan.finish], a = plan.ask, form = !a || other || (a.done && !a.booked);
    box.lang = lang; document.documentElement.lang = lang;
    box.innerHTML = `<div class="clienthead"><p class="soft">${esc(t('for', plan))}</p><div class="pick" role="group" aria-label="Language, भाषा"><button class="chip" data-lang="en" lang="en" aria-pressed="${lang === 'en'}">English</button><button class="chip" data-lang="hi" lang="hi" aria-pressed="${lang === 'hi'}">हिन्दी</button></div></div>
      <h1>${esc(cut)}</h1><p>${esc(line)}</p>
      ${panes.length ? `<div class="stackviews">${panes.map(p => `<figure><div class="sheet wide"><div class="pane"><img class="new on" style="${p.css}" alt="${esc(t('view', { cut, side: t(p.v).toLowerCase() }))}" src="${p.src}"></div></div><figcaption>${t(p.v)}</figcaption></figure>`).join('')}</div><p class="soft small">${t('guide')}</p>` : ''}
      <dl class="facts block"><div><dt>${t('next')}</dt><dd>${plan.next ? date(plan.next) : t('about', { n: plan.trim })}</dd></div><div><dt>${t('trim')}</dt><dd>${t('every', { n: plan.trim })}</dd></div><div><dt>${t('home')}</dt><dd>${esc(finish)}</dd></div></dl>
      <section class="washbox block-gap" id="ask"><h2>${t('ask')}</h2>${a ? `<p role="status"><b>${esc(status(a))}</b></p>` : ''}${form ? `<form novalidate><p>${t('askhelp')}</p><label class="field">${t('day')}<input type="date" name="day" min="${plan.today}" value="${keep.day ?? (a ? '' : plan.next >= plan.today ? plan.next : '')}"></label>
        <fieldset class="bare"><legend>${t('part')}</legend><div class="pick">${['morning', 'afternoon', 'evening'].map(p => `<label class="chip"><input type="radio" name="part" value="${p}" ${keep.part === p ? 'checked' : ''}>${t(p)}</label>`).join('')}</div></fieldset>
        <label class="field">${t('note')}<input name="note" maxlength="200" autocomplete="off" value="${esc(keep.note || '')}"></label><p class="err" role="alert" hidden></p><div class="actions"><button class="btn">${t('askgo')}</button></div></form>` : `<div class="actions"><button class="btn line" id="another">${t('askagain')}</button></div>`}</section>
      <form class="washbox block-gap" id="review" novalidate><h2>${t('think')}</h2><fieldset class="starpick" id="rate"><legend class="skip">${t('rating')}</legend></fieldset><label class="field">${t('change')}<input name="words" maxlength="400" autocomplete="off" value="${esc(keep.words ?? plan.review?.words ?? '')}"></label><p class="err" role="alert" hidden></p><div class="actions"><button class="btn">${plan.review ? t('again') : esc(t('send', plan))}</button></div><p class="soft small">${t('sees')}</p></form>`;
    let n = +keep.rate || plan.review?.stars || 0; starPick($('#rate'), 'rate', n, v => { n = v; }); $$('#rate input').forEach(i => i.setAttribute('aria-label', t('out', { n: i.value })));
    $$('[data-lang]', box).forEach(b => { b.onclick = () => { const k = typed(); lang = b.dataset.lang; store.set('lang', lang); draw(k); $(`[data-lang="${lang}"]`, box).focus(); }; });
    const go = (f, work) => { if (f) f.onsubmit = async e => { e.preventDefault(); const err = $('.err', f), b = $('.btn', f); err.hidden = true; b.disabled = true; try { await work(new FormData(f)); toast(t('sent')); } catch (x) { err.textContent = x.message; err.hidden = false; } b.disabled = false; }; };
    go($('#ask form'), async f => { const day = f.get('day'), part = f.get('part'); if (!day || !part) throw Error(t('noday')); await send('ask', { day, part, words: f.get('note') }); plan.ask = { day, part, done: null }; other = false; const k = typed(); delete k.day; delete k.part; delete k.note; draw(k); });
    go($('#review'), async f => { if (!n) throw Error(t('stars')); const words = f.get('words'); await send('review', { stars: n, words }); plan.review = { stars: n, words }; $('#review .btn').textContent = t('again'); });
    if ($('#another')) $('#another').onclick = () => { other = true; draw(typed()); $('#ask [name=day]').focus(); };
  }
  addEventListener('hashchange', () => { if (!demo) location.reload(); });
  load().then(() => draw()).catch(e => { const hi = lang === 'hi'; box.lang = lang; box.innerHTML = `<h1>${t('gone')}</h1><p>${esc(hi ? t('goneline') : e.known ? e.message : 'Check the internet and try again.')}</p>`; });
})();
