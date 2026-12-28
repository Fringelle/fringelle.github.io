(() => {
  const { $, store, looks, toast } = Fringelle;
  const ROWS = [['28 Dec', 'Client 118', 'Chair 2', 'Graduated bob', 3], ['28 Dec', 'Client 117', 'Chair 1', 'Low fade, short quiff', 2], ['27 Dec', 'Client 116', 'Chair 2', 'Long layers, curtain fringe', 4], ['27 Dec', 'Client 115', 'Chair 3', 'Textured crop', 1], ['26 Dec', 'Client 114', 'Chair 1', 'Collarbone lob', 3]];
  const WEEKS = [['9 Nov', 41], ['16 Nov', 52], ['23 Nov', 48], ['30 Nov', 60], ['7 Dec', 66], ['14 Dec', 71], ['21 Dec', 58], ['28 Dec', 8]];
  const view = () => { const on = store.get('signed', false); $('#signin').hidden = on; $('#dash').hidden = !on; if (on) draw(); };
  function draw() {
    const u = looks.used(), pct = Math.min(100, u / looks.total * 100);
    $('#left').textContent = looks.left(); $('#used').textContent = `${u} of ${looks.total} used. Renews on 1 January.`; $('#meter').style.width = pct + '%';
    $('#rows').innerHTML = ROWS.map(r => `<tr>${r.map((c, i) => `<td class="${i === 4 ? 'n' : ''}">${c}</td>`).join('')}</tr>`).join('');
    const max = Math.max(...WEEKS.map(w => w[1]));
    $('#bars').innerHTML = WEEKS.map(([d, n]) => `<li><span>${n}</span><i style="height:${n / max * 150}px"></i><span>${d}</span></li>`).join('');
  }
  $('#open').onclick = () => { store.set('signed', true); view(); };
  $('#out').onclick = () => { store.set('signed', false); view(); };
  $('#reset').onclick = () => { store.set('used', 263); draw(); toast('Sample count reset'); };
  view();
})();
