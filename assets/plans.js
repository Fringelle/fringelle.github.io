(() => {
  const { $ } = Fringelle, P = [['Chair', 799, 40], ['Salon', 1999, 120], ['Group', 4999, 300]];
  const calc = () => {
    const c = +$('#clients').value, l = +$('#per').value, need = Math.round(c * l * 52 / 12);
    $('#cv').textContent = c; $('#lv').textContent = l; $('#need').textContent = need.toLocaleString('en') + ' looks a month';
    const best = P.map(([n, p, k]) => { const x = Math.max(0, Math.ceil((need - k) / 25)); return { n, x, cost: p + x * 499 }; }).sort((a, b) => a.cost - b.cost)[0];
    $('#best').textContent = `${best.n} plan${best.x ? ` with ${best.x * 25} extra looks` : ''}: ₹${best.cost.toLocaleString('en-IN')} a month before GST, or about ₹${Math.round(best.cost / (c * 52 / 12))} a client.`;
  };
  $('#clients').oninput = $('#per').oninput = calc; calc();
})();
