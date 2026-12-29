/* Lists to act on, month by month and reminder money. Shared by the demo and the app */
(() => {
  const { $, $$, esc, stars } = Fringelle, NAME = Object.fromEntries(STYLES.map(s => [s.id, s.name]));
  const day = d => new Date(d + (d.length === 10 ? 'T12:00' : '')).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  const date = d => new Date(d + 'T12:00').toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
  const year = d => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const rs = p => '₹' + (p / 100).toLocaleString('en-IN', { maximumFractionDigits: 0 }), many = (n, a, b) => `${n} ${n === 1 ? a : b}`;

  const PART = { morning: 'Morning', afternoon: 'Afternoon', evening: 'Evening' };
  /* messages staff can edit in WhatsApp before sending */
  const text = {
    due: (r, salon) => `Hi ${r.name}, your ${(NAME[r.style] || 'haircut').toLowerCase()} is due for a trim around ${day(r.date)}. Would you like to book a time? ${salon}`,
    lost: (r, salon) => `Hi ${r.name}, we last saw you at ${salon} on ${day(r.last)}. Would you like to book a time for your hair?`,
    ask: (r, salon) => `Hi ${r.name}, thank you for asking for a visit on ${day(r.day)}, ${PART[r.part].toLowerCase()}. What time suits you? ${salon}`,
    low: (r, salon) => `Hi ${r.name}, thank you for telling us what you thought. We would like to put it right. When is a good time to talk? ${salon}`
  };
  let once = true, all = false;
  Fringelle.callLists = (el, d, on) => {
    const act = (r, kind) => `<span class="rowact">${r.phone || on.demo ? `<button class="link" data-msg="${kind}" data-c="${r.client}">${kind === 'low' || kind === 'ask' ? 'Message on WhatsApp' : 'Remind on WhatsApp'}</button>` : '<span class="soft">No number</span>'}${kind === 'low' ? `<button class="link" data-sorted="${r.id}">Mark as sorted</button>` : kind === 'ask' ? `<button class="link" data-book="${r.id}">Mark as booked</button><button class="link" data-close="${r.id}">Close</button>` : `<button class="link" data-back="${r.client}">Came in</button>${kind === 'lost' ? `<button class="link" data-quiet="${r.client}">Stop reminders</button>` : ''}`}</span>`;
    const who = r => `<b>${r.id && !on.demo ? `<a href="consultation.html?visit=${r.id}">${esc(r.name)}</a>` : esc(r.name)}</b>`;
    const row = (r, kind, line) => `<li><div>${who(r)}<span class="soft">${line}</span>${r.reminded ? `<span class="soft">Reminded on ${day(r.reminded)}</span>` : ''}</div>${act(r, kind)}</li>`;
    const lost = d.lost.filter(r => !once || r.visits === 1), part = all ? lost : lost.slice(0, 8);
    const asks = d.asks || [];
    el.innerHTML = `${asks.length ? `<section class="alert asks" aria-labelledby="askst"><h2 id="askst">${asks.length === 1 ? 'One client wants' : asks.length + ' clients want'} a visit</h2><ul class="calls">${asks.map(r => `<li><div>${who(r)}<span>${date(r.day)}, ${PART[r.part].toLowerCase()}</span>${r.words ? `<span>${esc(r.words)}</span>` : ''}<span class="soft">${[NAME[r.style], `asked on ${day(r.at)}`].filter(Boolean).join(', ')}</span></div>${act(r, 'ask')}</li>`).join('')}</ul></section>` : ''}${d.low.length ? `<section class="alert" aria-labelledby="lowt"><h2 id="lowt">${d.low.length === 1 ? 'One client is' : d.low.length + ' clients are'} unhappy</h2><ul class="calls">${d.low.map(r => `<li><div>${who(r)}<span>${stars(r.stars)}</span>${r.words ? `<span>${esc(r.words)}</span>` : ''}<span class="soft">${[NAME[r.style], r.staff && `with ${esc(r.staff)}`, `rated on ${day(r.at)}`].filter(Boolean).join(', ')}</span></div>${act(r, 'low')}</li>`).join('')}</ul></section>` : ''}
      <div class="pair"><section><h2>Due now</h2><p class="soft">Due this week, or up to 3 weeks late.</p>${d.due.length ? `<ul class="calls">${d.due.map(r => row(r, 'due', `${NAME[r.style] || 'No cut saved'}, due ${day(r.date)}`)).join('')}</ul>` : '<p>Nobody is due.</p>'}</section>
      <section><h2>Not been back</h2><p class="soft">More than 3 weeks past the date they were due.</p><div class="pick" role="group" aria-label="Which clients"><button class="chip" data-once="1" aria-pressed="${once}">Came once (${d.once})</button><button class="chip" data-once="" aria-pressed="${!once}">Everyone (${d.lostCount})</button></div>${part.length ? `<ul class="calls">${part.map(r => row(r, 'lost', `${many(r.visits, 'visit', 'visits')}, last here ${year(r.last)}`)).join('')}</ul>` : `<p style="margin-top:18px">${once && d.lostCount ? 'Nobody who came once is missing.' : 'Everyone is up to date.'}</p>`}${part.length < lost.length ? `<div class="actions"><button class="btn line" data-all>Show all ${lost.length}</button></div>` : ''}</section></div>`;
    const find = c => [...d.low, ...d.due, ...d.lost].find(r => String(r.client) === c);
    el.onclick = e => {
      const b = e.target.closest('button'); if (!b) return; const t = b.dataset;
      if ('once' in t) { once = !!t.once; all = false; Fringelle.callLists(el, d, on); $(`[data-once="${t.once}"]`, el).focus(); }
      else if ('all' in t) { all = true; Fringelle.callLists(el, d, on); }
      else if (t.msg) { const r = (t.msg === 'ask' ? d.asks : t.msg === 'low' ? d.low : t.msg === 'due' ? d.due : d.lost).find(x => String(x.client) === t.c); on.message(r, text[t.msg](r, on.salon), t.msg); }
      else if (t.book) on.book(d.asks.find(r => String(r.id) === t.book)); else if (t.close) on.close(d.asks.find(r => String(r.id) === t.close));
      else if (t.sorted) on.sorted(d.low.find(r => String(r.id) === t.sorted));
      else if (t.back) on.back(find(t.back)); else if (t.quiet) on.quiet(find(t.quiet));
    };
  };

  const diff = (a, b, show = n => n) => a === b ? 'Same as last month' : `${show(Math.abs(a - b))} ${a > b ? 'more' : 'less'} than last month`;
  Fringelle.months = (el, { now, before }) => {
    const cell = (label, value, note) => `<div class="kpi"><p>${label}</p><b>${value}</b><p class="soft small">${note}</p></div>`, r1 = n => Math.round(n * 10) / 10;
    const money = now.unpriced < now.visits || before.unpriced < before.visits, miss = now.unpriced + before.unpriced;
    el.innerHTML = `<p class="soft">${day(now.from)} to ${day(now.to)}, compared with ${day(before.from)} to ${day(before.to)}.</p><div class="kpis five">${[
      cell('Visits', now.visits, diff(now.visits, before.visits)), cell('Came back', now.back, diff(now.back, before.back)),
      cell('Money in', money ? rs(now.paise) : 'No prices', money ? diff(now.paise, before.paise, rs) : 'Add prices to see this'),
      cell('Client rating', now.stars ? r1(now.stars).toFixed(1) : 'None yet', now.stars && before.stars ? diff(r1(now.stars), r1(before.stars), n => n.toFixed(1)) : before.stars ? `${before.stars.toFixed(1)} last month` : 'None last month'),
      cell('Looks used', now.looks, diff(now.looks, before.looks))].join('')}</div>${money && miss ? `<p class="soft small" style="margin-top:18px">${many(miss, 'visit in these two months has', 'visits in these two months have')} no price and ${miss === 1 ? 'is' : 'are'} left out of the money.</p>` : ''}`;
  };
  Fringelle.reminders = (el, r, days) => {
    const priced = r.came > r.unpriced;
    el.innerHTML = `<p class="bigline">${!r.came ? 'No returns after a reminder yet' : priced ? `${rs(r.paise)} from ${many(r.came, 'visit', 'visits')}` : `${many(r.came, 'visit', 'visits')} after a reminder`}</p>
      <p>${many(r.sent, 'reminder', 'reminders')} opened in the last ${days} days.${r.unpriced ? ` ${many(r.unpriced, 'return has', 'returns have')} no price yet.` : ''}</p>
      <p class="soft small">A visit counts when the client comes back within ${r.window} days of a reminder. Some of them may have come back anyway.</p>
      ${r.rows.length ? `<details><summary>See these visits</summary><div class="scroll"><table><thead><tr><th>Client</th><th>Reminded</th><th>Came back</th><th class="n">Paid</th></tr></thead><tbody>${r.rows.map(x => `<tr><td>${esc(x.client)}</td><td>${day(x.reminded)}</td><td>${day(x.came)}</td><td class="n">${x.paise === null ? 'No price' : rs(x.paise)}</td></tr>`).join('')}</tbody></table></div></details>` : ''}`;
  };
  /* tabs: only one part of the page shows at a time */
  Fringelle.tabs = (nav, first) => {
    const go = id => { $$('button', nav).forEach(b => b.dataset.tab === id ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')); $$('[data-panel]').forEach(p => { p.hidden = p.dataset.panel !== id; }); };
    nav.onclick = e => { const b = e.target.closest('button'); if (b) go(b.dataset.tab); }; go(first); return go;
  };
})();
