(() => {
  const { $ } = Fringelle, P = [['Chair', 29, 120], ['Salon', 79, 400], ['Group', 199, 1100]];
  const calc = () => {
    const c = +$('#clients').value, l = +$('#per').value, need = Math.round(c * l * 52 / 12);
    $('#cv').textContent = c; $('#lv').textContent = l; $('#need').textContent = need.toLocaleString('en') + ' looks a month';
    const best = P.map(([n, p, k]) => { const x = Math.max(0, Math.ceil((need - k) / 100)); return { n, x, cost: p + x * 20 }; }).sort((a, b) => a.cost - b.cost)[0];
    $('#best').textContent = `${best.n} plan${best.x ? ` with ${best.x * 100} extra looks` : ''}: $${best.cost} a month, or about $${(best.cost / (c * 52 / 12)).toFixed(2)} a client.`;
  };
  $('#clients').oninput = $('#per').oninput = calc; calc();
})();
