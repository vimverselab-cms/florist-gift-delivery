/* store.js: the bag, saved people, delivery schedule and shared pieces used by every page. */
'use strict';
/* ---------- delivery rules: pure functions, Dhaka time ---------- */
window.Schedule = (function () {
  const D = CONFIG.delivery, mins = (t) => { const p = t.split(':'); return p[0] * 60 + +p[1]; };
  const now = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Dhaka' }));
  const zone = (id) => D.zones.find((z) => z.id === id) || null;
  const day = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  /* Each slot with ok or a reason, for one zone and one ISO date. */
  function slots(zoneId, iso, at) {
    const z = zone(zoneId), t = at || now(), d = UI.fromIso(iso); if (!z || !d) return [];
    const diff = Math.round((d - day(t)) / 864e5), m = t.getHours() * 60 + t.getMinutes();
    return D.slots.map((s) => {
      let why = '';
      if (diff < 0) why = 'This day has passed'; else if (diff > D.maxDaysAhead) why = 'Too far ahead'; else if (diff < z.minDays) why = 'Not on the same day here';
      else if (diff === z.minDays && z.minDays > 0 && m >= mins(z.cutoff)) why = 'Order before ' + z.cutoff + ' the day before';
      else if (diff === 0 && m >= mins(z.cutoff)) why = 'Same-day orders closed at ' + z.cutoff; else if (diff === 0 && m > mins(s.split('–')[1]) - D.prepHours * 60) why = 'Too late for this time';
      return { slot: s, ok: !why, why };
    });
  }
  function next(zoneId, at) { const t = at || now(); for (let i = 0; i <= D.maxDaysAhead; i++) { const iso = UI.iso(UI.addDays(t, i)), s = slots(zoneId, iso, t).find((x) => x.ok); if (s) return { date: iso, slot: s.slot, today: i === 0 }; } return null; }
  function countdown(at) { const t = at || now(), c = D.zones[0].cutoff, end = day(t); end.setMinutes(mins(c)); const ms = end - t; if (ms <= 0) return null; const s = Math.floor(ms / 1000); return { h: Math.floor(s / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 }; }
  const area = (q) => { const k = q.trim().toLowerCase(); if (k.length < 2) return null; for (const z of D.zones) { const a = z.areas.find((x) => x.toLowerCase().includes(k)); if (a) return { zone: z, area: a }; } return null; };
  return { now, zone, slots, next, countdown, area };
})();
/* ---------- the drawn bouquet: wrapper behind, flowers in the middle, ribbon in front ---------- */
window.Bouquet = (function () {
  const shade = (hex, k) => '#' + [1, 3, 5].map((i) => Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * k))).toString(16).padStart(2, '0')).join('');
  const ring = (n, f) => Array.from({ length: n }, (_, i) => f(i * 360 / n)).join('');
  const el = (rx, ry, cy, a, fill, st) => '<ellipse cx="0" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '" transform="rotate(' + a + ')"' + (st ? ' stroke="' + st + '" stroke-width=".8"' : '') + '/>';
  function head(shape, c) {
    const d = shade(c, .78), l = shade(c, 1.12);
    if (shape === 'rose') return ring(6, (a) => el(9, 10, -9, a, d)) + ring(5, (a) => el(7, 8, -6, a + 30, c, d)) + '<circle r="7" fill="' + l + '"/><path d="M-4 1c0-6 8-6 8 0 0 5-6 5-6 1 0-2 3-2 3 0" fill="none" stroke="' + d + '" stroke-width="1.6"/>';
    if (shape === 'lily') return ring(6, (a) => '<path d="M0 0C-8-8-6-20 0-25 6-20 8-8 0 0" fill="' + c + '" stroke="#C9B99A" stroke-width=".8" transform="rotate(' + a + ')"/>') + ring(5, (a) => '<path d="M0 0V-9" stroke="#A9793B" stroke-width="1.4" transform="rotate(' + (a + 20) + ')"/>');
    if (shape === 'sun') return ring(16, (a) => el(3.6, 10, -16, a, c, d)) + '<circle r="10" fill="#4A2E1A"/><circle r="6" fill="#6B4526"/>';
    if (shape === 'daisy') return ring(14, (a) => el(3.2, 9, -12, a, c, d)) + '<circle r="6" fill="#F7D774"/><circle r="3" fill="#8C5A24"/>';
    if (shape === 'tulip') return '<path d="M-12-6C-12-20-6-22-5-22-2-22 0-16 0-16s2-6 5-6c1 0 7 2 7 16 0 10-5 16-12 16S-12 4-12-6z" fill="' + c + '"/><path d="M0-16c-6 6-6 18 0 26 6-8 6-20 0-26z" fill="' + l + '" stroke="' + d + '" stroke-width=".8"/>';
    if (shape === 'orchid') return ring(5, (a) => el(7, 11, -10, a, c, d)) + '<circle r="4.5" fill="#F4D9F0"/><circle r="2" fill="#E7A72F"/>';
    if (shape === 'spray') return [-22, -13, -4, 5].map((y, i) => '<g transform="translate(' + (i % 2 ? 4 : -4) + ' ' + y + ')">' + ring(5, (a) => el(3.4, 5.5, -4, a, c, d)) + '<circle r="2" fill="#EBD48C"/></g>').join('');
    if (shape === 'cloud') return Array.from({ length: 15 }, (_, i) => { const a = i * 2.4, r = 5.5 * Math.sqrt(i); return '<circle cx="' + (Math.cos(a) * r).toFixed(1) + '" cy="' + (Math.sin(a) * r).toFixed(1) + '" r="3" fill="#fff" stroke="#D5CBBE" stroke-width=".8"/>'; }).join('');
    return '<path d="M0 14V-22" stroke="#5F7A62" stroke-width="1.5"/>' + [-18, -9, 0, 8].map((y, i) => '<ellipse cx="' + (i % 2 ? 7 : -7) + '" cy="' + y + '" rx="7" ry="5" fill="' + (i % 2 ? c : d) + '"/>').join('');
  }
  const icon = (s) => '<svg class="fl" viewBox="-28 -28 56 56" aria-hidden="true">' + head(s.shape, s.hex) + '</svg>';
  function draw(o) {
    const w = (WRAPPERS.find((x) => x.id === o.wrapper) || WRAPPERS[0]).swatch, r = (RIBBONS.find((x) => x.id === o.ribbon) || RIBBONS[0]).swatch, list = [];
    /* Mix the stems so each kind is spread through the dome instead of clumped. */
    const left = o.stems.filter((x) => x.qty > 0).map((x) => ({ s: STEMS.find((y) => y.id === x.id), n: Math.min(x.qty, 60), t: x.qty })); const all = left.reduce((t, x) => t + x.n, 0);
    for (let i = 0; i < all; i++) { left.sort((a, b) => b.n / b.t - a.n / a.t); left[0].n--; list.push(left[0].s); }
    const back = [], front = [], rmax = Math.min(118, 40 + all * 2.3), size = all > 36 ? .92 : all > 18 ? 1.12 : 1.4;
    list.forEach((s, i) => { const a = i * 2.39996, k = Math.sqrt((i + .5) / all) * rmax, tall = s.shape === 'spray' || s.shape === 'leaf'; const x = 200 + Math.cos(a) * k * 1.08, y = 168 + Math.sin(a) * k * .8 - (tall ? 18 : 0); (tall || s.shape === 'cloud' ? back : front).push([y, '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + ((x - 200) / 5).toFixed(0) + ') scale(' + (tall ? size * 1.25 : size) + ')">' + head(s.shape, s.hex) + '</g>']); });
    const paint = (g) => g.sort((a, b) => a[0] - b[0]).map((x) => x[1]).join('');
    return '<svg class="bouquet" viewBox="0 0 400 480" role="img" aria-label="Drawing of the bouquet: ' + (all ? all + ' stems' : 'no stems yet') + '"><path d="M52 150 130 70l70 34 76-40 76 88-92 200H142z" fill="' + shade(w, .84) + '"/>' + ring(7, () => '') + '<g stroke="#5F7A4F" stroke-width="5" stroke-linecap="round"><path d="M178 330 160 456M192 330l-6 134M206 330l6 134M220 330l20 126"/></g>' + (all ? paint(back) + paint(front) : '<text x="200" y="180" text-anchor="middle" font-size="17" fill="' + (w === '#2B2226' ? '#fff' : '#4B1F33') + '">Add stems to begin</text>') +
      '<path d="M52 150c30 50 90 84 148 92l-28 118h-30z" fill="' + w + '"/><path d="M352 152c-30 48-90 82-152 90l28 118h32z" fill="' + shade(w, .93) + '"/><path d="M148 238c30 22 74 24 104 0l-24 122h-56z" fill="' + shade(w, 1.05) + '"/><path d="M146 340h108v24H146z" fill="' + r + '"/><path d="M200 352c-46-34-66-8-54 8 10 12 34 6 54-8zm0 0c46-34 66-8 54 8-10 12-34 6-54-8z" fill="' + r + '" stroke="' + shade(r, .75) + '" stroke-width="2"/><path d="M196 354c-10 30-20 52-36 70l18-4 4 16c12-26 18-50 20-82zm8 0c10 30 20 52 36 70l-18-4-4 16c-12-26-18-50-20-82z" fill="' + shade(r, .9) + '"/><circle cx="200" cy="352" r="9" fill="' + shade(r, .8) + '"/></svg>';
  }
  return { draw, icon };
})();
/* ---------- the bag ---------- */
window.Store = (function () {
  const K = CONFIG.storageKeys, B = CONFIG.builder, subs = [], find = (list, id) => list.find((x) => x.id === id);
  const noteOk = (n) => Array.from(typeof n === 'string' ? n : '').slice(0, B.noteMaxChars).join('');
  function clean(l) {
    if (!l || typeof l !== 'object') return null; const qty = Math.min(20, Math.floor(Number(l.qty))); if (!(qty > 0)) return null;
    const o = { qty, addOns: [...new Set(Array.isArray(l.addOns) ? l.addOns : [])].filter((a) => find(ADDONS, a)).sort(), note: noteOk(l.note) };
    if (l.type === 'custom') {
      const stems = (Array.isArray(l.stems) ? l.stems : []).filter((s) => s && find(STEMS, s.id) && s.qty > 0).map((s) => ({ id: s.id, qty: Math.floor(s.qty) })).sort((a, b) => a.id.localeCompare(b.id)), n = stems.reduce((t, s) => t + s.qty, 0);
      if (n < B.minStems || n > B.maxStems || !find(WRAPPERS, l.wrapper) || !find(RIBBONS, l.ribbon)) return null; Object.assign(o, { type: 'custom', id: 'custom', wrapper: l.wrapper, ribbon: l.ribbon, stems });
    } else { const b = find(BOUQUETS, l.id); if (!b) return null; Object.assign(o, { type: 'ready', id: b.id, size: b.sizes.some((s) => s.key === l.size) ? l.size : 'classic' }); }
    o.key = JSON.stringify([o.id, o.size, o.wrapper, o.ribbon, o.stems, o.addOns, o.note]); return o;
  }
  const load = () => { const out = []; (UI.store.get(K.cart, []) || []).forEach?.((l) => { const x = clean(l); if (!x) return; const same = out.find((o) => o.key === x.key); if (same) same.qty = Math.min(20, same.qty + x.qty); else out.push(x); }); return out; };
  let bag = load(); const tell = () => subs.forEach((f) => f()), save = () => { UI.store.set(K.cart, bag); tell(); };
  addEventListener('storage', (e) => { if (e.key === K.cart) { bag = load(); tell(); } });
  const addOnTotal = (ids) => ids.reduce((t, a) => t + find(ADDONS, a).price, 0);
  function describe(l) {
    const extra = l.addOns.map((a) => find(ADDONS, a).name);
    if (l.type === 'custom') { const n = l.stems.reduce((t, s) => t + s.qty, 0), w = find(WRAPPERS, l.wrapper), r = find(RIBBONS, l.ribbon); return { name: 'Custom bouquet', detail: n + ' stems (' + l.stems.map((s) => find(STEMS, s.id).name.toLowerCase() + ' ×' + s.qty).join(', ') + ') · ' + w.name + ' wrap · ' + r.name, extra, unit: l.stems.reduce((t, s) => t + find(STEMS, s.id).pricePerStem * s.qty, 0) + w.price + r.price + addOnTotal(l.addOns) }; }
    const b = find(BOUQUETS, l.id), s = b.sizes.find((x) => x.key === l.size); return { name: b.name, detail: s.label + ' (' + s.stems + (s.stems === 1 ? ' stem)' : ' stems)'), extra, unit: s.price + addOnTotal(l.addOns), image: b.image };
  }
  const people = () => { const v = UI.store.get(K.recipients, []); return Array.isArray(v) ? v.filter((p) => p && p.phone && p.address).slice(0, 6) : []; };
  return {
    describe, addOnTotal, noteOk, entries: () => bag.map((l) => Object.assign({}, l, describe(l))),
    add(l) { const x = clean(Object.assign({ qty: 1 }, l)); if (!x) return false; const same = bag.find((o) => o.key === x.key); if (same) same.qty = Math.min(20, same.qty + x.qty); else bag.push(x); save(); return true; },
    setQty(key, q) { const l = bag.find((x) => x.key === key); if (!l) return; if (q < 1) bag = bag.filter((x) => x !== l); else l.qty = Math.min(20, q); save(); }, remove(key) { bag = bag.filter((x) => x.key !== key); save(); }, clear() { bag = []; save(); },
    count: () => bag.reduce((t, l) => t + l.qty, 0), subtotal: () => bag.reduce((t, l) => t + describe(l).unit * l.qty, 0), cardFee: () => bag.reduce((t, l) => t + (l.note ? B.cardFee * l.qty : 0), 0),
    people, savePerson(p) { const same = (a) => a.phone === p.phone && a.address.toLowerCase() === p.address.toLowerCase(); UI.store.set(K.recipients, [p].concat(people().filter((a) => !same(a))).slice(0, 6)); }, dropPerson(i) { const l = people(); l.splice(i, 1); UI.store.set(K.recipients, l); },
    toast: UI.toast, onChange(f) { subs.push(f); f(); }
  };
})();
/* ---------- shared UI: cards, drawer, countdown ---------- */
window.Shop = (function () {
  const { $, $$, esc, money, icon } = UI;
  const card = (b) => '<article class="bqc" data-card="' + b.id + '"><a class="arch" href="/bouquet?id=' + b.id + '" tabindex="-1" aria-hidden="true">' + UI.img(b.image, '', 520, 650) + '</a>' + (b.badge ? '<span class="seal">' + esc(b.badge) + '</span>' : '') + '<h3><a href="/bouquet?id=' + b.id + '">' + esc(b.name) + '</a></h3><p class="fl">' + esc(b.flowers.join(', ')) + '</p><div class="sz" role="group" aria-label="Size of ' + esc(b.name) + '">' + b.sizes.map((s, i) => '<button type="button" data-size="' + s.key + '" aria-pressed="' + !i + '">' + s.label + '</button>').join('') + '</div><div class="pr"><strong data-price>' + money(b.sizes[0].price) + '</strong><button type="button" class="btn btn-ghost btn-sm" data-quick="' + b.id + '" aria-label="Add ' + esc(b.name) + ' to bag">Add to bag</button></div></article>';
  const line = (l) => '<li>' + (l.image ? UI.img(l.image, '', 160, 200) : '<div class="mini">' + Bouquet.draw(l) + '</div>') + '<div><h3>' + esc(l.name) + '</h3><p class="muted">' + esc(l.detail) + (l.extra.length ? '. With ' + esc(l.extra.join(', ')).toLowerCase() : '') + '</p>' + (l.note ? '<p class="muted">Card: “' + esc(l.note) + '”</p>' : '') + '<div class="rt"><div class="stepper" role="group" aria-label="Quantity"><button type="button" data-step="-1" data-key="' + esc(l.key) + '" aria-label="One less">' + icon('minus') + '</button><output>' + l.qty + '</output><button type="button" data-step="1" data-key="' + esc(l.key) + '" aria-label="One more">' + icon('plus') + '</button></div><strong>' + money(l.unit * l.qty) + '</strong><button type="button" class="linkish" data-drop="' + esc(l.key) + '">Remove</button></div></div></li>';
  function fly(from) { const img = from && from.closest('[data-card],.pd') && $('img', from.closest('[data-card],.pd')), to = $('[data-open="drawer"]'); if (!img || !to || UI.reduced()) return; const a = img.getBoundingClientRect(), b = to.getBoundingClientRect(), c = document.createElement('img'); c.src = img.currentSrc || img.src; c.className = 'fly'; c.alt = ''; c.style.left = a.left + a.width / 2 - 32 + 'px'; c.style.top = Math.max(60, a.top + a.height / 2 - 32) + 'px'; document.body.append(c); c.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(' + (b.left - a.left - a.width / 2 + 20) + 'px,' + (b.top - Math.max(60, a.top + a.height / 2)) + 'px) scale(.25)', opacity: .3 }], { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)' }).onfinish = () => c.remove(); }
  function added(btn) { fly(btn); if (!btn) return; const t = btn.textContent; btn.textContent = 'Added ✓'; setTimeout(() => { btn.textContent = t; }, 1600); }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-size],[data-quick],[data-step],[data-drop]'); if (!t) return;
    if (t.dataset.size) { const c = t.closest('[data-card]'), b = BOUQUETS.find((x) => x.id === c.dataset.card); $$('[data-size]', c).forEach((x) => x.setAttribute('aria-pressed', String(x === t))); $('[data-price]', c).textContent = money(b.sizes.find((s) => s.key === t.dataset.size).price); }
    else if (t.dataset.quick) { const c = t.closest('[data-card]'); Store.add({ id: t.dataset.quick, size: $('[aria-pressed=true]', c).dataset.size }); added(t); UI.toast('Added to your bag'); }
    else if (t.dataset.step) { const l = Store.entries().find((x) => x.key === t.dataset.key); if (l) Store.setQty(l.key, l.qty + Number(t.dataset.step)); }
    else Store.remove(t.dataset.drop);
  });
  Store.onChange(() => {
    const a = document.activeElement, sel = a && a.dataset.step ? '[data-key="' + CSS.escape(a.dataset.key) + '"][data-step="' + a.dataset.step + '"]' : '', inDrawer = a && a.closest('#drawer');
    const n = Store.count(), list = Store.entries(); $$('[data-bag-count]').forEach((b) => { b.textContent = n; b.hidden = !n; });
    $('#drawer-body').innerHTML = list.length ? '<ul class="lines">' + list.map(line).join('') + '</ul>' : '<div class="empty">' + icon('flower-2') + '<h3>Your bag is empty</h3><p>Pick a bouquet or build one stem by stem.</p></div>';
    $('#drawer-foot').innerHTML = list.length ? '<p style="display:flex;justify-content:space-between;margin-bottom:12px"><span>Subtotal, before delivery</span><strong>' + money(Store.subtotal()) + '</strong></p><a class="btn btn-primary btn-block" href="/checkout">Choose a day and checkout</a>' : '<div class="btn-row"><a class="btn btn-primary" href="/#bouquets" data-close>See bouquets</a><a class="btn btn-ghost" href="/builder">Build one</a></div>';
    UI.icons(); if (sel && inDrawer) { const b = $('#drawer ' + sel); if (b) b.focus(); }
  });
  function tick() { const c = Schedule.countdown(); $$('[data-countdown]').forEach((el) => { el.innerHTML = c ? 'Order within <b>' + c.h + 'h ' + UI.pad(c.m) + 'm ' + UI.pad(c.s) + 's</b> for delivery inside Dhaka today' : 'Same-day orders are closed. Order now for <b>tomorrow</b> inside Dhaka'; }); }
  tick(); setInterval(tick, 1000);
  return { card, line, added };
})();
