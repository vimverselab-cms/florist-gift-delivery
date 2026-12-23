/* app.js: landing page. */
'use strict';
(function () {
  const { $, $$, esc, money } = UI, f = { q: UI.param('q'), occ: OCCASIONS.some((o) => o.id === UI.param('occ')) ? UI.param('occ') : '', flower: '', color: '', price: '', sort: 'popular' }; let shown = 8;
  $('#occ').innerHTML = OCCASIONS.map((o) => '<button type="button" data-occ="' + o.id + '" aria-pressed="false">' + UI.img(o.image, '', 260, 364) + esc(o.label) + '</button>').join('');
  const uniq = (k) => [...new Set(BOUQUETS.flatMap((b) => b[k]))].sort(), opt = (a) => a.map((x) => '<option>' + esc(x) + '</option>').join('');
  $('#f-flower').insertAdjacentHTML('beforeend', opt(uniq('flowers'))); $('#f-color').insertAdjacentHTML('beforeend', uniq('colors').map((c) => '<option value="' + c + '">' + c[0].toUpperCase() + c.slice(1) + '</option>').join(''));
  ['flower', 'color', 'price', 'sort'].forEach((k) => { const v = UI.param(k), s = $('#f-' + k); if (v && Array.from(s.options).some((o) => o.value === v)) { f[k] = v; s.value = v; } }); $('#f-q').value = f.q;
  const inPrice = (p) => !f.price || (f.price === 'low' ? p < 2000 : f.price === 'mid' ? p >= 2000 && p <= 3000 : p > 3000);
  function render(sync) {
    const q = f.q.toLowerCase(), list = BOUQUETS.filter((b) => (!f.occ || b.occasion.includes(f.occ)) && (!f.flower || b.flowers.includes(f.flower)) && (!f.color || b.colors.includes(f.color)) && inPrice(b.sizes[0].price) && (!q || (b.name + ' ' + b.nameBn + ' ' + b.flowers.join(' ') + ' ' + b.colors.join(' ')).toLowerCase().includes(q)));
    list.sort({ popular: (a, b) => b.popular - a.popular, low: (a, b) => a.sizes[0].price - b.sizes[0].price, high: (a, b) => b.sizes[0].price - a.sizes[0].price, new: (a, b) => BOUQUETS.indexOf(b) - BOUQUETS.indexOf(a) }[f.sort]);
    $('#bq').innerHTML = list.slice(0, shown).map(Shop.card).join(''); $('#bq-none').hidden = !!list.length; $('#more').hidden = list.length <= shown;
    const o = OCCASIONS.find((x) => x.id === f.occ); $('#bq-count').textContent = list.length + (list.length === 1 ? ' bouquet' : ' bouquets') + (o ? ' for ' + o.label.toLowerCase() : '');
    $$('[data-occ]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.occ === f.occ)));
    if (sync) { const p = new URLSearchParams(); Object.entries(f).forEach(([k, v]) => v && !(k === 'sort' && v === 'popular') && p.set(k, v)); history.replaceState(null, '', location.pathname + (p.size ? '?' + p : '') + location.hash); }
    UI.icons();
  }
  const set = (k, v) => { f[k] = v; shown = 8; render(true); };
  $('#f-q').addEventListener('input', (e) => set('q', e.target.value.trim())); ['flower', 'color', 'price', 'sort'].forEach((k) => $('#f-' + k).addEventListener('change', (e) => set(k, e.target.value)));
  $('#more').addEventListener('click', () => { shown = 99; render(false); });
  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-occ]'), r = e.target.closest('[data-reset]');
    if (o) { set('occ', f.occ === o.dataset.occ ? '' : o.dataset.occ); $('#bouquets').scrollIntoView({ behavior: UI.reduced() ? 'auto' : 'smooth' }); }
    if (r) { Object.assign(f, { q: '', occ: '', flower: '', color: '', price: '' }); ['q', 'flower', 'color', 'price'].forEach((k) => { $('#f-' + k).value = ''; }); render(true); }
  });
  render(false);
  const demo = { wrapper: 'blush', ribbon: 'wine', stems: [{ id: 'pink-rose', qty: 9 }, { id: 'white-rose', qty: 6 }, { id: 'babys-breath', qty: 3 }, { id: 'eucalyptus', qty: 3 }], addOns: [] };
  $('#teaser-art').innerHTML = Bouquet.draw(demo); $('#teaser-price').textContent = money(Store.describe(Object.assign({ type: 'custom' }, demo)).unit);
  $('#adds').innerHTML = ADDONS.map((a) => '<figure>' + UI.img(a.image, a.name, 420, 420) + '<figcaption><span>' + esc(a.name) + '<br><span class="muted">' + esc(a.note) + '</span></span><strong>' + money(a.price) + '</strong></figcaption></figure>').join('');
  $('#zones').innerHTML = CONFIG.delivery.zones.map((z) => '<div><h3>' + esc(z.label) + '</h3><p class="fee">' + money(z.fee) + '</p><p>' + esc(z.eta) + '. Order before ' + z.cutoff + (z.minDays ? ' the day before.' : '.') + '</p></div>').join('');
  const top = BOUQUETS.find((b) => b.id === 'blush-rose'); $('#hero-price').textContent = money(top.sizes[0].price);
})();
