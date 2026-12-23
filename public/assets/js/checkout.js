/* checkout.js: recipient, day and time, sender, payment and the WhatsApp message. */
'use strict';
(function () {
  const { $, $$, esc, money, icon } = UI, form = $('#order'), K = CONFIG.storageKeys, D = CONFIG.delivery, P = CONFIG.payments; let done = false;
  $('#area').insertAdjacentHTML('beforeend', D.zones.map((z) => '<optgroup label="' + esc(z.label) + ', ' + money(z.fee) + '">' + z.areas.map((a) => '<option value="' + z.id + '|' + esc(a) + '">' + esc(a) + '</option>').join('') + '</optgroup>').join(''));
  $('#occasion').insertAdjacentHTML('beforeend', OCCASIONS.map((o) => '<option>' + esc(o.label) + '</option>').join(''));
  const today = Schedule.now(); $('#date').min = UI.iso(today); $('#date').max = UI.iso(UI.addDays(today, D.maxDaysAhead));
  UI.fill(form, UI.store.get(K.sender, {}));
  const zoneId = () => $('#area').value.split('|')[0], zone = () => Schedule.zone(zoneId());
  function people() { const l = Store.people(); $('#people').innerHTML = l.map((p, i) => '<div class="pick"><strong>' + esc(p.name) + '</strong><span class="muted">' + esc(p.address) + '</span><div class="btn-row"><button type="button" class="linkish" data-use="' + i + '">Send to ' + esc(p.name.split(' ')[0]) + '</button><button type="button" class="linkish" data-forget="' + i + '" aria-label="Delete ' + esc(p.name) + '">Delete</button></div></div>').join(''); $('#people-wrap').hidden = !l.length; }
  function slots() {
    const z = zone(), date = $('#date').value, was = ($('input[name=slot]:checked') || {}).value, box = $('#slots'), msg = $('#slot-msg');
    if (!z || !date) { box.innerHTML = '<p class="muted">Choose an area and a day to see the times.</p>'; msg.textContent = ''; return; }
    const l = Schedule.slots(z.id, date); box.innerHTML = l.map((s, i) => '<label class="opt" ' + (s.ok ? '' : 'style="opacity:.55;cursor:not-allowed"') + '><input type="radio" name="slot" value="' + s.slot + '"' + (i ? '' : ' id="slot-first"') + (s.ok ? '' : ' disabled') + (s.ok && s.slot === was ? ' checked' : '') + '><strong>' + s.slot + '</strong><span>' + (s.ok ? 'Free' : esc(s.why)) + '</span></label>').join('');
    if (l.some((s) => s.ok)) { msg.textContent = ''; return; } const n = Schedule.next(z.id); msg.innerHTML = 'No times are left on this day. ' + (n ? '<button type="button" class="linkish" data-next="' + n.date + '">Use ' + UI.niceDate(n.date) + ' instead</button>' : '');
  }
  const pay = () => ($('input[name=pay]:checked') || {}).value;
  function payment() { const p = pay(), how = $('#pay-how'); $('#trx-field').hidden = p === 'Cash on delivery'; how.textContent = p === 'Cash on delivery' ? 'The rider collects the money. For a surprise, choose another way to pay.' : p === 'Bank' ? 'Send the total to ' + P.bank + ' after we confirm, then share the transaction ID.' : 'Send the total to ' + P[p.toLowerCase()] + ' (' + p + ') after we confirm, then share the transaction ID.'; }
  function totals() { const z = zone(), sub = Store.subtotal(), card = Store.cardFee(), fee = z ? z.fee : 0; $('#sum').innerHTML = [['Subtotal', money(sub)], card ? ['Gift cards', money(card)] : null, ['Delivery', z ? money(fee) : 'Choose an area']].filter(Boolean).map((x) => '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>').join('') + '<div class="t"><dt>Total</dt><dd>' + money(sub + card + fee) + '</dd></div>'; $$('[data-total]').forEach((x) => { x.textContent = money(sub + card + fee); }); return { sub, card, fee, total: sub + card + fee }; }
  Store.onChange(() => { if (done) return; const l = Store.entries(); $('#co-empty').hidden = !!l.length; $('#co').hidden = !l.length; const bar = $('.action-bar'); if (bar) bar.hidden = !l.length; $('#co-lines').innerHTML = l.map(Shop.line).join(''); $('#notes-list').innerHTML = l.some((x) => x.note) ? l.filter((x) => x.note).map((x) => '<p class="card-note" style="min-height:0;margin-bottom:14px">' + esc(x.note) + '</p>').join('') : '<p class="muted">No gift note yet. Add one on the bouquet page.</p>'; totals(); UI.icons(); });
  people(); slots(); payment();
  form.addEventListener('change', (e) => { if (e.target.id === 'area' || e.target.id === 'date') { slots(); totals(); } if (e.target.name === 'pay') payment(); });
  document.addEventListener('click', (e) => {
    const u = e.target.closest('[data-use]'), f = e.target.closest('[data-forget]'), n = e.target.closest('[data-next]');
    if (u) { const p = Store.people()[u.dataset.use]; UI.fill(form, { rname: p.name, rphone: p.phone, address: p.address, landmark: p.landmark || '' }); if (Array.from($('#area').options).some((o) => o.value === p.area)) $('#area').value = p.area; slots(); totals(); UI.toast('Filled in ' + p.name); }
    if (f) { Store.dropPerson(+f.dataset.forget); people(); } if (n) { $('#date').value = n.dataset.next; slots(); $('#date').focus(); }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault(); const v = UI.values(form), err = [], z = zone(), s = z && v.date ? Schedule.slots(z.id, v.date).find((x) => x.slot === v.slot) : null;
    if (v.rname.length < 2) err.push(['rname', 'Enter the recipient\'s name']); if (!UI.phoneOk(v.rphone)) err.push(['rphone', 'Enter the recipient\'s 11 digit mobile number']); if (!z) err.push(['area', 'Choose a delivery area']); if (v.address.length < 6) err.push(['address', 'Enter the full address']);
    if (!v.date || v.date < $('#date').min || v.date > $('#date').max) err.push(['date', 'Choose a day in the next ' + D.maxDaysAhead + ' days']); else if (!s) err.push([$('#slot-first') ? 'slot-first' : 'date', 'Choose a delivery time']); else if (!s.ok) { slots(); err.push(['date', s.why + '. Choose another time']); }
    if (v.sname.length < 2) err.push(['sname', 'Enter your name']); if (!UI.phoneOk(v.sphone)) err.push(['sphone', 'Enter your 11 digit mobile number']); if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) err.push(['email', 'Check the email address']); if (v.pay !== 'Cash on delivery' && v.trx && !/^[A-Za-z0-9-]{6,30}$/.test(v.trx)) err.push(['trx', 'Check the transaction ID. Never enter a PIN here']);
    if (!UI.report($('#errors'), err)) return;
    const m = totals(), l = Store.entries(), id = UI.ref(), F = UI.fields, area = v.area.split('|')[1];
    const text = UI.fit((n) => UI.lines('💐 NEW FLOWER ORDER — Ref: ' + id, '', F(['👤 Sender', v.sname], ['📞', UI.cleanPhone(v.sphone)], ['Email', v.email]), F(['🎁 Recipient', v.rname], ['📞', UI.cleanPhone(v.rphone)]), F(['📍 Area', area + ', ' + z.label], ['Address', v.address], ['Landmark', v.landmark]), '🗓️ Delivery: ' + UI.niceDate(v.date) + ' · ' + v.slot, v.occasion ? '🏷️ Occasion: ' + v.occasion : null, '', '🛒 Items:', l.slice(0, n).map((x, i) => (i + 1) + '. ' + x.name + ' — ' + x.detail + (x.extra.length ? ' + ' + x.extra.join(', ') : '') + (x.qty > 1 ? ' × ' + x.qty : '') + ' — ' + money(x.unit * x.qty)).join('\n'), n < l.length ? '+' + (l.length - n) + ' more items' : null, '', l.slice(0, Math.max(n, 1)).filter((x) => x.note).map((x) => '💌 Note: "' + x.note + '"').join('\n') || null, v.hide ? '🙈 Do not show the price' : null, F(['💳 Payment', v.pay], ['TrxID', v.pay === 'Cash on delivery' ? '' : v.trx]), 'Subtotal ' + money(m.sub) + (m.card ? ' · Cards ' + money(m.card) : '') + ' · Delivery ' + money(m.fee) + ' · Total ' + money(m.total)), l.length);
    if (v.keep) { UI.store.set(K.sender, { sname: v.sname, sphone: v.sphone, email: v.email, keep: true }); Store.savePerson({ name: v.rname, phone: UI.cleanPhone(v.rphone), address: v.address, area: v.area, landmark: v.landmark }); } else UI.store.del(K.sender);
    done = true; const link = UI.send(text, { ref: id, total: m.total, date: v.date });
    UI.success($('#checkout'), { title: 'Your order is ready to send', text: 'Press send in WhatsApp. We confirm ' + UI.niceDate(v.date) + ', ' + v.slot + ' for ' + v.rname + ', then send you a photo before it leaves.', ref: id, link: link, actions: '<a class="btn btn-ghost" href="/#bouquets">Continue shopping</a>' });
    const bar = $('.action-bar'); if (bar) bar.remove(); Store.clear();
  });
})();
