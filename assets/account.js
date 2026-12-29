(() => {
  const { $, store, looks, toast } = Fringelle;
  const A = (len, hair, dens, aims, notes = [], care = []) => ({ len, hair, dens, aims, notes, care, no: [] });
  const ROWS = [
    { at: '2026-12-28T12:40:00Z', client: 'Client 118', staff: 'Stylist 2', answers: A(LENGTHS.at(-1).id, 'wavy', 'thick', ['easy'], ['swirl'], ['colour']), secs: [95, 70, 160, 110], pictures: 2, style: 'bob', stars: 5, words: 'Keep it just below the jaw, please.' },
    { at: '2026-12-28T11:15:00Z', client: 'Client 117', staff: 'Stylist 1', answers: A(LENGTHS[0].id, 'straight', 'medium', ['volume']), secs: [80, 45, 90, 65], pictures: 1, style: 'crop', opened: '2026-12-28' },
    { at: '2026-12-27T13:05:00Z', client: 'Client 116', staff: 'Stylist 2', answers: A(LENGTHS.at(-1).id, 'wavy', 'fine', ['length', 'volume'], [], ['bleach']), secs: [120, 85, 240, 130], pictures: 3, style: 'layers', stars: 4 },
    { at: '2026-12-27T07:20:00Z', client: null, staff: 'Stylist 3', answers: null, step: 1, secs: [60, 35, 0, 0], pictures: 0 },
    { at: '2026-12-26T12:10:00Z', client: 'Client 114', staff: 'Stylist 1', answers: A(LENGTHS.at(-1).id, 'straight', 'thick', ['bulk']), secs: [90, 60, 150, 95], pictures: 2, style: 'lob', stars: 5 }];
  const add = a => ({ hours: a.hours, week: a.week, total: a.week.reduce((x, y) => x + y, 0) }), span = o => Array.from({ length: 24 }, (_, h) => o[h] || 0);
  const BUSY = { visits: add({ hours: span({ 10: 3, 11: 6, 12: 5, 13: 2, 14: 2, 15: 3, 16: 5, 17: 8, 18: 11, 19: 7, 20: 2 }), week: [3, 5, 6, 6, 8, 15, 11] }), opens: add({ hours: span({ 9: 2, 11: 2, 13: 4, 18: 4, 19: 6, 20: 7, 21: 10, 22: 5 }), week: [4, 4, 5, 5, 5, 9, 8] }), reviews: add({ hours: span({ 13: 2, 19: 3, 20: 4, 21: 7, 22: 3 }), week: [2, 2, 2, 2, 3, 4, 4] }) };
  const WEEKS = [['9 Nov', 12], ['16 Nov', 15], ['23 Nov', 14], ['30 Nov', 18], ['7 Dec', 20], ['14 Dec', 21], ['21 Dec', 17], ['28 Dec', 2]];
  const row = (client, name, style, last, date, visits = 1, more) => ({ client, id: client, name, phone: '1', style, last, date, visits, reminded: null, ...more });
  const START = () => ({
    asks: [{ client: 109, id: 109, name: 'Client 109', phone: '1', day: '2027-01-02', part: 'evening', words: 'After 6 if you can.', at: '2026-12-29T04:40:00Z', style: 'layers' }],
    low: [{ client: 102, id: 102, name: 'Client 102', phone: '1', stars: 2, words: 'Shorter at the back than I asked for.', at: '2026-12-26T15:10:00Z', style: 'bob', staff: 'Stylist 3' }],
    due: [row(88, 'Client 088', 'crop', '2026-11-28T10:00:00Z', '2026-12-26', 6), row(71, 'Client 071', 'bob', '2026-11-20T10:00:00Z', '2026-12-31', 3, { reminded: '2026-12-27' }), row(95, 'Client 095', 'lob', '2026-10-24T10:00:00Z', '2027-01-02', 2)],
    lost: [row(31, 'Client 031', 'lob', '2026-09-14T10:00:00Z', '2026-11-23'), row(44, 'Client 044', 'layers', '2026-09-02T10:00:00Z', '2026-11-25'), row(52, 'Client 052', 'bob', '2026-10-05T10:00:00Z', '2026-11-16'), row(19, 'Client 019', 'crop', '2026-10-12T10:00:00Z', '2026-11-09', 4)]
  });
  let lists = START();
  const calls = () => { lists.once = lists.lost.filter(r => r.visits === 1).length; lists.lostCount = lists.lost.length; Fringelle.callLists($('#calls'), lists, on); };
  const drop = (r, say) => { ['low', 'due', 'lost'].forEach(k => { if (k !== 'low' || !say.startsWith('Visit')) lists[k] = lists[k].filter(x => x !== r); }); calls(); toast(say); };
  const gone = (r, say) => { lists.asks = lists.asks.filter(x => x !== r); calls(); toast(say); };
  const on = { demo: true, salon: 'Sample salon', message(r, text, kind) { if (kind === 'due' || kind === 'lost') r.reminded = '2026-12-29'; calls(); toast(`WhatsApp would open with: ${text}`, 7000); }, book: r => gone(r, 'Booked. The client sees the day on their page.'), close: r => gone(r, 'Request closed'), sorted: r => drop(r, 'Marked as sorted'), back: r => drop(r, 'Visit saved. The live app also asks what they paid.'), quiet: r => drop(r, 'Reminders stopped') };
  const MONTHS = { now: { from: '2026-12-01', to: '2026-12-29', visits: 56, back: 31, paise: 6840000, unpriced: 0, stars: 4.5, looks: 78 }, before: { from: '2026-11-01', to: '2026-11-29', visits: 49, back: 24, paise: 5910000, unpriced: 0, stars: 4.3, looks: 63 } };
  const MONEY = { sent: 14, came: 6, paise: 720000, unpriced: 0, window: 60, rows: [['Client 063', '2026-12-10', '2026-12-19', 150000], ['Client 058', '2026-12-08', '2026-12-16', 90000], ['Client 077', '2026-12-05', '2026-12-13', 140000], ['Client 040', '2026-12-04', '2026-12-12', 80000], ['Client 066', '2026-12-03', '2026-12-09', 160000], ['Client 029', '2026-12-01', '2026-12-05', 100000]].map(([client, reminded, came, paise]) => ({ client, reminded, came, paise })) };
  const view = () => { const on = store.get('signed', false); $('#signin').hidden = on; $('#dash').hidden = !on; if (on) draw(); };
  function draw() {
    const u = looks.used(), pct = Math.min(100, u / looks.total * 100);
    $('#left').textContent = looks.left(); $('#used').textContent = `${u} of ${looks.total} used. Renews on 1 January.`; $('#meter').style.width = pct + '%';
    calls(); Fringelle.months($('#months'), MONTHS); Fringelle.reminders($('#reminders'), MONEY, 30); Fringelle.busyChart($('#busy'), BUSY); Fringelle.visitTable($('#rows'), ROWS);
    const max = Math.max(...WEEKS.map(w => w[1]));
    $('#bars').innerHTML = WEEKS.map(([d, n]) => `<li><span>${n}</span><i style="height:${n / max * 150}px"></i><span>${d}</span></li>`).join('');
  }
  $('#open').onclick = () => { store.set('signed', true); view(); };
  $('#out').onclick = () => { store.set('signed', false); view(); };
  $('#reset').onclick = () => { store.set('looksUsed', 78); draw(); toast('Sample count reset'); };
  Fringelle.tabs($('#tabs'), 'today');
  view();
})();
