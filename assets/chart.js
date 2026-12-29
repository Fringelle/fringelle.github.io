/* Busy times chart and visit table, shared by the demo and the app */
(() => {
  const { $, $$, esc } = Fringelle, DAY = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], LONG = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const KIND = { visits: ['Consultations', 'consultation', 'Counted when a visit reaches the hair questions.'], opens: ['Plans opened by clients', 'opening', 'Counted when a client opens the link you sent.'], reviews: ['Client reviews', 'review', 'Counted when a client rates the plan.'] };
  const h12 = h => `${h % 12 || 12} ${h % 24 < 12 ? 'am' : 'pm'}`, slot = h => `${h12(h)} to ${h12(h + 1)}`;
  const mins = s => s < 60 ? `${s} sec` : `${Math.floor(s / 60)} min${s % 60 ? ` ${s % 60} sec` : ''}`;
  const plot = (vals, names, ticks, what) => {
    const max = Math.max(...vals), step = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 5000].find(x => max / x <= 4) || 1e4, top = Math.max(step, Math.ceil(max / step) * step);
    return `<div class="plot" role="group"><div class="grid">${[...Array(top / step + 1)].map((_, i) => `<span style="bottom:${i * step / top * 100}%"><i>${i * step}</i></span>`).join('')}</div><div class="cols">${vals.map((v, i) => `<button class="col${v && v === max && vals.indexOf(max) === vals.lastIndexOf(max) ? ' peak' : ''}" aria-label="${names[i]}: ${v} ${what}${v === 1 ? '' : 's'}"><i style="height:${v / top * 100}%"></i><span class="tip"><b>${v}</b> ${names[i]}</span><em>${ticks[i]}</em></button>`).join('')}</div></div>`;
  };
  let kind = 'visits';
  Fringelle.busyChart = (el, d) => {
    const x = d[kind], [, what, how] = KIND[kind], used = x.hours.map((n, h) => n ? h : -1).filter(h => h >= 0), a = Math.min(9, ...used), z = Math.max(20, ...used), hrs = x.hours.slice(a, z + 1);
    const best = arr => { const m = Math.max(...arr), i = arr.indexOf(m); return arr.lastIndexOf(m) === i ? i : -1; }, h = best(x.hours), w = best(x.week);
    el.innerHTML = `<div class="pick" role="group" aria-label="What to count">${Object.entries(KIND).map(([k, v]) => `<button class="chip" data-kind="${k}" aria-pressed="${k === kind}">${v[0]}</button>`).join('')}</div>
      <p class="peakline">${!x.total ? 'Nothing recorded in this period yet.' : x.total < 5 ? 'A few more visits will show the busiest time.' : [h >= 0 && `Busiest hour: ${slot(h)}`, w >= 0 && `Busiest day: ${LONG[w]}`].filter(Boolean).join('. ') + (h >= 0 || w >= 0 ? '.' : 'No single time stands out yet.')}</p><p class="soft small">${how} Indian time.</p>
      ${x.total ? `<div class="plots"><figure><figcaption>By hour of the day</figcaption>${plot(hrs, hrs.map((_, i) => slot(a + i)), hrs.map((_, i) => (a + i) % 3 ? '' : h12(a + i)), what)}</figure><figure><figcaption>By day of the week</figcaption>${plot(x.week, LONG, DAY, what)}</figure></div>
      <details><summary>Show as a table</summary><div class="two"><table><thead><tr><th>Hour</th><th class="n">Count</th></tr></thead><tbody>${hrs.map((n, i) => `<tr><td>${slot(a + i)}</td><td class="n">${n}</td></tr>`).join('')}</tbody></table><table><thead><tr><th>Day</th><th class="n">Count</th></tr></thead><tbody>${x.week.map((n, i) => `<tr><td>${LONG[i]}</td><td class="n">${n}</td></tr>`).join('')}</tbody></table></div></details>` : ''}`;
    $$('[data-kind]', el).forEach(b => { b.onclick = () => { kind = b.dataset.kind; Fringelle.busyChart(el, d); $(`[data-kind=${kind}]`, el).focus(); }; });
  };
  const LEN = Object.fromEntries(LENGTHS.map(l => [l.id, l.label])), NAME = Object.fromEntries(STYLES.map(s => [s.id, s.name]));
  const SAY = { volume: 'more volume', bulk: 'less bulk', easy: 'easier mornings', length: 'keep the length', swirl: 'strong swirl', thinning: 'thinning on top', receding: 'receding hairline', bleach: 'bleached', colour: 'coloured', keratin: 'keratin treated', straightened: 'straightened', clip: 'no clippers', layers: 'no layers', fringe: 'no fringe', notie: 'must tie back', grow: 'growing it out' };
  const STEP = ['Photos', 'Hair questions', 'Choosing cuts', 'Cut plan'];
  const wants = a => { if (!a) return 'Not saved'; const more = [...a.aims, ...a.notes, ...a.care, ...(a.no || [])].map(x => SAY[x] || x); return `${a.hair[0].toUpperCase() + a.hair.slice(1)}, ${a.dens}${LEN[a.len] ? `, ${LEN[a.len].toLowerCase()}` : ''}${more.length ? `<br><span class="soft">${esc(more.join(', '))}</span>` : ''}`; };
  Fringelle.mins = mins;
  Fringelle.visitTable = (el, all, link, more) => {
    const rows = more ? all : all.slice(0, 10);
    el.innerHTML = rows.length ? `<table class="visits"><thead><tr><th>Date and time</th><th>Client</th><th>What they told you</th><th>Time taken</th><th class="n">Pictures</th><th>Chosen cut</th><th>Client's review</th></tr></thead><tbody>${rows.map(r => { const d = new Date(r.at), o = { timeZone: 'Asia/Kolkata' }, t = r.secs && r.secs.reduce((a, b) => a + b, 0); return `<tr><td>${d.toLocaleDateString('en-IN', { ...o, day: 'numeric', month: 'short' })}<br><span class="soft">${d.toLocaleTimeString('en-IN', { ...o, hour: 'numeric', minute: '2-digit' })}</span></td><td>${r.client ? link && r.id ? `<a href="consultation.html?visit=${r.id}">${esc(r.client)}</a>` : esc(r.client) : 'No name kept'}<br><span class="soft">${esc(r.staff)}</span></td><td>${wants(r.answers)}${r.answers ? '' : `<br><span class="soft">Stopped at ${STEP[r.step].toLowerCase()}</span>`}</td><td>${t ? `<details><summary>${mins(t)}</summary>${r.secs.map((s, i) => `<span class="soft">${STEP[i]}: ${mins(s)}</span>`).join('<br>')}</details>` : 'Not timed'}</td><td class="n">${r.pictures ?? 0}</td><td>${NAME[r.style] || 'None yet'}</td><td>${r.stars ? `${Fringelle.stars(r.stars)}${r.words ? `<br>${esc(r.words)}` : ''}` : r.opened ? 'Opened, not rated' : 'None yet'}</td></tr>`; }).join('')}</tbody></table>${rows.length < all.length ? `<div class="actions"><button class="btn line">Show all ${all.length}</button></div>` : ''}` : '<p class="soft">Visits appear here once a consultation reaches the hair questions.</p>';
    if (rows.length < all.length) $('.actions button', el).onclick = () => Fringelle.visitTable(el, all, link, true);
  };
})();
