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
  const view = () => { const on = store.get('signed', false); $('#signin').hidden = on; $('#dash').hidden = !on; if (on) draw(); };
  function draw() {
    const u = looks.used(), pct = Math.min(100, u / looks.total * 100);
    $('#left').textContent = looks.left(); $('#used').textContent = `${u} of ${looks.total} used. Renews on 1 January.`; $('#meter').style.width = pct + '%';
Fringelle.busyChart($('#busy'), BUSY); Fringelle.visitTable($('#rows'), ROWS);
    const max = Math.max(...WEEKS.map(w => w[1]));
    $('#bars').innerHTML = WEEKS.map(([d, n]) => `<li><span>${n}</span><i style="height:${n / max * 150}px"></i><span>${d}</span></li>`).join('');
  }
  $('#open').onclick = () => { store.set('signed', true); view(); };
  $('#out').onclick = () => { store.set('signed', false); view(); };
  $('#reset').onclick = () => { store.set('looksUsed', 78); draw(); toast('Sample count reset'); };
  view();
})();
