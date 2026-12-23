/* note.js: the gift note box with a live card, used on the bouquet and builder pages. */
'use strict';
window.GiftNote = function (root, onChange, start) {
  const max = CONFIG.builder.noteMaxChars, { $, esc } = UI;
  root.innerHTML = '<div class="chips" style="margin-bottom:12px">' + NOTES.map((n, i) => '<button type="button" class="chip" data-note="' + i + '">' + esc(n[0]) + '</button>').join('') + '</div><div class="note-row"><div class="field"><label for="note">Message for the card (optional)</label><textarea class="input" id="note" rows="5" aria-describedby="note-count"></textarea><small id="note-count" aria-live="polite"></small></div><div><p class="card-note" aria-hidden="true"></p></div></div>';
  const box = $('#note', root), show = () => { const n = Array.from(box.value).length; $('.card-note', root).textContent = box.value || 'Your words, written by hand.'; const c = $('#note-count', root); c.textContent = n > max ? (n - max) + ' characters too many. The card holds ' + max + '.' : (max - n) + ' characters left'; c.classList.toggle('over', n > max); onChange && onChange(); };
  box.value = start || ''; box.addEventListener('input', show); root.addEventListener('click', (e) => { const b = e.target.closest('[data-note]'); if (b) { box.value = NOTES[b.dataset.note][1]; show(); box.focus(); } });
  const api = { get value() { return box.value.trim(); }, get ok() { return Array.from(box.value.trim()).length <= max; }, focus: () => box.focus() }; setTimeout(show); return api;
};
