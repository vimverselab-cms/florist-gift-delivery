/* delivery.js: zones, area lookup and care guide. */
'use strict';
(function () {
  const { $, esc, money } = UI, D = CONFIG.delivery;
  $('#zone-table').innerHTML = '<table><thead><tr><th scope="col">Zone</th><th scope="col">Fee</th><th scope="col">Arrives</th><th scope="col">Order before</th><th scope="col">Next free time</th></tr></thead><tbody>' + D.zones.map((z) => { const n = Schedule.next(z.id); return '<tr><th scope="row">' + esc(z.label) + '<br><span class="muted" style="font-weight:400;font-size:.92rem">' + esc(z.areas.join(', ')) + '</span></th><td>' + money(z.fee) + '</td><td>' + esc(z.eta) + '</td><td>' + z.cutoff + (z.minDays ? ', the day before' : '') + '</td><td>' + (n ? (n.today ? 'Today' : UI.niceDate(n.date)) + ', ' + n.slot : 'None') + '</td></tr>'; }).join('') + '</tbody></table>';
  $('#notice').hidden = !D.notice; $('#notice').textContent = D.notice;
  $('#lookup').addEventListener('submit', (e) => e.preventDefault());
  $('#lookup-q').addEventListener('input', (e) => { const q = e.target.value, a = Schedule.area(q), n = a && Schedule.next(a.zone.id); $('#lookup-a').textContent = q.trim().length < 2 ? '' : a ? 'Yes, we deliver to ' + a.area + '. ' + money(a.zone.fee) + ', first free time ' + (n.today ? 'today' : UI.niceDate(n.date)) + ' ' + n.slot + '.' : 'That area is not on our list. Ask us on WhatsApp and we will try.'; });
})();
