/* builder.js: build a bouquet stem by stem with a drawn preview and a live price. */
'use strict';
(function () {
  const { $, $$, esc, money, icon } = UI, B = CONFIG.builder, KEY = CONFIG.storageKeys.recipe, has = (l, id) => l.some((x) => x.id === id);
  const saved = UI.store.get(KEY, null) || {}, r = { wrapper: has(WRAPPERS, saved.wrapper) ? saved.wrapper : 'kraft', ribbon: has(RIBBONS, saved.ribbon) ? saved.ribbon : 'wine', stems: {}, addOns: (Array.isArray(saved.addOns) ? saved.addOns : []).filter((a) => has(ADDONS, a)) };
  STEMS.forEach((s) => { const q = Math.floor(Number(saved.stems && saved.stems[s.id])); r.stems[s.id] = q > 0 ? Math.min(q, B.maxStems) : 0; });
  const count = () => Object.values(r.stems).reduce((a, b) => a + b, 0), list = () => STEMS.filter((s) => r.stems[s.id]).map((s) => ({ id: s.id, qty: r.stems[s.id] }));
  if (count() > B.maxStems) STEMS.forEach((s) => { r.stems[s.id] = 0; }); if (!saved.stems) { r.stems['pink-rose'] = 6; r.stems['babys-breath'] = 3; }
  const sw = (l, name) => l.map((x) => '<label class="opt"><input type="radio" name="' + name + '" value="' + x.id + '"' + (r[name] === x.id ? ' checked' : '') + '><i style="background:' + x.swatch + '"></i><strong>' + esc(x.name) + '</strong><span>' + money(x.price) + '</span></label>').join('');
  $('#wrappers').innerHTML = sw(WRAPPERS, 'wrapper'); $('#ribbons').innerHTML = sw(RIBBONS, 'ribbon');
  $('#extras').innerHTML = ADDONS.map((a) => '<label class="opt"><input type="checkbox" name="add" value="' + a.id + '"' + (r.addOns.includes(a.id) ? ' checked' : '') + '>' + UI.img(a.image, '', 110, 110) + '<div><strong>' + esc(a.name) + '</strong><br><span>' + money(a.price) + '</span></div></label>').join('');
  $('#zone').innerHTML = CONFIG.delivery.zones.map((z) => '<option value="' + z.id + '">' + esc(z.label) + '</option>').join('');
  const colors = [...new Set(STEMS.map((s) => s.color))]; let color = '', q = '';
  $('#colors').innerHTML = '<button type="button" class="chip" data-color="" aria-pressed="true">All</button>' + colors.map((c) => '<button type="button" class="chip" data-color="' + c + '" aria-pressed="false">' + c[0].toUpperCase() + c.slice(1) + '</button>').join('');
  const save = () => UI.store.set(KEY, { wrapper: r.wrapper, ribbon: r.ribbon, stems: r.stems, addOns: r.addOns, note: note ? note.value : saved.note || '' });
  function stems() {
    const had = document.activeElement && document.activeElement.dataset.stem, n = count(), l = STEMS.filter((s) => (!color || s.color === color) && (!q || (s.name + ' ' + s.nameBn).toLowerCase().includes(q)));
    $('#stems').innerHTML = l.length ? l.map((s) => '<div class="stem">' + Bouquet.icon(s) + '<div><strong>' + esc(s.name) + '</strong> <span lang="bn" class="muted">' + s.nameBn + '</span><br><span class="muted">' + money(s.pricePerStem) + ' a stem</span></div><div class="stepper" role="group" aria-label="' + esc(s.name) + '"><button type="button" data-stem="' + s.id + '|-1" aria-label="' + B.step + ' fewer"' + (r.stems[s.id] ? '' : ' disabled') + '>' + icon('minus') + '</button><output>' + r.stems[s.id] + '</output><button type="button" data-stem="' + s.id + '|1" aria-label="' + B.step + ' more"' + (n + B.step > B.maxStems ? ' disabled' : '') + '>' + icon('plus') + '</button></div></div>').join('') : '<p class="muted" style="padding:20px 0">No stem matches. Try another colour or name.</p>';
    if (had) { const b = $('[data-stem="' + had + '"]'); if (b && !b.disabled) b.focus(); } UI.icons();
  }
  function show() {
    const n = count(), l = list(), z = Schedule.zone($('#zone').value), w = WRAPPERS.find((x) => x.id === r.wrapper), rb = RIBBONS.find((x) => x.id === r.ribbon), unit = Store.describe({ type: 'custom', wrapper: r.wrapper, ribbon: r.ribbon, stems: l, addOns: r.addOns }).unit;
    $('#art').innerHTML = Bouquet.draw({ wrapper: r.wrapper, ribbon: r.ribbon, stems: l });
    $('#ledger').innerHTML = l.map((s) => { const x = STEMS.find((y) => y.id === s.id); return [x.name + ' × ' + s.qty, x.pricePerStem * s.qty]; }).concat([[w.name + ' wrap', w.price], [rb.name, rb.price]], r.addOns.map((a) => { const x = ADDONS.find((y) => y.id === a); return [x.name, x.price]; }), B.cardFee && note && note.value ? [['Gift card', B.cardFee]] : []).map((x) => '<div><dt>' + esc(x[0]) + '</dt><dd>' + money(x[1]) + '</dd></div>').join('') + '<div class="t"><dt>Bouquet</dt><dd>' + money(unit) + '</dd></div><div><dt>Delivery, shown at checkout</dt><dd>' + money(z.fee) + '</dd></div>';
    const short = B.minStems - n, top = l.slice().sort((a, b) => b.qty - a.qty)[0], green = r.stems.eucalyptus + r.stems['babys-breath'];
    $('#meter').style.setProperty('--p', Math.min(100, n / B.maxStems * 100) + '%'); $('#stem-count').textContent = n + ' of ' + B.maxStems + ' stems';
    $('#advice').textContent = short > 0 ? 'Add ' + short + ' more ' + (short === 1 ? 'stem' : 'stems') + ' to reach the minimum of ' + B.minStems + '.' : n >= B.maxStems ? 'That is the most one wrap can hold.' : green === n ? 'All filler so far. Add a main flower for a focal point.' : green === 0 && n >= 12 ? 'A few stems of eucalyptus or baby\'s breath would fill the gaps.' : top.qty === n && n > 18 ? 'One flower only. That works. Add a second colour if you want contrast.' : 'Looks balanced.';
    $$('[data-total]').forEach((x) => { x.textContent = money(unit); }); $$('[data-buy]').forEach((b) => { b.disabled = short > 0 || (note && !note.ok); }); save();
  }
  let note = null; note = GiftNote($('#gift'), () => show(), saved.note);
  $('#build').addEventListener('change', (e) => { const t = e.target; if (t.name === 'wrapper' || t.name === 'ribbon') r[t.name] = t.value; if (t.name === 'add') r.addOns = $$('#extras input:checked').map((x) => x.value); if (t.name || t.id === 'zone') show(); });
  $('#stem-q').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); stems(); });
  document.addEventListener('click', (e) => {
    const s = e.target.closest('[data-stem]'), c = e.target.closest('[data-color]'), b = e.target.closest('[data-buy]');
    if (s) { const v = s.dataset.stem.split('|'), next = Math.max(0, r.stems[v[0]] + B.step * Number(v[1])); if (count() - r.stems[v[0]] + next <= B.maxStems) r.stems[v[0]] = next; stems(); show(); }
    if (c) { color = c.dataset.color; $$('[data-color]').forEach((x) => x.setAttribute('aria-pressed', String(x === c))); stems(); }
    if (e.target.closest('#clear')) { STEMS.forEach((x) => { r.stems[x.id] = 0; }); stems(); show(); }
    if (b && Store.add({ type: 'custom', wrapper: r.wrapper, ribbon: r.ribbon, stems: list(), addOns: r.addOns, note: note.value })) { UI.toast('Your bouquet is in the bag'); UI.open('drawer'); }
  });
  stems(); show();
})();
