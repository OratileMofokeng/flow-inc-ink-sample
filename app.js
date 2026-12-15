(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(r => setTimeout(r, ms));

/* ---------- contact (checked on their Instagram bio and Google listing, 10 Dec 2026) ---------- */
const WA = '27606184165', PHONE = '060 618 4165', TEL = '+27606184165';
const EMAIL = 'Incorporatedflow@gmail.com', IG = 'flow_inc_ink';
const ADDR = 'Flow Inc Ink, Shop M3a, Boulders Shopping Centre, 1685 Old Pretoria Rd, Halfway House Estate, Midrand';
const MAPS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(ADDR);
const waLink = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const mailLink = (su, body) => `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(su)}${body ? '&body=' + encodeURIComponent(body) : ''}`;
const igLink = `https://ig.me/m/${IG}`;
const ICON = {
  tick: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.2 14c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.2-.2-1.1-1.5-1.1-2.8s.7-2 1-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6c-.2.2-.3.3-.1.6.2.3.8 1.3 1.7 2 1.1 1 2.1 1.3 2.4 1.4.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.7-.1 1.3z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
};

/* ---------- helpers ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function toast(msg) { $$('.toast').forEach(t => t.remove()); const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2700) }
async function copy(text, msg = 'Copied') { try { await navigator.clipboard.writeText(text) } catch (e) { const a = document.createElement('textarea'); a.value = text; document.body.appendChild(a); a.select(); try { document.execCommand('copy') } catch (_) { } a.remove() } if (msg) toast(msg) }
function sheet(html) {
  const s = document.createElement('div'); s.className = 'scrim'; s.setAttribute('role', 'dialog'); s.setAttribute('aria-modal', 'true');
  s.innerHTML = `<div class="glass sheet">${html}</div>`; document.body.appendChild(s);
  const close = () => { s.remove(); document.removeEventListener('keydown', k) };
  const k = e => { if (e.key === 'Escape') close() };
  document.addEventListener('keydown', k);
  s.addEventListener('click', e => { if (e.target === s || e.target.closest('[data-close]')) close() });
  const f = $('a,button', s); f && f.focus(); return { el: s, close };
}
function phoneSheet() {
  const r = sheet(`<h3>Flow Inc Ink</h3><p>${PHONE}</p>
    <a class="btn pri" href="tel:${TEL}">Call now</a>
    <button class="btn ghost" id="cp">Copy number</button>
    <a class="btn ghost" href="${waLink('Hi Flow Inc Ink, I have a question.')}" target="_blank" rel="noopener">WhatsApp instead</a>
    <button class="btn ghost" data-close>Close</button>`);
  $('#cp', r.el).onclick = () => { copy(PHONE.replace(/\s/g, ''), 'Number copied'); r.close() };
}
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) } return h >>> 0 };
const pad = n => String(n).padStart(2, '0');
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MONS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmtDate = d => `${DAYS[d.getDay()]} ${d.getDate()} ${MONS[d.getMonth()]}`;
const keyDate = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const R = n => 'R' + Math.round(n).toLocaleString('en-ZA').replace(/,/g, ' ');
const r50 = n => Math.round(n / 50) * 50;
const range = (lo, hi) => lo === hi ? R(lo) : `${R(lo)} to ${R(hi)}`;
function countTo(el, target) { // animated rand counter
  if (!el) return; const from = +(el.dataset.v || 0); el.dataset.v = target;
  if (REDUCED || from === target) { el.textContent = R(target); return }
  const t0 = performance.now(), d = 600; const step = t => { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3); el.textContent = R(r50(from + (target - from) * e)); if (k < 1) requestAnimationFrame(step); else el.textContent = R(target) }; requestAnimationFrame(step);
}

/* ---------- static wiring ---------- */
['#vMap', '#fMap'].forEach(s => $(s).href = MAPS);
['#vWa', '#fabWa'].forEach(s => $(s).href = waLink('Hi Flow Inc Ink, I would like to book.'));
['#vMail', '#fMail', '#fabMail'].forEach(s => $(s).href = mailLink('Booking enquiry'));
$$('[data-phone]').forEach(b => b.onclick = phoneSheet);
const fab = $('#fab');
$('#fabMain').onclick = () => { const o = fab.classList.toggle('open'); $('#fabMain').setAttribute('aria-expanded', o) };
document.addEventListener('click', e => { if (!fab.contains(e.target)) fab.classList.remove('open') });
document.addEventListener('keydown', e => { if (e.key === 'Escape') fab.classList.remove('open') });

/* intro: once per visit */
const intro = $('#intro');
if (REDUCED || sessionStorage.getItem('fii')) { intro.classList.add('gone'); document.documentElement.classList.add('seen') }
else { sessionStorage.setItem('fii', '1'); setTimeout(() => intro.classList.add('gone'), 2900) }

/* reveal */
function observeReveal(root = document) {
  if (!('IntersectionObserver' in window) || REDUCED) return;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('pre'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv', root).forEach(el => { if (el.getBoundingClientRect().top > innerHeight * .95) { el.classList.add('pre'); io.observe(el) } });
}
/* glass highlight follows the pointer (dark ground only) */
document.addEventListener('pointermove', e => { const g = e.target.closest && e.target.closest('.glass.hl'); if (!g) return; const r = g.getBoundingClientRect(); g.style.setProperty('--mx', (e.clientX - r.left) + 'px'); g.style.setProperty('--my', (e.clientY - r.top) + 'px') }, { passive: true });
/* book pill */
const bp = $('#bookpill');
addEventListener('scroll', () => { const b = $('#book').getBoundingClientRect(); bp.classList.toggle('show', scrollY > innerHeight * .8 && !(b.top < innerHeight * .5 && b.bottom > innerHeight * .3)) }, { passive: true });
$$('[data-book]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); goBook() }));
function goBook() { $('#book .book-grid').scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' }) }

/* ---------- hero ink flow: white ink in dark water, drag to draw ---------- */
(function flow() {
  const c = $('#flow'), ctx = c.getContext('2d'); let W, H, dpr, parts = [], run = true, vis = true, t = 0;
  const N = innerWidth < 700 ? 60 : 120;
  function size() { dpr = Math.min(devicePixelRatio || 1, 1.5); const r = c.getBoundingClientRect(); W = r.width; H = r.height; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H) }
  const ang = (x, y) => Math.sin(x * .0038 + t * .00016) * 2.1 + Math.cos(y * .0047 - t * .00012) * 2.1 + Math.sin((x + y) * .0021 + t * .0001) * 1.4;
  const spawn = (x, y, hot) => ({ x: x ?? Math.random() * W, y: y ?? Math.random() * H, life: hot ? 160 + Math.random() * 90 : 220 + Math.random() * 320, w: hot ? 2.2 : .5 + Math.random() * 1.3, a: hot ? .9 : .16 + Math.random() * .3, sp: hot ? 2.1 : .7 + Math.random() * 1.1 });
  function init() { size(); parts = Array.from({ length: N }, () => spawn()) }
  function step() {
    requestAnimationFrame(step); if (!run || !vis) return; t += 16;
    ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = 'rgba(0,0,0,.05)'; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round';
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i], a = ang(p.x, p.y), nx = p.x + Math.cos(a) * p.sp, ny = p.y + Math.sin(a) * p.sp;
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(nx, ny); ctx.globalAlpha = p.a; ctx.lineWidth = p.w; ctx.stroke();
      p.x = nx; p.y = ny; if (--p.life <= 0 || p.x < -20 || p.x > W + 20 || p.y < -20 || p.y > H + 20) parts[i] = spawn()
    }
    ctx.globalAlpha = 1;
  }
  function still() { size(); ctx.strokeStyle = '#fff'; for (let k = 0; k < 24; k++) { const p = spawn(); ctx.beginPath(); ctx.moveTo(p.x, p.y); for (let i = 0; i < 240; i++) { const a = ang(p.x, p.y); p.x += Math.cos(a) * 1.4; p.y += Math.sin(a) * 1.4; ctx.lineTo(p.x, p.y) } ctx.globalAlpha = .12; ctx.lineWidth = p.w; ctx.stroke() } ctx.globalAlpha = 1 }
  if (REDUCED) { still(); addEventListener('resize', still); return }
  init();
  const drop = e => { const r = c.getBoundingClientRect(); for (let i = 0; i < 3; i++) { if (parts.length > N + 90) parts.shift(); parts.push(spawn(e.clientX - r.left + (Math.random() - .5) * 8, e.clientY - r.top + (Math.random() - .5) * 8, true)) } };
  const hero = $('#hero'); let down = false;
  hero.addEventListener('pointermove', e => { if ((e.pointerType === 'mouse' || down) && !e.target.closest('.deckwrap')) drop(e) });
  hero.addEventListener('pointerdown', e => { if (!e.target.closest('a,button,.deckwrap')) down = true });
  addEventListener('pointerup', () => down = false);
  new IntersectionObserver(es => { vis = es[0].isIntersecting }).observe(hero);
  document.addEventListener('visibilitychange', () => run = !document.hidden);
  addEventListener('resize', () => { clearTimeout(c._r); c._r = setTimeout(init, 200) });
  setInterval(() => { if (vis && run) parts.push(spawn(Math.random() * W, Math.random() * H, true)) }, 1600);
  requestAnimationFrame(step);
})();

/* ======================================================================
   PHOTOS (all from @flow_inc_ink on Instagram)
   ====================================================================== */
const PHOTOS = [
  { k: 'hand-sleeve', cat: 'tattoo', t: 'Hand and sleeve' },
  { k: 'koi-fineline', cat: 'tattoo', t: 'Koi, fine line' },
  { k: 'curated-ear', cat: 'piercing', t: 'Curated ear' },
  { k: 'foot-floral', cat: 'tattoo', t: 'Floral foot piece' },
  { k: 'bird-thigh', cat: 'tattoo', t: 'Bird and roses' },
  { k: 'labret', cat: 'piercing', t: 'Labret' },
  { k: 'forearm-piece', cat: 'tattoo', t: 'Forearm piece' },
  { k: 'hip-floral', cat: 'tattoo', t: 'Floral hip piece' },
  { k: 'at-work', cat: 'studio', t: 'In the chair' },
  { k: 'studio', cat: 'studio', t: 'The studio' }
];
const src = k => `photos/${k}.jpg`;

/* ---------- lightbox with zoom: wheel, pinch, double-tap, drag, swipe, buttons, keys ---------- */
function lightbox(list, start) {
  let i = start, s = 1, x = 0, y = 0;
  const el = document.createElement('div'); el.className = 'lb'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
  el.innerHTML = `<div class="lb-top"><span class="mono" id="lbc"></span><button id="lbx" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
   <div class="lb-stage" id="lbs"><img id="lbi" alt=""><button class="side l" id="lbp" aria-label="Previous"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg></button><button class="side r" id="lbn" aria-label="Next"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg></button></div>
   <div class="lb-bot"><span id="lbt" style="font-size:.9rem"></span><div class="zoom"><button id="zo" aria-label="Zoom out">&minus;</button><span id="zp">100%</span><button id="zi" aria-label="Zoom in">+</button></div></div>`;
  document.body.appendChild(el); document.body.style.overflow = 'hidden';
  const img = $('#lbi', el), stage = $('#lbs', el);
  const apply = () => { img.style.transform = `translate(${x}px,${y}px) scale(${s})`; img.classList.toggle('z', s > 1); $('#zp', el).textContent = Math.round(s * 100) + '%' };
  const zoom = (ns) => { s = Math.min(4, Math.max(1, ns)); if (s === 1) { x = 0; y = 0 } apply() };
  const show = () => { const p = list[i]; img.src = src(p.k); img.alt = p.t; $('#lbt', el).textContent = p.t + ' · @flow_inc_ink'; $('#lbc', el).textContent = `${i + 1} / ${list.length}`; s = 1; x = 0; y = 0; apply() };
  const go = d => { i = (i + d + list.length) % list.length; show() };
  const close = () => { el.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', key) };
  const key = e => { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1); else if (e.key === '+' || e.key === '=') zoom(s * 1.25); else if (e.key === '-') zoom(s / 1.25); else if (e.key === '0') zoom(1) };
  document.addEventListener('keydown', key);
  $('#lbx', el).onclick = close; $('#lbp', el).onclick = () => go(-1); $('#lbn', el).onclick = () => go(1);
  $('#zi', el).onclick = () => zoom(s * 1.25); $('#zo', el).onclick = () => zoom(s / 1.25); $('#zp', el).onclick = () => zoom(1);
  stage.addEventListener('wheel', e => { e.preventDefault(); zoom(s * (e.deltaY < 0 ? 1.15 : 1 / 1.15)) }, { passive: false });
  img.addEventListener('dblclick', () => zoom(s > 1 ? 1 : 2.5));
  const pts = new Map(); let start0 = null, pinch0 = null, lastTap = 0;
  stage.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; stage.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); img.classList.add('nt');
    if (pts.size === 1) { start0 = { x: e.clientX, y: e.clientY, ox: x, oy: y }; if (e.pointerType !== 'mouse' && Date.now() - lastTap < 280) zoom(s > 1 ? 1 : 2.5); lastTap = Date.now() }
    if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch0 = { d: Math.hypot(a.x - b.x, a.y - b.y), s } } });
  stage.addEventListener('pointermove', e => { if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2 && pinch0) { const [a, b] = [...pts.values()]; s = Math.min(4, Math.max(1, pinch0.s * Math.hypot(a.x - b.x, a.y - b.y) / pinch0.d)); apply() }
    else if (pts.size === 1 && start0) { const dx = e.clientX - start0.x, dy = e.clientY - start0.y; if (s > 1) { x = start0.ox + dx; y = start0.oy + dy } else { x = dx; y = 0 } apply() } });
  const up = e => { if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId); img.classList.remove('nt');
    if (pts.size < 2) pinch0 = null;
    if (pts.size === 0 && start0) { const dx = e.clientX - start0.x; if (s === 1) { if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1); else { x = 0; apply() } } start0 = null } };
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
  show(); $('#lbx', el).focus();
}
$$('[data-lb]').forEach(im => im.addEventListener('click', () => lightbox(PHOTOS, PHOTOS.findIndex(p => p.k === im.dataset.lb))));

/* ---------- hero deck: swipe through their work ---------- */
(function deck() {
  const box = $('#deck'); const list = PHOTOS.filter(p => p.k !== 'studio'); let order = list.map((_, i) => i), busy = false, lastUser = 0;
  list.forEach((p, i) => { const c = document.createElement('div'); c.className = 'card'; c.dataset.i = i; c.innerHTML = `<img src="${src(p.k)}" alt="${esc(p.t)}" ${i > 2 ? 'loading="lazy"' : ''}><div class="cap"><b>${esc(p.t)}</b><span class="mono">@flow_inc_ink</span></div>`; box.appendChild(c) });
  const cards = $$('.card', box);
  // cards past the 4th sit exactly behind the 4th, so nothing is parked off to the side
  const pose = k => { const d = Math.min(k, 3); return `translate3d(${d * 16}px,${d * -10}px,0) rotate(${d * 4.5 - (d ? 2 : 0)}deg) scale(${1 - d * .05})` };
  function layout() { order.forEach((ci, k) => { const c = cards[ci]; c.style.zIndex = 50 - k; c.style.opacity = 1; c.style.filter = k ? `brightness(${1 - Math.min(k, 3) * .14})` : ''; c.style.transform = pose(k); c.setAttribute('aria-hidden', k ? 'true' : 'false') }) }
  // top card swings out to the side, then tucks in underneath and slides to the back of the stack
  function next(dir = 1) {
    if (busy) return; busy = true; const top = cards[order[0]];
    if (REDUCED) { order.push(order.shift()); layout(); busy = false; return }
    top.style.transition = 'transform .38s cubic-bezier(.2,.7,.3,1)';
    top.style.transform = `translate3d(${dir * 72}%, -4%, 0) rotate(${dir * 16}deg) scale(.96)`;
    setTimeout(() => {
      order.push(order.shift()); top.style.zIndex = 0; // drop behind everything while it is still out to the side
      top.style.transition = 'transform .6s cubic-bezier(.3,1.25,.4,1), filter .6s';
      layout(); top.style.zIndex = 0;
      setTimeout(() => { top.style.transition = ''; layout(); busy = false }, 620);
    }, 380);
  }
  layout();
  let st = null;
  box.addEventListener('pointerdown', e => { const c = e.target.closest('.card'); if (!c || +c.dataset.i !== order[0] || busy) return; box.setPointerCapture(e.pointerId); st = { x: e.clientX, y: e.clientY, t: Date.now(), c }; c.classList.add('drag'); lastUser = Date.now() });
  box.addEventListener('pointermove', e => { if (!st) return; const dx = e.clientX - st.x, dy = e.clientY - st.y; st.c.style.transform = `translate3d(${dx}px,${dy * .3}px,0) rotate(${dx * .06}deg)` });
  const end = e => { if (!st) return; const dx = e.clientX - st.x, dy = e.clientY - st.y, v = Math.abs(dx) / Math.max(1, Date.now() - st.t); st.c.classList.remove('drag');
    if (Math.abs(dx) < 6 && Math.abs(dy) < 6) { layout(); const p = list[+st.c.dataset.i]; lightbox(PHOTOS, PHOTOS.findIndex(q => q.k === p.k)) }
    else if (Math.abs(dx) > 90 || v > .6) { st.c.style.transition = 'none'; next(dx < 0 ? -1 : 1) } else layout(); st = null };
  box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
  box.tabIndex = 0; box.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); next(1) } if (e.key === 'Enter') { const p = list[order[0]]; lightbox(PHOTOS, PHOTOS.findIndex(q => q.k === p.k)) } });
  if (!REDUCED) { let vis = true; new IntersectionObserver(es => vis = es[0].isIntersecting).observe(box); setInterval(() => { if (vis && !document.hidden && Date.now() - lastUser > 7000 && !st) next(1) }, 4200) }
})();

/* marquee */
(function () { const w = ['Fine line', 'Florals', 'Script', 'Blackwork', 'Curated ears', 'Labrets', 'Dermals', 'Tongue', 'Belly', 'Walk-ins welcome', 'Boulders Mall']; const h = w.map(x => `<span>${x}</span>`).join(''); $('#mq').innerHTML = h + h })();

/* ---------- gallery strip ---------- */
(function gallery() {
  const strip = $('#strip');
  strip.innerHTML = PHOTOS.map((p, i) => `<button class="shot" data-i="${i}" data-cat="${p.cat}"><img src="${src(p.k)}" alt="${esc(p.t)}" loading="lazy"><span class="lab">${esc(p.t)}</span></button>`).join('');
  let moved = false;
  $$('.shot', strip).forEach(b => b.onclick = () => { if (moved) return; const vis = PHOTOS.filter(p => cur === 'all' || p.cat === cur); lightbox(vis, vis.indexOf(PHOTOS[+b.dataset.i])) });
  let cur = 'all';
  $$('#filters button').forEach(b => b.onclick = () => { cur = b.dataset.f; $$('#filters button').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.shot', strip).forEach(s => s.classList.toggle('hide', cur !== 'all' && s.dataset.cat !== cur)); strip.scrollTo({ left: 0, behavior: 'smooth' }) });
  const by = d => strip.scrollBy({ left: d * Math.min(640, strip.clientWidth * .8), behavior: 'smooth' });
  $('#sPrev').onclick = () => by(-1); $('#sNext').onclick = () => by(1);
  // mouse drag to scroll
  let sx = null, sl = 0;
  strip.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; sx = e.clientX; sl = strip.scrollLeft; moved = false });
  addEventListener('pointermove', e => { if (sx === null) return; const d = e.clientX - sx; if (Math.abs(d) > 5) { moved = true; strip.style.scrollSnapType = 'none'; strip.scrollLeft = sl - d } });
  addEventListener('pointerup', () => { if (sx === null) return; sx = null; strip.style.scrollSnapType = ''; setTimeout(() => moved = false, 50) });
})();

/* ======================================================================
   SKIN TONES (shared by the body, ear and face)
   ====================================================================== */
const SKINS = { deep: ['Deep', '#5a3a28', '#7a5139', '#3d2619', '#1c110b'], brown: ['Brown', '#8a5a3c', '#ad7a55', '#633f29', '#2b1a11'], medium: ['Medium', '#c08a64', '#dcab84', '#946446', '#47291a'], light: ['Light', '#e9c3a6', '#f7dcc6', '#c99b7f', '#6a4433'] };
let skin = 'brown';
function setSkin(k) { skin = k; const v = SKINS[k]; [1, 2, 3, 4].forEach(n => document.documentElement.style.setProperty('--sk' + n, v[n])); $$('.skins button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === k)) }
$$('.skins').forEach(box => box.innerHTML = Object.entries(SKINS).map(([k, v]) => `<button data-s="${k}" style="background:${v[1]}" aria-label="${v[0]} skin tone" title="${v[0]}"></button>`).join(''));
$$('.skins button').forEach(b => b.onclick = () => setSkin(b.dataset.s));

/* shared sculpt lighting: darkens lower-right inner edges, lifts upper-left ones */
function sculptFilter(id, sd) {
  return `<filter id="${id}" x="-15%" y="-10%" width="130%" height="120%" color-interpolation-filters="sRGB">
  <feGaussianBlur in="SourceAlpha" stdDeviation="${sd}" result="b"/>
  <feOffset in="b" dx="${-sd * .9}" dy="${-sd * .6}" result="bs"/><feComposite in="SourceAlpha" in2="bs" operator="arithmetic" k2="1" k3="-1" result="se"/>
  <feOffset in="b" dx="${sd * .8}" dy="${sd * .7}" result="bh"/><feComposite in="SourceAlpha" in2="bh" operator="arithmetic" k2="1" k3="-1" result="he"/>
  <feFlood style="flood-color:var(--sk4)" flood-opacity=".6"/><feComposite in2="se" operator="in" result="sh"/>
  <feFlood flood-color="#fff" flood-opacity=".3"/><feComposite in2="he" operator="in" result="hi"/>
  <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="sh"/><feMergeNode in="hi"/></feMerge></filter>`;
}

/* ======================================================================
   TATTOO PLANNER (multiple pieces)
   ====================================================================== */
const RATE = 900, MIN_FEE = 600; // example rates: typical Johannesburg studio pricing
const SIZES = [
  { k: 'tiny', n: 'Tiny', cm: 3, base: 30, d: 'up to 3 cm' },
  { k: 'small', n: 'Small', cm: 7, base: 60, d: 'about 5 to 8 cm' },
  { k: 'medium', n: 'Medium', cm: 13, base: 120, d: 'about 10 to 15 cm' },
  { k: 'large', n: 'Large', cm: 22, base: 240, d: 'about 20 to 25 cm' },
  { k: 'xl', n: 'Extra large', cm: 34, base: 420, d: 'sleeve or panel size' }
];
const STYLES = [
  { k: 'fine', n: 'Fine line', m: 1 }, { k: 'black', n: 'Blackwork', m: 1.1 }, { k: 'script', n: 'Script', m: .8 }, { k: 'floral', n: 'Floral', m: 1.15 },
  { k: 'real', n: 'Realism', m: 1.8 }, { k: 'geo', n: 'Geometric', m: 1.4 }, { k: 'color', n: 'Colour', m: 1.4 }, { k: 'unsure', n: 'Not sure yet', m: 1.1 }
];
const DETAILS = [{ k: 'simple', n: 'Simple', m: .8 }, { k: 'std', n: 'Standard', m: 1 }, { k: 'rich', n: 'Detailed', m: 1.35 }];
const AREAS = {
  neck: { n: 'Neck', m: 1.15 }, chest: { n: 'Chest', m: 1 }, shoulder: { n: 'Shoulder', m: 1 }, upperarm: { n: 'Upper arm', m: 1 }, forearm: { n: 'Forearm', m: 1 },
  wrist: { n: 'Wrist', m: 1.1 }, hand: { n: 'Hand', m: 1.2 }, ribs: { n: 'Ribs', m: 1.25 }, stomach: { n: 'Stomach', m: 1.05 }, hip: { n: 'Hip', m: 1.05 }, thigh: { n: 'Thigh', m: 1 },
  knee: { n: 'Knee', m: 1.15 }, shin: { n: 'Shin', m: 1.05 }, ankle: { n: 'Ankle', m: 1.15 }, foot: { n: 'Foot', m: 1.2 },
  nape: { n: 'Back of neck', m: 1.1 }, blade: { n: 'Shoulder blade', m: 1 }, upperback: { n: 'Upper back', m: 1 }, spine: { n: 'Spine', m: 1.2 }, lowerback: { n: 'Lower back', m: 1.05 },
  bupperarm: { n: 'Back of upper arm', m: 1 }, bforearm: { n: 'Back of forearm', m: 1 }, bthigh: { n: 'Back of thigh', m: 1 }, calf: { n: 'Calf', m: 1 }, bankle: { n: 'Ankle', m: 1.15 }, heel: { n: 'Heel', m: 1.2 }
};
const HS = {
  front: [['neck', 150, 94], ['chest', 150, 140], ['shoulder', 100, 114, 1], ['upperarm', 86, 166, 1], ['forearm', 66, 245, 1], ['wrist', 56, 290, 1], ['hand', 49, 324, 1], ['ribs', 115, 200, 1], ['stomach', 150, 240], ['hip', 112, 300, 1], ['thigh', 125, 362, 1], ['knee', 126, 430, 1], ['shin', 125, 480, 1], ['ankle', 127, 522, 1], ['foot', 120, 549, 1]],
  back: [['nape', 150, 94], ['upperback', 150, 124], ['blade', 122, 150, 1], ['spine', 150, 196], ['lowerback', 150, 262], ['bupperarm', 86, 166, 1], ['bforearm', 66, 245, 1], ['bthigh', 125, 368, 1], ['calf', 125, 478, 1], ['bankle', 127, 522, 1], ['heel', 120, 549, 1]]
};
const T = { view: 'front', pieces: [], act: null, refs: [], seq: 0, size: 'small', style: 'fine', detail: 'std' };
const fmtDur = m => { if (m < 60) return Math.round(m / 5) * 5 + ' min'; const h = Math.round(m / 30) / 2; return (h % 1 ? h.toFixed(1) : h) + (h === 1 ? ' hr' : ' hrs') };
const pieceLabel = p => { const a = AREAS[p.area].n; return (p.side ? p.side[0].toUpperCase() + p.side.slice(1) + ' ' + a.toLowerCase() : a) };
const actP = () => T.pieces.find(p => p.id === T.act);
function pieceMins(p) { const s = SIZES.find(x => x.k === p.size), st = STYLES.find(x => x.k === p.style), d = DETAILS.find(x => x.k === p.detail); return s.base * st.m * d.m * AREAS[p.area].m }
function estimate() {
  const list = T.pieces.length ? T.pieces : [{ area: 'forearm', size: T.size, style: T.style, detail: T.detail }];
  const base = list.reduce((a, p) => a + pieceMins(p), 0);
  const lo = Math.max(30, Math.round(base * .85 / 15) * 15), hi = Math.max(lo + 15, Math.round(base * 1.3 / 15) * 15);
  const sessions = Math.max(1, Math.ceil(hi / 300));
  const plo = Math.max(MIN_FEE, r50(lo / 60 * RATE)), phi = Math.max(plo + 100, r50(hi / 60 * RATE));
  let tag, title, txt;
  if (hi <= 75) { tag = 'Quick chat'; title = 'A WhatsApp chat is enough'; txt = 'Small tattoos are welcome as walk-ins, or book to hold your spot. Send your idea and a photo of the spot. The artist confirms the details before the day.' }
  else if (hi <= 200) { tag = 'Short consult'; title = 'A short consult is a good idea'; txt = 'A quick consult locks the design, placement and size before your full session.' }
  else { tag = 'Full consult'; title = 'Start with an in-person consult'; txt = 'This much work usually runs over more than one session. The artist maps it out with you first.' }
  return { lo, hi, sessions, plo, phi, tag, title, txt, mid: (lo + hi) / 2 };
}
function tattooBrief() {
  if (!T.pieces.length) return null; const e = estimate();
  const parts = T.pieces.map((p, i) => `${T.pieces.length > 1 ? (i + 1) + '. ' : ''}${pieceLabel(p)}, ${SIZES.find(x => x.k === p.size).n.toLowerCase()} (${SIZES.find(x => x.k === p.size).d}), ${STYLES.find(x => x.k === p.style).n.toLowerCase()}, ${DETAILS.find(x => x.k === p.detail).n.toLowerCase()} detail`);
  return parts.join('; ') + `. Estimate ${fmtDur(e.lo)} to ${fmtDur(e.hi)}${e.sessions > 1 ? ' over about ' + e.sessions + ' sessions' : ''}, around ${range(e.plo, e.phi)}.`;
}

/* body: smooth anatomical silhouette from a mirrored half outline */
const HALF = [[150, 14], [136, 17], [126, 28], [122, 44], [124, 60], [130, 72], [138, 80], [140, 90], [137, 99], [124, 103], [106, 107], [94, 114], [86, 127], [82, 146], [78, 168], [74, 190], [70, 207], [64, 231], [58, 258], [54, 281], [51, 294], [45, 304], [40, 318], [38, 333], [42, 346], [50, 351], [57, 343], [61, 327], [63, 312], [65, 299], [67, 287], [73, 262], [80, 235], [86, 212], [92, 190], [96, 168], [100, 151], [104, 146], [106, 160], [104, 181], [106, 205], [110, 228], [110, 250], [106, 272], [102, 296], [100, 318], [102, 346], [106, 376], [110, 405], [113, 426], [111, 446], [110, 470], [114, 495], [118, 515], [120, 528], [114, 540], [106, 550], [108, 558], [124, 561], [137, 557], [139, 545], [137, 530], [138, 510], [140, 480], [140, 452], [140, 430], [142, 400], [146, 360], [148, 332]];
const SIL = (() => {
  const right = HALF.slice(1).reverse().map(([x, y]) => [300 - x, y]); const pts = [...HALF, [150, 326], ...right]; const n = pts.length; const f = v => Math.round(v * 10) / 10;
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < n; i++) { const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n]; d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${p2[0]} ${p2[1]}` }
  return d + 'Z';
})();
const mirrorD = d => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => `${300 - +x} ${y}`);
function bodySVG(view) {
  const pair = d => d + ' ' + mirrorD(d);
  const front = [pair('M121 106C130 112 140 112 147 108'), pair('M141 84C143 92 145 100 147 106'), pair('M108 158C118 170 134 172 147 164'), pair('M98 116C92 128 92 140 98 150'), 'M150 112V140', 'M150 178V246',
    pair('M128 196C134 198 142 198 147 196'), pair('M128 220C134 222 142 222 147 220'), pair('M117 268C126 290 136 304 147 318'), pair('M76 200C72 206 72 212 74 216'),
    pair('M120 424C124 418 132 418 136 424'), pair('M121 438C125 444 131 444 135 438'), pair('M117 452C114 470 115 490 118 504')];
  const back = ['M150 102V300', pair('M114 124C110 140 114 160 126 172C136 166 142 152 142 136'), pair('M98 116C92 128 92 140 98 150'), pair('M126 240C132 250 140 252 147 248'),
    pair('M138 288C140 291 142 292 144 291'), 'M150 306V324', pair('M110 318C120 330 136 332 148 326'), pair('M118 430C124 436 132 436 138 430'),
    pair('M112 452C110 472 114 492 122 502'), pair('M136 456C140 474 138 492 130 502'), pair('M70 206C66 210 66 214 68 218')];
  const lines = (view === 'front' ? front : back).join(' ');
  const navel = view === 'front' ? `<ellipse cx="150" cy="258" rx="2.6" ry="3.4" style="fill:var(--sk4)" fill-opacity=".55"/>` : '';
  return `<svg viewBox="0 0 300 570" aria-hidden="true"><defs>
    <linearGradient id="bSkin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sk2)"/><stop offset=".45" style="stop-color:var(--sk1)"/><stop offset="1" style="stop-color:var(--sk3)"/></linearGradient>
    <radialGradient id="bKey" cx="36%" cy="20%" r="60%"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <linearGradient id="bRim" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".12" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <radialGradient id="bFloor"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    <clipPath id="bClip"><path d="${SIL}"/></clipPath>${sculptFilter('bSculpt', 7)}
    <filter id="bSoft"><feGaussianBlur stdDeviation=".9"/></filter>
    <filter id="bDrop" x="-20%" y="-10%" width="140%" height="125%"><feDropShadow dx="6" dy="12" stdDeviation="12" flood-color="#000" flood-opacity=".55"/></filter></defs>
  <ellipse cx="150" cy="563" rx="78" ry="9" fill="url(#bFloor)"/>
  <g filter="url(#bDrop)"><path d="${SIL}" fill="url(#bSkin)" filter="url(#bSculpt)"/></g>
  <g clip-path="url(#bClip)"><rect width="300" height="570" fill="url(#bKey)"/><rect width="300" height="570" fill="url(#bRim)"/>
    <g fill="none" stroke-linecap="round" filter="url(#bSoft)"><path d="${lines}" style="stroke:var(--sk4)" stroke-opacity=".42" stroke-width="2.2"/><path d="${lines}" stroke="#fff" stroke-opacity=".2" stroke-width="1.6" transform="translate(1.2 1.4)"/></g>${navel}</g>
  <path d="${SIL}" fill="none" style="stroke:var(--sk4)" stroke-opacity=".4" stroke-width="1"/></svg>`;
}
function buildFig() {
  const wrap = $('#figwrap'); wrap.innerHTML = `<div class="fig" id="fig">${bodySVG(T.view)}</div>`;
  HS[T.view].forEach(([k, x, y, pair]) => {
    const mk = xx => {
      const b = document.createElement('button'); b.className = 'hs'; b.style.left = (xx / 300 * 100) + '%'; b.style.top = (y / 570 * 100) + '%';
      const left = xx < 150; const side = pair ? (T.view === 'front' ? (left ? 'right' : 'left') : (left ? 'left' : 'right')) : null; // front: viewer-left is the person's right
      b.dataset.k = k; b.dataset.side = side || '';
      const nm = (side ? side[0].toUpperCase() + side.slice(1) + ' ' + AREAS[k].n.toLowerCase() : AREAS[k].n);
      b.setAttribute('aria-label', nm); b.innerHTML = `<span class="num"></span><span class="tip">${nm}</span>`;
      b.onclick = () => tapSpot(k, side, xx, y); wrap.appendChild(b)
    };
    mk(x); if (pair) mk(300 - x);
  });
  paintFig();
}
function tapSpot(area, side, x, y) {
  const ex = T.pieces.find(p => p.view === T.view && p.area === area && (p.side || null) === (side || null));
  if (ex) { if (T.act === ex.id) { removePiece(ex.id); return } T.act = ex.id }
  else { const a = actP() || T; const p = { id: ++T.seq, view: T.view, area, side, x, y, size: a.size, style: a.style, detail: a.detail }; T.pieces.push(p); T.act = p.id }
  refresh();
}
function removePiece(id) { T.pieces = T.pieces.filter(p => p.id !== id); if (T.act === id) T.act = T.pieces.length ? T.pieces[T.pieces.length - 1].id : null; refresh() }
function paintFig() {
  const wrap = $('#figwrap'); $$('.ring', wrap).forEach(r => r.remove()); const pw = wrap.clientWidth / 300;
  $$('.hs', wrap).forEach(b => {
    const idx = T.pieces.findIndex(p => p.view === T.view && p.area === b.dataset.k && (p.side || '') === b.dataset.side);
    b.classList.toggle('on', idx > -1); b.classList.toggle('act', idx > -1 && T.pieces[idx].id === T.act);
    b.setAttribute('aria-pressed', idx > -1); $('.num', b).textContent = idx > -1 ? idx + 1 : '';
    if (idx > -1) { const p = T.pieces[idx]; const s = SIZES.find(x => x.k === p.size); const d = Math.min(s.cm * 3.2, 120) * pw; const r = document.createElement('div'); r.className = 'ring' + (p.id === T.act ? '' : ' dim'); r.style.left = b.style.left; r.style.top = b.style.top; r.style.width = r.style.height = d + 'px'; if (p.id === T.act) r.innerHTML = `<b>${s.cm} cm</b>`; wrap.insertBefore(r, wrap.firstChild.nextSibling) }
  });
  const other = T.pieces.filter(p => p.view !== T.view).length;
  $('#figcap').textContent = T.pieces.length ? `${T.pieces.length} piece${T.pieces.length > 1 ? 's' : ''} planned${other ? `, ${other} on the ${T.view === 'front' ? 'back' : 'front'}` : ''}. Tap a numbered point again to remove it.` : 'Tap the glowing points. Pick as many as you like.';
}
function pills(id, arr, key, fmt) {
  const a = actP() || T; const box = $(id);
  box.innerHTML = arr.map(o => `<button class="pill" aria-pressed="${a[key] === o.k}" data-k="${o.k}">${o.n}${fmt ? `<small>${fmt(o)}</small>` : ''}</button>`).join('');
  $$('.pill', box).forEach(b => b.onclick = () => { (actP() || T)[key] = b.dataset.k; T[key] = b.dataset.k; refresh() });
}
function paintPieces() {
  $('#pcount').textContent = T.pieces.length ? T.pieces.length + ' planned' : 'none yet';
  $('#pieces').innerHTML = T.pieces.length ? T.pieces.map((p, i) => `<span class="piece" role="button" tabindex="0" aria-pressed="${p.id === T.act}" data-id="${p.id}"><i>${i + 1}</i>${esc(pieceLabel(p))}<button class="x" aria-label="Remove ${esc(pieceLabel(p))}" data-x="${p.id}">&times;</button></span>`).join('') : '<span style="color:var(--mut);font-size:.9rem;align-self:center">Tap a point on the body to add your first piece.</span>';
  $$('#pieces .piece').forEach(el => { const sel = () => { const p = T.pieces.find(q => q.id == el.dataset.id); T.act = p.id; if (p.view !== T.view) switchView(p.view); else refresh() }; el.onclick = e => { if (!e.target.closest('.x')) sel() }; el.onkeydown = e => { if (e.key === 'Enter') sel() } });
  $$('#pieces .x').forEach(b => b.onclick = () => removePiece(+b.dataset.x));
}
function paintResult() {
  const e = estimate(); const pct = Math.min(100, e.hi / 600 * 100); const has = T.pieces.length > 0;
  $('#result').innerHTML = `<div class="row2"><div><p class="k">Estimated time</p><div class="big">${fmtDur(e.lo)} <small>to</small> ${fmtDur(e.hi)}</div></div>
    <div><p class="k">Estimated price</p><div class="big"><span id="pLo">${R(e.plo)}</span> <small>to</small> <span id="pHi">${R(e.phi)}</span></div></div></div>
   <div class="bar"><i style="width:${pct}%"></i></div>
   <div class="sugg"><span class="tag">${e.tag}</span><div><b>${e.title}</b><p>${e.txt}</p></div></div>
   <button class="btn ink" id="useT" ${has ? '' : 'disabled'}>${has ? `Book ${T.pieces.length > 1 ? 'these ' + T.pieces.length + ' pieces' : 'this piece'}` : 'Pick a spot to book'} ${ICON.arrow}</button>
   <p class="fine">Example tattoo rates (${R(RATE)} an hour, ${R(MIN_FEE)} minimum) for this demo. The artist confirms the price, time and design with you.</p>`;
  $('#useT').onclick = () => { addType('tattoo'); if (!B.svc.tattoo || /consult/i.test(B.svc.tattoo)) B.svc.tattoo = 'New tattoo'; B.step = Math.max(2, firstInvalid()); B.done = null; renderWiz(); renderSummary(); goBook(); toast(T.pieces.length > 1 ? 'Your pieces are in the booking' : 'Your piece is in the booking') };
}
function refresh() {
  const a = actP() || T;
  $('#szl').textContent = SIZES.find(x => x.k === a.size).d; $('#stl').textContent = STYLES.find(x => x.k === a.style).n; $('#dtl').textContent = DETAILS.find(x => x.k === a.detail).n;
  pills('#sizes', SIZES, 'size', o => o.cm + ' cm'); pills('#styles', STYLES, 'style'); pills('#details', DETAILS, 'detail');
  paintPieces(); paintFig(); paintResult(); renderSummary(); if (B.step === 5 && !B.done) renderWiz();
}
function switchView(v) {
  if (T.view === v) { refresh(); return } T.view = v; $$('.seg [data-v]').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === v));
  const f = $('#fig'); if (f && !REDUCED) { f.classList.add('flip'); setTimeout(() => { buildFig(); refresh() }, 380) } else { buildFig(); refresh() }
}
$$('.seg [data-v]').forEach(b => b.onclick = () => switchView(b.dataset.v));
// reference uploads
function paintThumbs() {
  $('#thumbs').innerHTML = T.refs.map((r, i) => `<div class="thumb"><img src="${r.url}" alt="Reference ${i + 1}"><button aria-label="Remove image" data-i="${i}">&times;</button></div>`).join('');
  $$('#thumbs button').forEach(b => b.onclick = () => { URL.revokeObjectURL(T.refs[b.dataset.i].url); T.refs.splice(b.dataset.i, 1); paintThumbs() });
  renderSummary();
}
function addFiles(files) { [...files].filter(f => f.type.startsWith('image/')).forEach(f => { if (T.refs.length < 3) T.refs.push({ name: f.name, url: URL.createObjectURL(f) }) }); paintThumbs() }
$('#file').onchange = e => { addFiles(e.target.files); e.target.value = '' };
const up = $('#upload'); ['dragover', 'dragenter'].forEach(ev => up.addEventListener(ev, e => { e.preventDefault(); up.classList.add('over') }));
['dragleave', 'drop'].forEach(ev => up.addEventListener(ev, e => { e.preventDefault(); up.classList.remove('over') }));
up.addEventListener('drop', e => addFiles(e.dataTransfer.files));

/* ======================================================================
   PIERCING BUILDER
   ====================================================================== */
const SAFE = 'General information only, not medical advice. Healing differs from person to person, and your piercer will give you aftercare that fits you. If it looks very sore, hot or you feel unwell, speak to your piercer or a health professional.';
const GEN_CARE = 'Wash your hands before touching it, clean it the way your piercer shows you, and leave the jewellery in without twisting it.';
// prices: Flow Inc Ink's own piercing price list (sent by Oratile, 15 Dec 2026)
const MOUTH_CARE = 'Keep your mouth clean the way your piercer shows you, and watch that the jewellery does not rub your teeth or gums.';
const DERM_CARE = 'One anchor sits under the skin, so towels, hair and clothing snagging on it is the main thing to avoid.';
const DERM_J = ['Gem dermal top', 'Disc dermal top'], DERM_H = 'Often quoted at around 1 to 3 months to settle', DERM_P = 'R600 for one, R1 000 for two';
const PI = {
  ear: {
    lobe: { n: 'Standard earlobe', x: 146, y: 316, p: 200, j: ['Stud', 'Hoop'], heal: 'Often quoted at around 6 to 8 weeks', care: 'Easy to reach, but hands off is the rule.', desc: 'The soft lower part of the ear. The most common place to start.' },
    ulobe: { n: 'Upper earlobe', x: 178, y: 286, p: 300, j: ['Stud', 'Small hoop'], heal: 'Often quoted at around 2 to 3 months', care: 'Pillows and phones press on it, so go easy on that side.', desc: 'Higher up the lobe, just before the cartilage begins. Made for stacking.' },
    helix: { n: 'Helix', x: 232, y: 78, p: 200, j: ['Flat-back stud', 'Hoop'], heal: 'Often quoted at around 3 to 6 months, sometimes longer', care: 'Sleeping on that side and hats can irritate it.', desc: 'The upper outer rim of the ear. A popular first cartilage piercing.' },
    dhelix: { n: 'Double helix', x: 241, y: 138, p: 300, pts: [[243, 127], [238, 152]], j: ['Flat-back studs', 'Hoops'], heal: 'Often quoted at around 3 to 6 months, sometimes longer', care: 'Two fresh piercings side by side, so be extra gentle when you sleep.', desc: 'Two piercings sitting close together on the outer rim.' },
    fhelix: { n: 'Forward helix', x: 106, y: 70, p: 220, j: ['Flat-back stud', 'Small hoop'], heal: 'Often quoted at around 3 to 6 months', care: 'Hair, glasses and masks can catch on it.', desc: 'The small curve of cartilage at the front of the upper ear, near the face.' },
    industrial: { n: 'Industrial', x: 172, y: 36, p: 300, j: ['Long straight barbell'], heal: 'Often quoted at 6 to 12 months', care: 'Two holes on one bar, so it needs extra patience.', desc: 'Two piercings joined by one bar, usually the forward helix and the helix.', bar: [[110, 60], [234, 92]] },
    rook: { n: 'Rook', x: 140, y: 116, p: 250, j: ['Curved barbell', 'Small hoop'], heal: 'Often quoted at 6 to 12 months, sometimes longer', care: 'Deeper in the ear, so keep headphones gentle.', desc: 'The inner ridge of cartilage above the bowl of the ear.' },
    daith: { n: 'Daith', x: 114, y: 164, p: 250, j: ['Hoop', 'Curved barbell'], heal: 'Often quoted at 6 to 9 months or longer', care: 'Go slowly with earbuds while it settles.', desc: 'The innermost fold of cartilage, just above the ear canal.' },
    conch: { n: 'Conch', x: 160, y: 198, p: 250, j: ['Flat-back stud', 'Large hoop'], heal: 'Often quoted at around 3 to 6 months', care: 'Phones and earbuds press on it, so keep them wiped clean.', desc: 'The bowl of the ear. Inner conch sits in the middle, outer conch toward the rim.' },
    snug: { n: 'Snug', x: 195, y: 172, p: 250, j: ['Curved barbell'], heal: 'Often quoted at 6 to 12 months', care: 'A tricky spot to clean, so ask your piercer to show you how.', desc: 'The inner ridge opposite the tragus.' },
    tragus: { n: 'Tragus', x: 98, y: 212, p: 200, j: ['Flat-back stud', 'Small hoop'], heal: 'Often quoted at around 3 to 6 months', care: 'Earbuds and headphones press right on it.', desc: 'The small flap of cartilage in front of the ear canal.' },
    atragus: { n: 'Anti tragus', x: 148, y: 256, p: 220, j: ['Flat-back stud', 'Curved barbell'], heal: 'Often quoted at around 6 to 12 months', care: 'Headphones and sleeping on that side can irritate it.', desc: 'The small ridge of cartilage across from the tragus, just above the lobe.' },
    orbital: { n: 'Orbital', x: 207, y: 228, p: 250, big: 1, j: ['Large hoop'], heal: 'Often quoted at around 6 to 12 months', care: 'One ring through two holes, so turning or knocking it irritates both.', desc: 'One ring that passes through two holes, so it circles the edge of the ear.' }
  },
  face: {
    nostril: { n: 'Nose', x: 177, y: 239, p: 250, j: ['Nose stud', 'Small hoop'], heal: 'Often quoted at around 4 to 6 months', care: 'Colds and blowing your nose need extra care.', desc: 'Through the side of the nose, left or right.' },
    septum: { n: 'Septum', x: 150, y: 251, arc: 1, p: 300, j: ['Hoop', 'Horseshoe'], heal: 'Often quoted at around 2 to 3 months', care: 'Can usually be flipped up while it settles. Your piercer will show you.', desc: 'Through the thin part between the nostrils.' },
    eyebrow: { n: 'Vertical eyebrow', x: 78, y: 152, rot: -62, p: 250, j: ['Curved barbell'], heal: 'Often quoted at around 6 to 8 weeks, sometimes longer', care: 'Fringes, hats and face products can catch on it.', desc: 'Through the outer edge of the brow, running top to bottom.' },
    heyebrow: { n: 'Horizontal eyebrow', x: 216, y: 138, rot: 8, p: 300, j: ['Curved barbell', 'Surface bar'], heal: 'Often quoted at around 2 to 3 months, sometimes longer', care: 'It sits along the skin, so hats and fringes can tug on it.', desc: 'Runs along the line of the brow instead of through it.' },
    aeyebrow: { n: 'Anti eyebrow', x: 92, y: 216, rot: 28, p: 300, j: ['Curved barbell', 'Surface bar'], heal: 'Often quoted at around 2 to 3 months, sometimes longer', care: 'Keep make-up, face cloths and glasses clear of it while it settles.', desc: 'Below the outer corner of the eye, at the top of the cheekbone.' },
    labret: { n: 'Labret', x: 150, y: 321, p: 220, j: ['Flat-back stud', 'Hoop'], heal: 'Often quoted at around 6 to 12 weeks', care: 'Eating, drinks and toothpaste can affect it. Your piercer will explain mouth care.', desc: 'Below the lower lip, in the centre. Variations sit to the side.' },
    medusa: { n: 'Medusa', x: 150, y: 272, p: 250, j: ['Flat-back stud'], heal: 'Often quoted at around 2 to 3 months', care: 'Keep make-up and lip products away while it heals.', desc: 'Through the dip above the upper lip, also called a philtrum piercing.' },
    monroe: { n: 'Monroe', x: 115, y: 268, p: 250, j: ['Flat-back stud'], heal: 'Often quoted at around 2 to 3 months', care: 'Keep make-up and lip products away while it heals.', desc: 'Above the upper lip and off to one side, like a beauty spot.' },
    dimple: { n: 'Dimple', x: 82, y: 272, p: 250, j: ['Flat-back stud'], heal: 'Cheeks are slow to settle, often quoted at several months or longer', care: 'Swelling is common early on, so follow what your piercer says about the bar length.', desc: 'Through the cheek, where a natural dimple would sit.' },
    cheekd: { n: 'Cheek dermal', x: 222, y: 214, p: 600, grp: 'dermal', j: DERM_J, heal: DERM_H, care: DERM_CARE, desc: 'A single-point piercing. A small anchor sits under the skin and a top screws on, so it looks like a gem sitting on the cheekbone.' },
    eyed: { n: 'Eye corner dermal', x: 65, y: 188, p: 600, grp: 'dermal', j: DERM_J, heal: DERM_H, care: 'Keep make-up, face cloths and glasses clear of it while it settles.', desc: 'A dermal placed just off the outer corner of the eye. The top can be swapped later.' }
  },
  mouth: {
    tongue: { n: 'Tongue', x: 150, y: 222, up: 0, p: 350, j: ['Straight tongue bar'], ball: 1, heal: 'Often quoted at around 4 to 8 weeks', care: MOUTH_CARE, desc: 'Through the centre of the tongue, top to bottom. The classic.' },
    frog: { n: 'Frog eyes', x: 150, y: 272, up: 0, p: 350, j: ['Curved barbell'], twin: 17, heal: 'Often quoted at around 4 to 8 weeks', care: MOUTH_CARE, desc: 'Two points side by side on top of the tongue, set back from the tip like a pair of eyes.' },
    snake: { n: 'Snake eyes', x: 150, y: 318, up: 0, p: 350, j: ['Curved barbell'], twin: 13, heal: 'Often quoted at around 4 to 8 weeks', care: MOUTH_CARE + ' Ask your piercer to talk you through this one first.', desc: 'A single bar running sideways through the tip of the tongue, with a ball on each side.' },
    smiley: { n: 'Smiley', x: 150, y: 124, arc: 1, p: 250, j: ['Small hoop', 'Horseshoe'], heal: 'Often quoted at around 4 to 12 weeks', care: MOUTH_CARE, desc: 'Through the thin web of skin under the top lip. It shows when you smile.' },
    web: { n: 'Web', x: 150, y: 200, up: 1, p: 250, j: ['Curved barbell', 'Small hoop'], heal: 'Often quoted at around 4 to 8 weeks', care: MOUTH_CARE, desc: 'Through the thin web of skin under the tongue. Only you know it is there until you lift it.' },
    aweb: { n: 'Anti web', x: 150, y: 253, up: 1, p: 300, j: ['Small hoop', 'Curved barbell'], heal: 'Often quoted at around 4 to 12 weeks', care: MOUTH_CARE, desc: 'Through the thin web of skin inside the bottom lip.' }
  },
  body: {
    belly: { n: 'Belly', x: 150, y: 281, rot: 90, p: 350, j: ['Curved barbell'], heal: 'Often quoted at around 6 to 12 months', care: 'High-waisted jeans and belts rub on it, so go loose while it heals.', desc: 'Through the rim of the navel, usually at the top.' },
    nipr: { n: 'Right nipple', x: 111, y: 124, p: 300, grp: 'nipple', j: ['Straight barbell', 'Hoop'], heal: 'Often quoted at around 9 to 12 months', care: 'A soft, clean top or bra helps. Towels and seatbelts are the usual snags.', desc: 'One side on its own, or add the left as well for the pair price.' },
    nipl: { n: 'Left nipple', x: 189, y: 124, p: 300, grp: 'nipple', j: ['Straight barbell', 'Hoop'], heal: 'Often quoted at around 9 to 12 months', care: 'A soft, clean top or bra helps. Towels and seatbelts are the usual snags.', desc: 'One side on its own, or add the right as well for the pair price.' },
    surface: { n: 'Surface', x: 112, y: 62, rot: 12, p: 400, j: ['Surface bar'], heal: 'Often quoted at around 2 to 3 months, sometimes longer', care: 'Bag straps, collars and seatbelts can drag on it.', desc: 'A bar that runs just under flat skin with both ends showing. Shown on the collarbone, but it can go in other places.' },
    sternd: { n: 'Chest dermal', x: 150, y: 88, p: 600, grp: 'dermal', j: DERM_J, heal: DERM_H, care: DERM_CARE, desc: 'A single gem that sits flat on the skin, held by a small anchor underneath. Shown on the centre of the chest.' },
    hipd: { n: 'Hip dermal', x: 98, y: 318, p: 600, grp: 'dermal', j: DERM_J, heal: DERM_H, care: 'Waistbands and belts are the main thing to keep clear of it.', desc: 'A single gem on the hip. Two of them, one each side, is a popular pair.' }
  }
};
const AREA_N = { ear: 'Ear', face: 'Face', mouth: 'Oral', body: 'Body' }, FIRST = { ear: 'lobe', face: 'nostril', mouth: 'tongue', body: 'belly' };
const PAIR = { dermal: ['Dermal implants, pair', 1000], nipple: ['Nipple piercings, both', 500] };
const NOTE = { dermal: DERM_P, nipple: 'R300 for one, R500 for two' };
const pName = s => /dermal/i.test(s.n) ? s.n : s.n + ' piercing';
const TONES = { silver: ['Silver tone', '#e3e6ea', '#7e8792'], gold: ['Gold tone', '#efc768', '#9a7416'], black: ['Black', '#3a3d44', '#0c0c0e'], rose: ['Rose tone', '#efb7a6', '#a86452'] };
const P = { area: 'ear', sel: null, look: {}, tone: 'silver', up: 0 };
const EAR = 'M150 20C214 16 258 64 248 140C242 186 222 210 208 240C196 266 196 296 176 320C158 342 122 340 118 308C116 288 126 272 122 254C96 242 80 210 80 150C80 72 98 24 150 20Z';
function earSVG() {
  return `<svg viewBox="0 0 300 380" aria-hidden="true"><defs>
  <radialGradient id="eSkin" cx="38%" cy="30%" r="80%"><stop offset="0" style="stop-color:var(--sk2)"/><stop offset=".55" style="stop-color:var(--sk1)"/><stop offset="1" style="stop-color:var(--sk3)"/></radialGradient>
  <radialGradient id="eBowl" cx="42%" cy="50%" r="62%"><stop offset="0" style="stop-color:var(--sk4)" stop-opacity=".95"/><stop offset=".55" style="stop-color:var(--sk3)" stop-opacity=".7"/><stop offset="1" style="stop-color:var(--sk3)" stop-opacity="0"/></radialGradient>
  <radialGradient id="eLobe" cx="48%" cy="38%" r="60%"><stop offset="0" stop-color="#fff" stop-opacity=".24"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <radialGradient id="eHead" cx="30%" cy="50%" r="70%"><stop offset="0" style="stop-color:var(--sk3)" stop-opacity=".55"/><stop offset="1" style="stop-color:var(--sk3)" stop-opacity="0"/></radialGradient>
  ${sculptFilter('eSculpt', 6)}
  <filter id="eB2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter>
  <filter id="eB4" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4"/></filter>
  <filter id="eDrop" x="-25%" y="-20%" width="150%" height="150%"><feDropShadow dx="6" dy="18" stdDeviation="16" flood-color="#000" flood-opacity=".6"/></filter>
  <clipPath id="eClip"><path d="${EAR}"/></clipPath></defs>
  <g filter="url(#eDrop)"><path d="${EAR}" fill="url(#eSkin)" filter="url(#eSculpt)"/></g>
  <g clip-path="url(#eClip)">
    <path d="M106 70C126 40 196 34 224 70C242 96 238 150 224 182C214 204 204 220 198 238" fill="none" style="stroke:var(--sk4)" stroke-opacity=".55" stroke-width="15" stroke-linecap="round" filter="url(#eB4)"/>
    <path d="M98 58C122 26 204 22 236 62C256 92 250 150 234 190" fill="none" stroke="#fff" stroke-opacity=".32" stroke-width="5" stroke-linecap="round" filter="url(#eB2)"/>
    <ellipse cx="170" cy="100" rx="20" ry="15" style="fill:var(--sk4)" fill-opacity=".5" filter="url(#eB4)"/>
    <path d="M104 160C120 140 170 140 190 168C200 196 180 232 152 240C128 246 112 232 108 214C104 196 98 176 104 160Z" fill="url(#eBowl)" filter="url(#eB4)"/>
    <ellipse cx="160" cy="146" rx="26" ry="11" style="fill:var(--sk4)" fill-opacity=".42" filter="url(#eB4)" transform="rotate(12 160 146)"/>
    <path d="M148 246C180 230 202 200 198 160C196 130 186 104 178 72" fill="none" style="stroke:var(--sk2)" stroke-width="15" stroke-linecap="round" filter="url(#eB4)"/>
    <path d="M198 156C178 128 152 116 122 114" fill="none" style="stroke:var(--sk2)" stroke-width="10" stroke-linecap="round" filter="url(#eB4)"/>
    <path d="M152 238C178 222 196 196 194 160C192 132 184 108 176 80" fill="none" stroke="#fff" stroke-opacity=".26" stroke-width="3" stroke-linecap="round" filter="url(#eB2)"/>
    <path d="M100 150C120 150 140 156 158 166" fill="none" style="stroke:var(--sk2)" stroke-width="8" stroke-linecap="round" filter="url(#eB2)"/>
    <ellipse cx="122" cy="206" rx="14" ry="18" fill="#0b0705" fill-opacity=".85" filter="url(#eB4)"/>
    <path d="M136 254C148 244 168 248 170 264C160 274 144 270 136 254Z" style="fill:var(--sk2)" filter="url(#eB2)"/>
    <ellipse cx="128" cy="244" rx="8" ry="5" fill="#0b0705" fill-opacity=".5" filter="url(#eB2)"/>
    <ellipse cx="150" cy="304" rx="30" ry="24" fill="url(#eLobe)"/>
  </g>
  <path d="M102 186C84 192 80 222 94 236C106 244 118 232 116 214C114 198 110 188 102 186Z" fill="url(#eSkin)" filter="url(#eSculpt)"/>
  <path d="M98 196C92 206 92 220 98 228" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2.5" stroke-linecap="round" filter="url(#eB2)"/>
  <path d="${EAR}" fill="none" style="stroke:var(--sk4)" stroke-opacity=".5" stroke-width="1.1"/></svg>`;
}
/* portrait: drawn in head units, then scaled up so the piercing spots have room */
const FACE = 'M150 34C198 34 235 70 237 128C238 156 237 182 233 206C229 232 217 256 199 276C185 293 170 306 150 306C130 306 115 293 101 276C83 256 71 232 67 206C63 182 62 156 63 128C65 70 102 34 150 34Z';
const HAIR = 'M60 160C44 72 84 8 150 8C216 8 256 72 240 160C238 138 234 120 227 106C221 92 214 88 203 82C186 72 168 70 150 70C132 70 114 72 97 82C86 88 79 92 73 106C66 120 62 138 60 160Z';
function faceSVG() {
  const pair = s => `${s}<g transform="translate(300 0) scale(-1 1)">${s}</g>`;
  // eyebrow: individual hairs along a natural arch, thinner at the tail
  let brow = '';
  for (let i = 0; i <= 120; i++) {
    const t = i / 120, j = ((i * 37) % 23) / 23 - .5, row = ((i * 17) % 7) / 6 - .5, x = 131 - 47 * t, y = 139.5 - Math.sin(Math.pow(t, .85) * 2.45) * 9.5 + t * 3.5;
    const th = 7 * (1 - Math.pow(t, 1.6) * .8) * Math.min(1, .55 + t * 3), len = 7.5 - 3 * t, a = -(98 + 88 * Math.min(1, t * 1.9) + j * 16) * Math.PI / 180;
    brow += `M${(x + j * 1.4).toFixed(1)} ${(y + row * th).toFixed(1)}q${(Math.cos(a) * len * .5).toFixed(1)} ${(Math.sin(a) * len * .5 - .6).toFixed(1)} ${(Math.cos(a) * len).toFixed(1)} ${(Math.sin(a) * len).toFixed(1)}`;
  }
  let lash = '';
  for (let i = 0; i < 13; i++) { const t = i / 12, x = 91 + 35 * t, y = 164 - Math.sin(t * Math.PI) * 8.8 - (1 - t); const l = 6.5 - 3.6 * t; lash += `M${x.toFixed(1)} ${y.toFixed(1)}q${(-l * .35).toFixed(1)} ${(-l * .35).toFixed(1)} ${(-l * (.8 - t)).toFixed(1)} ${(-l * .85).toFixed(1)}` }
  const EYE = 'M90 164C97 156 106 153.8 112 154.6C120 155.6 125 160.5 128.5 166C121 171 113 172.5 106 171.5C99 170.5 94 168 90 164Z';
  const LIPU = 'M115 253C125 247 136 241 143 241.5C146 241.8 148 243.6 150 243.6C152 243.6 154 241.8 157 241.5C164 241 175 247 185 253C175 254.5 162 254 150 255.5C138 254 125 254.5 115 253Z';
  const LIPL = 'M115 253C125 254.5 138 254 150 255.5C162 254 175 254.5 185 253C178 266 165 273 150 273C135 273 122 266 115 253Z';
  return `<svg viewBox="0 0 300 380" aria-hidden="true"><defs>
  <radialGradient id="fSkin" gradientUnits="userSpaceOnUse" cx="128" cy="118" r="205"><stop offset="0" style="stop-color:var(--sk2)"/><stop offset=".52" style="stop-color:var(--sk1)"/><stop offset="1" style="stop-color:var(--sk3)"/></radialGradient>
  <linearGradient id="fSide" x1="0" x2="1"><stop offset="0" style="stop-color:var(--sk4)" stop-opacity=".22"/><stop offset=".2" style="stop-color:var(--sk4)" stop-opacity="0"/><stop offset=".62" style="stop-color:var(--sk4)" stop-opacity="0"/><stop offset="1" style="stop-color:var(--sk4)" stop-opacity=".62"/></linearGradient>
  <linearGradient id="fNeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sk4)"/><stop offset=".5" style="stop-color:var(--sk3)"/><stop offset="1" style="stop-color:var(--sk3)"/></linearGradient>
  <linearGradient id="fFade" x1="0" y1="0" x2="0" y2="1"><stop offset=".86" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
  <mask id="fMask" maskUnits="userSpaceOnUse" x="-60" y="-40" width="420" height="420"><rect x="-60" y="-40" width="420" height="420" fill="url(#fFade)"/></mask>
  <radialGradient id="fIris"><stop offset="0" stop-color="#0a0504"/><stop offset=".38" stop-color="#140a06"/><stop offset=".46" stop-color="#5b3219"/><stop offset=".82" stop-color="#3a1d0e"/><stop offset="1" stop-color="#140905"/></radialGradient>
  <linearGradient id="fWhite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a39a94"/><stop offset=".45" stop-color="#e9e3dc"/><stop offset="1" stop-color="#d6ccc4"/></linearGradient>
  <linearGradient id="fLipU" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb,var(--sk1) 52%,#8d3f40)"/><stop offset="1" style="stop-color:color-mix(in srgb,var(--sk3) 55%,#5a2226)"/></linearGradient>
  <linearGradient id="fLipL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb,var(--sk3) 50%,#7a3034)"/><stop offset=".45" style="stop-color:color-mix(in srgb,var(--sk2) 48%,#b0595a)"/><stop offset="1" style="stop-color:color-mix(in srgb,var(--sk1) 55%,#8d3f40)"/></linearGradient>
  <filter id="fB1" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" x="40" y="20" width="220" height="300"><feGaussianBlur stdDeviation=".7"/></filter>
  <filter id="fB2" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" x="40" y="20" width="220" height="300"><feGaussianBlur stdDeviation="2.2"/></filter>
  <filter id="fB5" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" x="20" y="0" width="260" height="380"><feGaussianBlur stdDeviation="5"/></filter>
  <filter id="fB9" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" x="20" y="0" width="260" height="380"><feGaussianBlur stdDeviation="10"/></filter>
  <filter id="fPore" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.5 0 0 0 -.62"/></filter>
  <filter id="fCoil" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB"><feTurbulence type="turbulence" baseFrequency=".19" numOctaves="3" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7" result="d"/><feDiffuseLighting in="n" surfaceScale="3.2" diffuseConstant=".95" lighting-color="#5a4a42" result="l"><feDistantLight azimuth="225" elevation="42"/></feDiffuseLighting><feComposite in="l" in2="d" operator="in" result="lit"/><feBlend in="lit" in2="d" mode="multiply" result="m"/><feComposite in="m" in2="lit" operator="arithmetic" k2=".35" k3=".42"/></filter>
  <filter id="fDrop" x="-25%" y="-20%" width="150%" height="150%"><feDropShadow dx="5" dy="12" stdDeviation="14" flood-color="#000" flood-opacity=".55"/></filter>
  <clipPath id="fClip"><path d="${FACE}"/></clipPath><clipPath id="fEye"><path d="${EYE}"/></clipPath><clipPath id="fLipC"><path d="${LIPU}"/><path d="${LIPL}"/></clipPath></defs>
  <g mask="url(#fMask)"><g transform="translate(150 0) scale(1.17) translate(-150 -5)">
  <path d="M102 250C105 284 102 304 84 316C62 328 30 332 4 346V420H296V346C270 332 238 328 216 316C198 304 195 284 198 250Z" fill="url(#fNeck)"/>
  <path d="M112 300C116 322 130 342 144 350M188 300C184 322 170 342 156 350" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="5" stroke-linecap="round" filter="url(#fB5)"/>
  <g filter="url(#fDrop)">${pair(`<path d="M67 152C56 144 48 152 50 170C52 190 58 208 68 208C74 206 74 160 67 152Z" fill="url(#fSkin)"/><path d="M64 160C57 156 54 164 56 174C58 186 62 196 66 198" fill="none" style="stroke:var(--sk4)" stroke-opacity=".6" stroke-width="3" filter="url(#fB1)"/>`)}
  <path d="${FACE}" fill="url(#fSkin)"/></g>
  <g clip-path="url(#fClip)">
    <rect x="50" y="20" width="200" height="300" fill="url(#fSide)"/>
    <path d="M60 104C80 72 112 66 150 66C188 66 220 72 240 104V20H60Z" style="fill:var(--sk4)" fill-opacity=".7" filter="url(#fB5)"/>
    ${pair('<path d="M66 190C80 214 94 228 108 234C98 250 92 252 84 246Z" style="fill:var(--sk4)" fill-opacity=".42" filter="url(#fB9)"/><path d="M84 150C92 140 120 142 134 156C132 164 128 166 124 164C112 152 98 154 88 164Z" style="fill:var(--sk4)" fill-opacity=".55" filter="url(#fB2)"/><path d="M132 146C138 156 139 172 135 192C130 204 128 208 130 212L140 206C143 186 143 164 140 148Z" style="fill:var(--sk4)" fill-opacity=".34" filter="url(#fB2)"/><path d="M92 174C102 182 118 182 128 173" fill="none" style="stroke:var(--sk4)" stroke-opacity=".36" stroke-width="3" filter="url(#fB2)"/><path d="M125 214C117 224 112 234 109 244" fill="none" style="stroke:var(--sk4)" stroke-opacity=".34" stroke-width="3.4" stroke-linecap="round" filter="url(#fB2)"/>')}
    <ellipse cx="144" cy="104" rx="44" ry="20" fill="#fff" fill-opacity=".17" filter="url(#fB9)"/>
    <path d="M80 186C90 188 104 194 114 200" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="13" stroke-linecap="round" filter="url(#fB5)"/>
    <path d="M220 186C210 188 198 194 188 200" fill="none" stroke="#fff" stroke-opacity=".15" stroke-width="12" stroke-linecap="round" filter="url(#fB5)"/>
    <path d="M149 146C148 164 148 180 149 192" fill="none" stroke="#fff" stroke-opacity=".34" stroke-width="5.5" stroke-linecap="round" filter="url(#fB2)"/>
    <ellipse cx="150" cy="280" rx="26" ry="5" style="fill:var(--sk4)" fill-opacity=".5" filter="url(#fB2)"/>
    <ellipse cx="148" cy="292" rx="15" ry="7" fill="#fff" fill-opacity=".17" filter="url(#fB5)"/>
    <path d="M108 284C126 310 174 310 192 284L200 320H100Z" style="fill:var(--sk4)" fill-opacity=".4" filter="url(#fB5)"/>
  </g>
  <!-- nose -->
  ${pair('<path d="M138 196C128 197 124 205 126 213C128 219 135 219 139 216Z" fill="url(#fSkin)"/><path d="M131 198C124 203 123 213 128 217.5" fill="none" style="stroke:var(--sk4)" stroke-opacity=".7" stroke-width="1.7" stroke-linecap="round" filter="url(#fB1)"/><path d="M131.5 215.5C135 211.5 142 212.5 144.5 217.5C140 219.5 135 219 131.5 215.5Z" fill="#120705" fill-opacity=".88" filter="url(#fB1)"/>')}
  <ellipse cx="150" cy="203" rx="13.5" ry="12" fill="url(#fSkin)" filter="url(#fB2)"/>
  <path d="M143 217C146 221.5 154 221.5 157 217" fill="none" style="stroke:var(--sk4)" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round" filter="url(#fB1)"/>
  <ellipse cx="147" cy="199" rx="5" ry="4.2" fill="#fff" fill-opacity=".42" filter="url(#fB2)"/>
  <ellipse cx="150" cy="224" rx="20" ry="3.4" style="fill:var(--sk4)" fill-opacity=".38" filter="url(#fB2)"/>
  <path d="M146.5 224L145 239M153.5 224L155 239" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="1.8" filter="url(#fB1)"/><path d="M150 225V239" style="stroke:var(--sk4)" stroke-opacity=".36" stroke-width="4" filter="url(#fB2)"/>
  <!-- eyes -->
  ${pair(`<path d="${EYE}" fill="url(#fWhite)"/><g clip-path="url(#fEye)"><circle cx="110" cy="161.5" r="9.6" fill="url(#fIris)"/><path d="M88 150H132V158C120 153 104 152 88 164Z" fill="#000" fill-opacity=".5" filter="url(#fB1)"/><ellipse cx="127" cy="166.5" rx="2.6" ry="2" fill="#b0706a"/></g><path d="M89 164.5C97 155.5 106 153.2 112 154C120 155 125.5 160 129 166" fill="none" stroke="#120806" stroke-width="2.3" stroke-linecap="round"/><path d="M92 166C98 171 112 174.5 127 167.5" fill="none" style="stroke:var(--sk4)" stroke-opacity=".75" stroke-width="1"/><path d="M89 156C96 146.5 108 144.5 116 146.5C122 148 127 152 130 158" fill="none" style="stroke:var(--sk4)" stroke-opacity=".8" stroke-width="1.5" stroke-linecap="round" filter="url(#fB1)"/><path d="M92 150C100 143.500 112 142.500 121 146" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="3" stroke-linecap="round" filter="url(#fB2)"/><path d="${lash}" fill="none" stroke="#0e0605" stroke-width=".95" stroke-linecap="round"/><path d="${brow}" fill="none" stroke="#150b08" stroke-opacity=".78" stroke-width=".85" stroke-linecap="round"/>`)}
  <g fill="#fff"><circle cx="107" cy="158" r="2.1"/><circle cx="187" cy="158" r="2.1"/><g fill-opacity=".45"><circle cx="113" cy="165" r="1.1"/><circle cx="193" cy="165" r="1.1"/></g></g>
  <!-- lips -->
  <path d="${LIPL}" fill="url(#fLipL)"/><path d="${LIPU}" fill="url(#fLipU)"/>
  <g clip-path="url(#fLipC)"><ellipse cx="143" cy="262.500" rx="17" ry="3.400" fill="#fff" fill-opacity=".42" filter="url(#fB2)"/><path d="M128 256L127 266M134 257L133.500 270M141 257L141 272M150 257V273M159 257L159 272M166 257L166.500 270M172 256L173 266M136 244L135 252M143 243V253M157 243V253M164 244L165 252" fill="none" stroke="#2a0d0d" stroke-opacity=".2" stroke-width=".8"/></g>
  <path d="M114 253C125 254.800 138 253.800 150 255.800C162 253.800 175 254.800 186 253" fill="none" stroke="#1d0908" stroke-opacity=".85" stroke-width="1.5" stroke-linecap="round" filter="url(#fB1)"/>
  <path d="M126 246C135 240.500 142 239.500 144 240.200C147 240.800 148 242.300 150 242.300C152 242.300 153 240.800 156 240.200" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.1" stroke-linecap="round" filter="url(#fB1)"/>
  <rect x="55" y="30" width="190" height="280" clip-path="url(#fClip)" filter="url(#fPore)" opacity=".2"/>
  <path d="${HAIR}" fill="#1d1512" filter="url(#fCoil)"/>
  </g></g></svg>`;
}
function jewelSVG(spot, tone, type) {
  const [, c, s] = TONES[tone]; const x = spot.x, y = spot.y;
  if (spot.bar) { const [a, b] = spot.bar; return `<g filter="url(#jg)"><line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${s}" stroke-width="5" stroke-linecap="round"/><line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/><circle cx="${a[0]}" cy="${a[1]}" r="6" fill="${c}" stroke="${s}" stroke-width="1.6"/><circle cx="${b[0]}" cy="${b[1]}" r="6" fill="${c}" stroke="${s}" stroke-width="1.6"/></g>` }
  if (spot.arc) { const d = `M${x - 8} ${y - 2}A11.5 11.5 0 1 0 ${x + 8} ${y - 2}`, gap = /horseshoe/i.test(type); const p = gap ? `M${x - 8} ${y - 2}A11.5 11.5 0 0 0 ${x - 5} ${y + 17}M${x + 5} ${y + 17}A11.5 11.5 0 0 0 ${x + 8} ${y - 2}` : d; return `<g filter="url(#jg)" fill="none" stroke-linecap="round"><path d="${p}" stroke="${s}" stroke-width="4.4"/><path d="${p}" stroke="${c}" stroke-width="2.4"/>${gap ? `<circle cx="${x - 5}" cy="${y + 17}" r="3.6" fill="${c}" stroke="${s}" stroke-width="1.2"/><circle cx="${x + 5}" cy="${y + 17}" r="3.6" fill="${c}" stroke="${s}" stroke-width="1.2"/>` : ''}</g>` }
  if (/hoop|horseshoe/i.test(type)) return `<g filter="url(#jg)"><circle cx="${x}" cy="${y + 6}" r="12" fill="none" stroke="${s}" stroke-width="4.6"/><circle cx="${x}" cy="${y + 6}" r="12" fill="none" stroke="${c}" stroke-width="2.6"/><path d="M${x - 8} ${y - 2}A12 12 0 0 1 ${x + 6} ${y - 4}" stroke="#fff" stroke-opacity=".8" stroke-width="1.2" fill="none"/></g>`;
  if (/dermal/i.test(type)) return /disc/i.test(type)
    ? `<g filter="url(#jg)"><circle cx="${x}" cy="${y}" r="6.5" fill="${c}" stroke="${s}" stroke-width="1.8"/><circle cx="${x}" cy="${y}" r="3" fill="none" stroke="${s}" stroke-opacity=".6" stroke-width="1"/><circle cx="${x - 2.2}" cy="${y - 2.4}" r="1.4" fill="#fff"/></g>`
    : `<g filter="url(#jg)"><circle cx="${x}" cy="${y}" r="7.5" fill="${s}"/><circle cx="${x}" cy="${y}" r="6" fill="#dfe9ff"/><path d="M${x} ${y - 6}L${x + 5.2} ${y - 1.8}L${x + 3.2} ${y + 4.8}L${x - 3.2} ${y + 4.8}L${x - 5.2} ${y - 1.8}Z" fill="#fff" fill-opacity=".75"/><path d="M${x} ${y - 6}L${x} ${y + 1}M${x + 5.2} ${y - 1.8}L${x} ${y + 1}L${x - 5.2} ${y - 1.8}" stroke="#9fb4e6" stroke-width=".8" fill="none"/><circle cx="${x - 2.4}" cy="${y - 2.8}" r="1.3" fill="#fff"/></g>`;
  if (/barbell/i.test(type)) return `<g filter="url(#jg)"><path d="M${x - 11} ${y + 6}Q${x} ${y - 12} ${x + 11} ${y + 6}" fill="none" stroke="${s}" stroke-width="4.4" stroke-linecap="round"/><path d="M${x - 11} ${y + 6}Q${x} ${y - 12} ${x + 11} ${y + 6}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/><circle cx="${x - 11}" cy="${y + 6}" r="4.4" fill="${c}" stroke="${s}" stroke-width="1.4"/><circle cx="${x + 11}" cy="${y + 6}" r="4.4" fill="${c}" stroke="${s}" stroke-width="1.4"/></g>`;
  return `<g filter="url(#jg)"><circle cx="${x}" cy="${y}" r="7" fill="${c}" stroke="${s}" stroke-width="1.6"/><path d="M${x - 4.5} ${y}L${x} ${y - 4.5}L${x + 4.5} ${y}L${x} ${y + 4.5}Z" fill="#fff" fill-opacity=".55"/><circle cx="${x - 2.4}" cy="${y - 2.6}" r="1.6" fill="#fff"/></g>`;
}
/* open mouth: up=0 tongue out, up=1 tongue lifted to show the webs */
function mouthSVG(up) {
  const OUT = 'M30 172C58 122 102 84 130 82C142 81 145 90 150 90C155 90 158 81 170 82C198 84 242 122 270 172C252 246 206 292 150 292C94 292 48 246 30 172Z';
  const IN = 'M54 172C80 134 112 112 150 112C188 112 220 134 246 172C232 228 198 262 150 262C102 262 68 228 54 172Z';
  const TONGUE = 'M88 190C94 164 124 158 150 163C176 158 206 164 212 190C219 226 216 276 200 308C188 331 170 341 150 341C130 341 112 331 100 308C84 276 81 226 88 190Z';
  const LIFT = 'M88 214C80 176 100 150 126 147C138 145 144 150 150 150C156 150 162 145 174 147C200 150 220 176 212 214C194 230 106 230 88 214Z';
  const teeth = (y, h, ws, dir) => { let x = 150 - ws.reduce((a, b) => a + b, 0) / 2, s = ''; ws.forEach((w, i) => { const m = Math.abs(x + w / 2 - 150), dy = dir * m * m * .0034; s += `<rect x="${(x + .5).toFixed(1)}" y="${(y + dy).toFixed(1)}" width="${w - 1}" height="${(h * (1 - m * .0024)).toFixed(1)}" rx="${(w * .3).toFixed(1)}" fill="url(#mTooth)"/>`; x += w }); return s };
  return `<svg viewBox="0 0 300 380" aria-hidden="true"><defs>
  <radialGradient id="mSkin" cx="44%" cy="34%" r="66%"><stop offset="0" style="stop-color:var(--sk2)"/><stop offset=".6" style="stop-color:var(--sk1)"/><stop offset="1" style="stop-color:var(--sk3)"/></radialGradient>
  <radialGradient id="mFade" cx="50%" cy="50%" r="50%"><stop offset=".68" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="mMask" maskUnits="userSpaceOnUse" x="-30" y="0" width="360" height="380"><ellipse cx="150" cy="188" rx="176" ry="188" fill="url(#mFade)"/></mask>
  <linearGradient id="mLip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb,var(--sk1) 50%,#8d3f40)"/><stop offset=".45" style="stop-color:color-mix(in srgb,var(--sk3) 45%,#7a3034)"/><stop offset=".84" style="stop-color:color-mix(in srgb,var(--sk2) 42%,#b55c5d)"/><stop offset="1" style="stop-color:color-mix(in srgb,var(--sk1) 55%,#8d3f40)"/></linearGradient>
  <linearGradient id="mTooth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6dccb"/><stop offset=".5" stop-color="#f8f3ea"/><stop offset="1" stop-color="#ddd5c8"/></linearGradient>
  <linearGradient id="mGum" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d3439"/><stop offset="1" stop-color="#c46d70"/></linearGradient>
  <radialGradient id="mTong" cx="44%" cy="46%" r="62%"><stop offset="0" stop-color="#e08a88"/><stop offset=".6" stop-color="#c8646a"/><stop offset="1" stop-color="#83333d"/></radialGradient>
  <radialGradient id="mUnder" cx="48%" cy="50%" r="62%"><stop offset="0" stop-color="#d77f84"/><stop offset=".65" stop-color="#b4525d"/><stop offset="1" stop-color="#6f2833"/></radialGradient>
  <filter id="mB1" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" x="0" y="0" width="300" height="380"><feGaussianBlur stdDeviation="1"/></filter><filter id="mB3" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" x="0" y="0" width="300" height="380"><feGaussianBlur stdDeviation="3.5"/></filter><filter id="mB8" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" x="-30" y="-20" width="360" height="420"><feGaussianBlur stdDeviation="9"/></filter>
  <filter id="mBud" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".34" numOctaves="2" seed="6"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .8  0 0 0 0 .8  2.2 0 0 0 -1.05"/></filter>
  <clipPath id="mIn"><path d="${IN}"/></clipPath><clipPath id="mLipC"><path d="${OUT}"/></clipPath><clipPath id="mT"><path d="${TONGUE}"/></clipPath><clipPath id="mL"><path d="${LIFT}"/></clipPath></defs>
  <g mask="url(#mMask)"><rect x="-30" y="0" width="360" height="380" fill="url(#mSkin)"/>
    <path d="M136 14C134 40 134 62 139 78M164 14C166 40 166 62 161 78" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="4" filter="url(#mB3)"/><path d="M150 14V76" style="stroke:var(--sk4)" stroke-opacity=".4" stroke-width="13" filter="url(#mB8)"/>
    <path d="M22 130C44 100 70 90 100 84M278 130C256 100 230 90 200 84" fill="none" stroke="#fff" stroke-opacity=".13" stroke-width="9" filter="url(#mB8)"/>
    <ellipse cx="150" cy="310" rx="76" ry="13" style="fill:var(--sk4)" fill-opacity=".62" filter="url(#mB8)"/><path d="M18 152C12 172 16 190 26 206M282 152C288 172 284 190 274 206" fill="none" style="stroke:var(--sk4)" stroke-opacity=".5" stroke-width="7" filter="url(#mB8)"/></g>
  <path d="${OUT}" fill="url(#mLip)"/>
  <g clip-path="url(#mLipC)"><path d="M62 134C88 108 112 94 132 92M168 92C188 94 212 108 238 134" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="5" filter="url(#mB3)"/><path d="M92 262C112 280 136 284 166 281" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="7" stroke-linecap="round" filter="url(#mB3)"/>
    <path d="${Array.from({ length: 25 }, (_, i) => { const a = Math.PI * (.08 + i * .035), c = Math.cos(a), s = Math.sin(a); return `M${(150 + c * 98).toFixed(1)} ${(172 + s * 92).toFixed(1)}L${(150 + c * 110).toFixed(1)} ${(172 + s * 112).toFixed(1)}` }).join('')}" stroke="#3a1013" stroke-opacity=".22" stroke-width="1"/></g>
  <path d="${IN}" fill="#1a0608"/>
  <g clip-path="url(#mIn)"><ellipse cx="150" cy="196" rx="76" ry="46" fill="#4a161c" filter="url(#mB8)"/>
    <path d="M50 184C80 130 112 106 150 106C188 106 220 130 250 184V96H50Z" fill="url(#mGum)"/><path d="M62 166C88 138 116 127 150 127C184 127 212 138 238 166" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="3" filter="url(#mB1)"/>
    ${teeth(129, 29, [17, 18, 19, 20, 24, 24, 20, 19, 18, 17], 1)}
    <path d="M144 106C147 116 148 124 150 132C152 124 153 116 156 106Z" fill="#d98488"/><path d="M150 108V130" stroke="#fff" stroke-opacity=".35" stroke-width="1"/>
    ${up ? `<path d="M50 190C72 244 104 254 150 254C196 254 228 244 250 190V280H50Z" fill="url(#mGum)"/>${teeth(221, 21, [16, 16, 17, 15, 15, 15, 15, 17, 16, 16], -1)}<path d="M145 244C148 250 149 258 150 264C151 258 152 250 155 244Z" fill="#dd8b8f"/>` : ''}
    <path d="${IN}" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="13" filter="url(#mB3)"/></g>
  ${up ? `<path d="${LIFT}" fill="url(#mUnder)"/><g clip-path="url(#mL)"><path d="M150 152V226" stroke="#7a2c37" stroke-opacity=".65" stroke-width="13" filter="url(#mB3)"/><path d="M146 166C148 190 146 208 141 226H159C154 208 152 190 154 166Z" fill="#e59a9c"/><path d="M149 170V222" stroke="#fff" stroke-opacity=".4" stroke-width="1.4"/><path d="M128 164C123 182 125 200 130 216M172 164C177 182 175 200 170 216" fill="none" stroke="#5b4a82" stroke-opacity=".5" stroke-width="3.4" stroke-linecap="round" filter="url(#mB1)"/><path d="M104 172C112 158 126 153 138 154" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round" filter="url(#mB3)"/></g>`
    : `<path d="M94 250C88 282 94 318 112 338C136 358 172 356 190 338C206 318 214 284 206 250Z" fill="#000" fill-opacity=".5" filter="url(#mB8)"/><path d="${TONGUE}" fill="url(#mTong)"/><g clip-path="url(#mT)"><rect x="80" y="155" width="140" height="190" filter="url(#mBud)" opacity=".34"/><path d="M80 158H220V194C190 178 110 178 80 194Z" fill="#33090f" fill-opacity=".75" filter="url(#mB8)"/><path d="M150 186C147 220 152 262 150 306" fill="none" stroke="#7c2c36" stroke-opacity=".6" stroke-width="5" stroke-linecap="round" filter="url(#mB3)"/><path d="M112 226C106 254 108 282 120 304" fill="none" stroke="#fff" stroke-opacity=".42" stroke-width="8" stroke-linecap="round" filter="url(#mB3)"/><ellipse cx="166" cy="322" rx="17" ry="6" fill="#fff" fill-opacity=".32" filter="url(#mB3)"/></g>`}
  </svg>`;
}
/* torso: a close crop of the planner's body, with its own ids so both can be on the page */
function torsoSVG() {
  return bodySVG('front').replace(/\bb(Skin|Key|Rim|Floor|Clip|Sculpt|Soft|Drop)\b/g, 't$1').replace('viewBox="0 0 300 570"', 'viewBox="60 85 180 228" style="overflow:hidden;-webkit-mask-image:linear-gradient(transparent,#000 13%,#000 80%,transparent),linear-gradient(90deg,transparent,#000 17%,#000 83%,transparent);mask-image:linear-gradient(transparent,#000 13%,#000 80%,transparent),linear-gradient(90deg,transparent,#000 17%,#000 83%,transparent);-webkit-mask-composite:source-in;mask-composite:intersect"');
}
const ballSVG = (x, y, c, s, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="1.5"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .28}" fill="#fff"/>`;
/* shapes the basic jewellery set does not cover */
function spotSVG(q, tone, type) {
  const [, c, s] = TONES[tone], g = h => `<g filter="url(#jg)">${h}</g>`;
  if (q.pts) return q.pts.map(([x, y]) => jewelSVG({ x, y }, tone, /hoop/i.test(type) ? 'Hoop' : 'stud')).join('');
  if (q.twin) return g(ballSVG(q.x - q.twin, q.y, c, s, 6.5) + ballSVG(q.x + q.twin, q.y, c, s, 6.5));
  if (q.ball) return g(ballSVG(q.x, q.y, c, s, 8));
  if (q.big) return g(`<circle cx="${q.x}" cy="${q.y}" r="17" fill="none" stroke="${s}" stroke-width="4.6"/><circle cx="${q.x}" cy="${q.y}" r="17" fill="none" stroke="${c}" stroke-width="2.6"/>`);
  if (/surface bar/i.test(type)) return g(ballSVG(q.x - 12, q.y, c, s, 5) + ballSVG(q.x + 12, q.y, c, s, 5));
  if (/^straight barbell/i.test(type)) return g(`<path d="M${q.x - 11} ${q.y}H${q.x + 11}" stroke="${s}" stroke-width="4"/><path d="M${q.x - 11} ${q.y}H${q.x + 11}" stroke="${c}" stroke-width="2.2"/>` + ballSVG(q.x - 12, q.y, c, s, 4.6) + ballSVG(q.x + 12, q.y, c, s, 4.6));
  return jewelSVG(q, tone, type);
}
/* itemised look: pairs of dermals or nipples use the studio's pair price */
function lookLines() {
  const out = [], grp = {};
  Object.entries(P.look).forEach(([k, v]) => { const s = PI[v.area][k]; if (s.grp) (grp[s.grp] = grp[s.grp] || []).push(s); else out.push([pName(s), s.p]) });
  Object.entries(grp).forEach(([g, a]) => { const pairs = Math.floor(a.length / 2); for (let i = 0; i < pairs; i++) out.push(PAIR[g]); if (a.length % 2) out.push([pName(a[a.length - 1]), a[a.length - 1].p]) });
  return out;
}
function buildPierce() {
  const f = $('#pfig'); const area = P.area;
  f.innerHTML = ({ ear: earSVG, face: faceSVG, mouth: () => mouthSVG(P.up), body: torsoSVG }[area]()) + '<svg class="ov" viewBox="0 0 300 380" aria-hidden="true"><defs><filter id="jg" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="1" dy="2" stdDeviation="1.5" flood-color="#000" flood-opacity=".6"/></filter></defs><g id="jov"></g></svg>';
  Object.entries(PI[area]).forEach(([k, s]) => {
    const b = document.createElement('button'); b.className = 'hs'; b.style.left = (s.x / 300 * 100) + '%'; b.style.top = (s.y / 380 * 100) + '%';
    b.setAttribute('aria-label', s.n); b.dataset.k = k; b.innerHTML = `<span class="num"></span><span class="tip">${s.n}</span>`;
    if (s.up !== undefined && s.up !== P.up) b.style.display = 'none';
    b.onclick = () => { if (P.sel === k && !P.look[k]) { toggleLook(k); paintPierce() } else pickSpot(k) }; f.appendChild(b)
  });
  if (area === 'mouth') { const b = document.createElement('button'); b.className = 'pill liftbtn'; b.textContent = P.up ? 'Tongue out' : 'Lift the tongue'; b.onclick = () => pickSpot(P.up ? 'tongue' : 'web'); f.appendChild(b) }
  if (!PI[area][P.sel]) P.sel = FIRST[area];
  paintPierce();
}
function pickSpot(k) { const s = PI[P.area][k]; P.sel = k; if (s.up !== undefined && s.up !== P.up) { P.up = s.up; buildPierce() } else paintPierce() }
function toggleLook(k, jewel) { const s = PI[P.area][k]; if (P.look[k]) delete P.look[k]; else P.look[k] = { area: P.area, jewel: jewel || s.j[0] } }
function paintPierce() {
  const spots = PI[P.area]; const s = spots[P.sel]; const keys = Object.keys(P.look);
  $$('#pfig .hs').forEach(b => { const on = !!P.look[b.dataset.k]; b.classList.toggle('on', false); b.classList.toggle('act', false); b.setAttribute('aria-pressed', b.dataset.k === P.sel); b.style.opacity = on && b.dataset.k !== P.sel ? .0001 : 1 });
  const sel = $(`#pfig .hs[data-k="${P.sel}"]`); if (sel) { sel.classList.add('on', 'act'); $('.num', sel).textContent = keys.includes(P.sel) ? keys.indexOf(P.sel) + 1 : '' }
  $('#jov').innerHTML = Object.entries(P.look).filter(([k]) => spots[k] && (spots[k].up === undefined || spots[k].up === P.up)).map(([k, v]) => { const q = spots[k], g = spotSVG(q, P.tone, v.jewel); return P.area !== 'ear' ? `<g transform="translate(${q.x} ${q.y}) rotate(${q.rot || 0}) scale(${P.area === 'face' ? .8 : 1}) translate(${-q.x} ${-q.y})">${g}</g>` : g }).join('');
  const inLook = P.look[P.sel]; const cur = inLook ? inLook.jewel : (paintPierce.pick && paintPierce.pick.k === P.sel ? paintPierce.pick.j : s.j[0]);
  $('#ppanel').innerHTML = `<p class="mono" style="color:var(--mut);margin-bottom:8px">${AREA_N[P.area]} piercings</p>
   <div class="menu" id="pmenu">${Object.entries(spots).map(([k, q]) => `<button class="pill" data-k="${k}" aria-pressed="${k === P.sel}">${P.look[k] ? '&#10003; ' : ''}${q.n}<small>${R(q.p)}</small></button>`).join('')}</div>
   <h3>${s.n}</h3><p class="sub">${s.desc}</p>
   <div class="price">${R(s.p)} <small>${NOTE[s.grp] || 'Flow Inc Ink price list'}</small></div>
   <div class="kv"><div><small>Jewellery</small><span class="pills" id="jw">${s.j.map(j => `<button class="pill" style="padding:8px 14px;font-size:.85rem" aria-pressed="${j === cur}" data-j="${j}">${j}</button>`).join('')}</span></div>
   <div><small>Healing</small><span>${s.heal}. It varies a lot from person to person.</span></div>
   <div><small>Aftercare</small><span>${GEN_CARE} ${s.care}</span></div></div>
   <button class="btn ${inLook ? 'ghost' : 'pri'}" id="addLook">${inLook ? 'Remove from my look' : 'Add to my look'}</button>
   <p class="disclaimer">${SAFE}</p>`;
  const menu = $('#pmenu'); $$('.pill', menu).forEach(b => b.onclick = () => pickSpot(b.dataset.k)); const mi = $('[aria-pressed=true]', menu); menu.scrollLeft = mi.offsetLeft - menu.clientWidth / 2 + mi.offsetWidth / 2;
  $$('#jw .pill').forEach(b => b.onclick = () => { paintPierce.pick = { k: P.sel, j: b.dataset.j }; if (P.look[P.sel]) P.look[P.sel].jewel = b.dataset.j; paintPierce() });
  $('#addLook').onclick = () => { toggleLook(P.sel, cur); paintPierce() };
  paintLook();
}
function lookTotal() { return lookLines().reduce((a, l) => a + l[1], 0) }
function paintLook() {
  const n = Object.keys(P.look).length;
  const tags = Object.entries(P.look).map(([k, v]) => `<span class="tagx">${PI[v.area][k].n} &middot; ${v.jewel.toLowerCase()}<button aria-label="Remove ${PI[v.area][k].n}" data-r="${k}">&times;</button></span>`).join('');
  $('#look').innerHTML = `<h4>My look <b>${n ? R(lookTotal()) : ''}</b></h4>
   <div class="tones" role="group" aria-label="Jewellery finish">${Object.entries(TONES).map(([k, [nm, c]]) => `<button class="tone" style="background:${c}" aria-label="${nm}" title="${nm}" aria-pressed="${P.tone === k}" data-t="${k}"></button>`).join('')}<span style="font-size:.82rem;color:var(--mut)">${TONES[P.tone][0]} finish. Jewellery to confirm with your piercer.</span></div>
   <div class="lk">${tags || '<span class="empty">Tap a spot, then "Add to my look". Tap a spot twice to add it quickly.</span>'}</div>
   <button class="btn pri" id="useP" ${n ? '' : 'disabled'}>Book ${n > 1 ? 'these ' + n + ' piercings' : n ? 'this piercing' : 'my look'} ${ICON.arrow}</button>`;
  $$('#look [data-r]').forEach(b => b.onclick = () => { delete P.look[b.dataset.r]; paintPierce() });
  $$('#look [data-t]').forEach(b => b.onclick = () => { P.tone = b.dataset.t; paintPierce() });
  $('#useP').onclick = () => { addType('piercing'); B.svc.piercing = 'New piercing'; B.step = Math.max(2, firstInvalid()); B.done = null; renderWiz(); renderSummary(); goBook(); toast('Your look is in the booking') };
  renderSummary();
}
function piercingBrief() { const e = Object.entries(P.look); if (!e.length) return null; return e.map(([k, v]) => `${PI[v.area][k].n} (${v.jewel.toLowerCase()})`).join(', ') + `, ${TONES[P.tone][0].toLowerCase()}. ${R(lookTotal())} on the price list.` }
$$('.seg [data-a]').forEach(b => b.onclick = () => { P.area = b.dataset.a; P.sel = null; $$('.seg [data-a]').forEach(x => x.setAttribute('aria-pressed', x === b)); const f = $('#pfig'); if (!REDUCED) { f.style.transition = 'transform .35s, opacity .35s'; f.style.opacity = 0; f.style.transform = 'rotateY(70deg)'; setTimeout(() => { buildPierce(); f.style.transform = ''; f.style.opacity = 1 }, 330) } else buildPierce() });
(function tilt() { // gentle 3D turn toward the pointer
  if (REDUCED) return; const f = $('#pfig'), st = $('#pstage');
  st.addEventListener('pointermove', e => { const r = f.getBoundingClientRect(); const x = (e.clientX - (r.left + r.width / 2)) / r.width, y = (e.clientY - (r.top + r.height / 2)) / r.height; f.style.transform = `perspective(900px) rotateY(${x * 16}deg) rotateX(${-y * 10}deg)` });
  st.addEventListener('pointerleave', () => f.style.transform = '');
})();

/* ======================================================================
   BOOKING WIZARD (tattoo, piercing or both)
   ====================================================================== */
const TYPES = {
  tattoo: { n: 'Tattoo', services: ['New tattoo', 'Touch-up on a healed tattoo', 'Cover-up or rework', 'Consult first'], artists: ['Artist 1', 'Artist 2'], who: 'Artist' },
  piercing: { n: 'Piercing', services: ['New piercing', 'Jewellery change', 'Check-up and downsize'], artists: ['Piercer 1', 'Piercer 2'], who: 'Piercer' }
};
const DESC = { 'New tattoo': 'A fresh piece, first line to finish', 'Cover-up or rework': 'Bring a photo of the old tattoo', 'Touch-up on a healed tattoo': 'Refresh a healed piece', 'Consult first': 'Talk through design, size and placement', 'New piercing': 'Choose your spot and jewellery', 'Jewellery change': 'Swap in something new', 'Check-up and downsize': 'A quick look at how it is settling' };
const B = { step: 1, types: [], svc: {}, art: {}, date: null, time: null, name: '', phone: '', first: '', note: '', deposit: null, channel: 'wa', done: null, ref: null };
const STEPS = ['What', 'Service', 'Who', 'When', 'Details', 'Confirm'];
const OPEN = 10, CLOSE = 18; // placeholder hours until the studio confirms
const has = t => B.types.includes(t);
function addType(t) { if (!has(t)) B.types.push(t); B.types.sort((a, b) => a === 'tattoo' ? -1 : b === 'tattoo' ? 1 : 0) }
function days() { const a = [], d = new Date(); d.setHours(0, 0, 0, 0); for (let i = 0; i < 14; i++) { const x = new Date(d); x.setDate(d.getDate() + i); a.push(x) } return a }
function blocksNeeded() { if (has('tattoo') && T.pieces.length && !/consult|touch/i.test(B.svc.tattoo || '')) return Math.min(4, Math.max(1, Math.ceil(estimate().mid / 60))); return 1 }
const taken = (date, hour, who) => hash(keyDate(date) + '|' + who + '|' + hour) % 100 < 22;
function slotFree(date, hour) {
  const need = blocksNeeded();
  for (let i = 0; i < need; i++) {
    const h = hour + i; if (h >= CLOSE) return false; const now = new Date(); if (keyDate(date) === keyDate(now) && h <= now.getHours()) return false;
    for (const t of B.types) { if (t === 'piercing' && i > 0) continue; /* a piercing only needs the start slot */ const a = B.art[t]; if (a && a !== 'No preference') { if (taken(date, h, a)) return false } else if (TYPES[t].artists.every(x => taken(date, h, x))) return false }
  }
  return true;
}
function dayFree(d) { for (let h = OPEN; h < CLOSE; h++) if (slotFree(d, h)) return true; return false }
function quote() { // estimate lines for the summary, message and owner view
  const lines = []; let lo = 0, hi = 0, any = false;
  if (has('tattoo')) {
    const s = B.svc.tattoo || '';
    if (/consult/i.test(s)) lines.push(['Tattoo consult', 'Studio confirms']);
    else if (T.pieces.length && /new|cover/i.test(s || 'new')) { const e = estimate(); lines.push([`Tattoo, ${T.pieces.length} piece${T.pieces.length > 1 ? 's' : ''}`, range(e.plo, e.phi)]); lo += e.plo; hi += e.phi; any = true }
    else if (/touch/i.test(s)) lines.push(['Touch-up', 'Studio confirms']);
    else lines.push(['Tattoo', 'Plan it for an estimate']);
  }
  if (has('piercing')) {
    const s = B.svc.piercing || '';
    if ((/new/i.test(s) || !s) && Object.keys(P.look).length) { lookLines().forEach(([n, p]) => { lines.push([n, R(p)]); lo += p; hi += p }); any = true }
    else if (/jewellery/i.test(s)) lines.push(['Jewellery change', 'Priced by jewellery']);
    else if (/check/i.test(s)) lines.push(['Check-up', 'Studio confirms']);
    else lines.push(['Piercing', 'Build a look for an estimate']);
  }
  return { lines, lo, hi, any };
}
const depositAmt = () => has('tattoo') ? 500 : 100; // example deposit
function briefFor(t) { return t === 'tattoo' ? (/consult|touch/i.test(B.svc.tattoo || '') ? null : tattooBrief()) : piercingBrief() }
const summaryDt = () => B.date && B.time != null ? `${fmtDate(B.date)}, ${pad(B.time)}:00` : null;
function bookingMsg() {
  const q = quote(); const L = ['Hi Flow Inc Ink, I would like to book:'];
  B.types.forEach(t => { L.push(`${TYPES[t].n}: ${B.svc[t]} with ${B.art[t]}`); const b = briefFor(t); if (b) L.push(`${t === 'tattoo' ? 'Tattoo plan' : 'Piercing look'}: ${b}`) });
  L.push(`When: ${summaryDt()}`);
  if (q.any) L.push(`Estimate on the site: ${range(q.lo, q.hi)}`);
  if (B.note.trim()) L.push(`Notes: ${B.note.trim()}`);
  if (has('tattoo') && T.refs.length) L.push(`Reference images: ${T.refs.length} (I will send them here)`);
  if (B.first) L.push(`First time: ${B.first}`);
  L.push(`Deposit: ${B.deposit === 'paid' ? 'paid (demo step)' : 'I will pay once you confirm'}`);
  L.push(`Name: ${B.name.trim()}`); if (B.phone.trim()) L.push(`Number: ${B.phone.trim()}`);
  L.push(`Ref: ${B.ref || ''}`);
  return L.join('\n');
}
function firstInvalid() { for (let s = 1; s <= 5; s++) if (!valid(s)) return s; return 6 }
function valid(s) {
  if (s === 1) return B.types.length > 0; if (s === 2) return B.types.every(t => B.svc[t]); if (s === 3) return B.types.every(t => B.art[t]);
  if (s === 4) return !!(B.date && B.time != null && slotFree(B.date, B.time)); if (s === 5) return B.name.trim().length > 1 && B.phone.replace(/\D/g, '').length >= 9; return true
}
const WHY = { 1: 'Choose tattoo, piercing or both.', 2: 'Choose a service for each part of your booking.', 3: 'Choose who you would like to book with.', 4: 'Pick a day and a start time.', 5: 'Add your name and a phone number so the studio can reach you.' };
const prog = () => `<div class="prog" aria-label="Step ${B.step} of 6">${STEPS.map((_, i) => `<i class="${i < B.step ? 'on' : ''}"></i>`).join('')}</div>`;
const head = (t, h) => `<div class="step"><div class="stephead"><h3>${t}</h3><span class="mono" style="color:var(--mut)">${B.step} / 6 &middot; ${STEPS[B.step - 1]}</span></div><p class="hint">${h}</p>`;
function renderWiz() {
  const w = $('#wizard'); if (B.done) return renderDone(); let h = prog();
  if (B.step === 1) {
    const sel = B.types.length === 2 ? 'both' : B.types[0] || '';
    h += head('What are you booking?', 'Pick one, or both in the same visit. Small tattoos and piercings can walk in too, booking just holds your spot.');
    h += `<div class="opts">${[['tattoo', 'Tattoo', 'New work, touch-ups, cover-ups', 'koi-fineline'], ['piercing', 'Piercing', 'Ear, face and jewellery', 'curated-ear'], ['both', 'Both', 'Ink and a piercing, one visit', 'hand-sleeve']].map(([k, n, d, img]) => `<button class="opt big" data-type="${k}" aria-pressed="${sel === k}"><img src="${src(img)}" alt=""><span class="tick">${ICON.tick}</span><b>${n}</b><span>${d}</span></button>`).join('')}</div>`;
  }
  if (B.step === 2) {
    h += head('Which service?', 'Choose what you are coming in for.');
    B.types.forEach(t => { h += `<div class="grp">${B.types.length > 1 ? `<span class="mono">${TYPES[t].n}</span>` : ''}<div class="opts">${TYPES[t].services.map(s => `<button class="opt" data-t="${t}" data-svc="${s}" aria-pressed="${B.svc[t] === s}"><span class="tick">${ICON.tick}</span><b>${s}</b><span>${DESC[s]}</span></button>`).join('')}</div></div>` });
    h += `<p class="note">${ICON.info}<span>Service list is a draft for the studio to confirm.</span></p>`;
  }
  if (B.step === 3) {
    h += head('Who would you like?', 'Names and portfolios go here once the studio shares them. No preference books the first free person.');
    B.types.forEach(t => { h += `<div class="grp">${B.types.length > 1 ? `<span class="mono">${TYPES[t].n}</span>` : ''}<div class="opts">${[...TYPES[t].artists, 'No preference'].map(a => `<button class="opt" data-t="${t}" data-art="${a}" aria-pressed="${B.art[t] === a}"><span class="tick">${ICON.tick}</span><b>${a}</b><span>${a === 'No preference' ? 'First available' : TYPES[t].who + ' portfolio here'}</span></button>`).join('')}</div></div>` });
  }
  if (B.step === 4) {
    const need = blocksNeeded();
    h += head('Pick a day and time', 'Faded times are taken. Demo availability: the real system reads the studio calendar.');
    if (need > 1) h += `<div class="brief" style="margin-bottom:16px"><span class="mono">Held for your tattoo</span><p>Your plan needs about ${fmtDur(estimate().lo)} to ${fmtDur(estimate().hi)}, so we hold ${need} hours from your start time${estimate().sessions > 1 ? '. Larger plans are booked one session at a time.' : '.'}</p></div>`;
    h += `<div class="datestrip" role="group" aria-label="Day">${days().map(d => `<button class="day" data-d="${keyDate(d)}" aria-pressed="${!!B.date && keyDate(B.date) === keyDate(d)}"><small>${DAYS[d.getDay()]}</small><b>${d.getDate()}</b><em>${dayFree(d) ? MONS[d.getMonth()] : 'Full'}</em></button>`).join('')}</div><div id="slots"></div>`;
    h += `<p class="note">${ICON.info}<span>Times 10:00 to 17:00 are a placeholder until the studio confirms its hours.</span></p>`;
  }
  if (B.step === 5) {
    h += head('Your details', 'So the studio knows who to expect.') + '<div class="fields">';
    B.types.forEach(t => {
      const b = briefFor(t); const q = quote(); const line = q.lines.filter(l => t === 'tattoo' ? /tattoo|consult|touch/i.test(l[0]) : !/tattoo|consult|touch/i.test(l[0]));
      const sec = t === 'tattoo' ? 'tattoo' : 'piercing';
      h += `<div class="brief"><span class="mono">${t === 'tattoo' ? 'Tattoo plan' : 'Piercing look'}</span>${b ? `<p>${esc(b)}</p>` : `<p>${t === 'tattoo' ? (/consult|touch/i.test(B.svc.tattoo || '') ? 'The artist confirms the details with you.' : 'Nothing planned yet. Plan it for an estimate, or describe it below.') : (/new/i.test(B.svc.piercing || '') ? 'No spots chosen yet. Build your look, or tell us below.' : 'The piercer confirms the details with you.')}</p>`}
        ${line.length && b ? `<span class="pr">${line.length > 1 ? range(line.reduce((a, l) => a + (+l[1].replace(/\D/g, '') || 0), 0), line.reduce((a, l) => a + (+l[1].replace(/\D/g, '') || 0), 0)) : line[0][1]}</span>` : ''}
        <a href="#${sec}" data-edit="${sec}">${b ? 'Edit' : 'Open the ' + (t === 'tattoo' ? 'tattoo planner' : 'piercing builder')}</a>
        ${t === 'tattoo' && T.refs.length ? `<p style="font-size:.85rem;color:var(--mut)">${T.refs.length} reference image${T.refs.length > 1 ? 's' : ''} ready. Attach ${T.refs.length > 1 ? 'them' : 'it'} in the chat after your message opens.</p>` : ''}</div>`;
    });
    h += `<div class="f2"><label class="f">Name<input id="fname" autocomplete="name" value="${esc(B.name)}" placeholder="Your name"></label><label class="f">Phone<input id="fphone" type="tel" autocomplete="tel" value="${esc(B.phone)}" placeholder="e.g. 082 000 0000"></label></div>
      <div class="opts" style="grid-template-columns:repeat(3,1fr)" role="group" aria-label="First time?">${['My first time', 'Not my first', 'Not sure'].map(x => `<button class="opt" data-first="${x}" aria-pressed="${B.first === x}" style="padding:12px;text-align:center;align-items:center"><b style="font-size:.88rem">${x}</b></button>`).join('')}</div>
      <label class="f">Anything else? (optional)<textarea id="fnote" placeholder="Your idea, allergies, questions...">${esc(B.note)}</textarea></label></div>`;
  }
  if (B.step === 6) {
    h += head('Deposit and send', 'A deposit holds your slot. Then choose how your booking reaches the studio.');
    h += `<div class="paycard ${B.deposit === 'paid' ? 'done' : ''}"><div class="amt">${R(depositAmt())}<small>Example deposit, taken off your final price</small></div>
      <div class="methods"><span>Card</span><span>Instant EFT</span><span>Pay link</span></div>
      <button class="btn pri paybtn" id="payBtn">Pay deposit (demo)</button>
      <div class="paid">${ICON.tick.replace('<svg', '<svg width="18" height="18"')} Deposit received (demo, nothing was charged)</div></div>
      ${B.deposit === 'paid' ? '' : `<button class="back" id="payLater" style="text-align:left;margin-top:6px">${B.deposit === 'later' ? '✓ ' : ''}I will pay once the studio confirms</button>`}
      <p class="mono" style="color:var(--mut);margin-top:22px">Send my booking by</p>
      <div class="chan" role="group" aria-label="Send by">${[['wa', 'WhatsApp', ICON.wa, 'Pre-typed'], ['email', 'Email', ICON.mail, 'Pre-filled'], ['ig', 'Instagram', ICON.ig, 'Copied for DM']].map(([k, n, ic, d]) => `<button class="opt" data-ch="${k}" aria-pressed="${B.channel === k}">${ic}<b>${n}</b><span>${d}</span></button>`).join('')}</div>
      <p class="note">${ICON.info}<span>Demo only, no card details are asked for. The real version sends a secure payment link from the studio's payment provider.</span></p>`;
  }
  const ready = B.step === 6;
  h += `<div class="nav-row">${B.step > 1 ? '<button class="back" id="back">&larr; Back</button>' : '<span></span>'}<span class="why" id="why"></span>${B.step === 1 ? '' : `<button class="btn pri" id="next">${ready ? 'Confirm and send' : 'Continue'} ${ICON.arrow}</button>`}</div></div>`;
  w.innerHTML = h; bindWiz(); if (B.step === 4) paintSlots();
}
function bindWiz() {
  const w = $('#wizard');
  $$('[data-type]', w).forEach(b => b.onclick = () => { const k = b.dataset.type; B.types = k === 'both' ? ['tattoo', 'piercing'] : [k]; B.time = null; B.step = 2; renderWiz(); renderSummary() });
  $$('[data-svc]', w).forEach(b => b.onclick = () => { B.svc[b.dataset.t] = b.dataset.svc; B.time = null; renderWiz(); renderSummary(); autoNext(2) });
  $$('[data-art]', w).forEach(b => b.onclick = () => { B.art[b.dataset.t] = b.dataset.art; B.time = null; renderWiz(); renderSummary(); autoNext(3) });
  $$('[data-first]', w).forEach(b => b.onclick = () => { sync(); B.first = b.dataset.first; renderWiz() });
  $$('[data-ch]', w).forEach(b => b.onclick = () => { B.channel = b.dataset.ch; $$('[data-ch]', w).forEach(x => x.setAttribute('aria-pressed', x === b)) });
  $$('.day', w).forEach(b => b.onclick = () => { B.date = days().find(d => keyDate(d) === b.dataset.d); B.time = null; $$('.day', w).forEach(x => x.setAttribute('aria-pressed', x === b)); paintSlots(); renderSummary() });
  $$('[data-edit]', w).forEach(a => a.onclick = e => { e.preventDefault(); sync(); document.getElementById(a.dataset.edit).scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' }) });
  ['fname', 'fphone', 'fnote'].forEach(id => { const el = $('#' + id, w); if (el) el.oninput = () => { sync(); renderSummary() } });
  const pb = $('#payBtn', w); if (pb) pb.onclick = () => { pb.textContent = 'Processing...'; pb.disabled = true; setTimeout(() => { B.deposit = 'paid'; renderWiz(); renderSummary() }, 900) };
  const pl = $('#payLater', w); if (pl) pl.onclick = () => { B.deposit = 'later'; renderWiz(); renderSummary() };
  const bk = $('#back', w); if (bk) bk.onclick = () => { sync(); B.step--; renderWiz() };
  const nx = $('#next', w); if (nx) nx.onclick = () => {
    sync(); if (!valid(B.step)) { $('#why').textContent = WHY[B.step]; if (B.step === 5) $(B.name.trim().length > 1 ? '#fphone' : '#fname').focus(); return }
    if (B.step === 6) return finish(); B.step++; renderWiz(); w.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'nearest' })
  };
}
function autoNext(s) { if (B.step === s && valid(s)) setTimeout(() => { if (B.step === s && valid(s)) { B.step++; renderWiz() } }, 380) }
function sync() { const n = $('#fname'), p = $('#fphone'), t = $('#fnote'); if (n) B.name = n.value; if (p) B.phone = p.value; if (t) B.note = t.value }
function paintSlots() {
  const box = $('#slots'); if (!box) return;
  if (!B.date) { box.innerHTML = '<p style="color:var(--mut)">Pick a day to see times.</p>'; return }
  const need = blocksNeeded(); let out = '';
  for (let h = OPEN; h < CLOSE; h++) { const ok = slotFree(B.date, h); const held = B.time != null && h > B.time && h < B.time + need; out += `<button class="slot ${held ? 'held' : ''}" style="animation-delay:${(h - OPEN) * 30}ms" data-h="${h}" aria-pressed="${B.time === h}" ${ok ? '' : 'disabled'}>${pad(h)}:00</button>` }
  box.innerHTML = `<div class="slots">${out}</div>`;
  $$('.slot', box).forEach(b => b.onclick = () => { B.time = +b.dataset.h; paintSlots(); renderSummary() });
}
function send(channel, msg) {
  if (channel === 'email') window.open(mailLink(`Booking request ${B.ref}`, msg), '_blank', 'noopener');
  else if (channel === 'ig') { copy(msg, 'Booking copied. Paste it in the Instagram DM.'); window.open(igLink, '_blank', 'noopener') }
  else window.open(waLink(msg), '_blank', 'noopener');
}
function finish() {
  sync(); B.ref = 'FLW-' + Math.random().toString(36).slice(2, 6).toUpperCase();
  const msg = bookingMsg(); B.done = { msg };
  send(B.channel, msg); addOwnerRow(); renderWiz(); renderSummary(); renderMocks(); renderOwner();
}
const CH = { wa: 'WhatsApp', email: 'email', ig: 'Instagram' };
function renderDone() {
  const w = $('#wizard'); const q = quote();
  w.innerHTML = `<div class="step"><div class="done-h"><div class="check"><svg viewBox="0 0 24 24"><path d="M5 12.5l5 5 9-11"/></svg></div><div><h3>You're booked in (demo)</h3><p class="hint" style="margin:6px 0 0">Last step: press send in the ${CH[B.channel]} ${B.channel === 'email' ? 'draft' : 'message'} that just opened so the studio gets it.</p></div></div>
  <div class="ticket"><div class="tophd"><span class="code">REF ${B.ref}</span><img src="photos/logo.jpg" alt=""></div><div class="big">${B.types.map(t => B.svc[t]).join(' + ')}</div>
  <div class="row"><div><small>When</small><b>${summaryDt()}</b></div><div><small>With</small><b>${B.types.map(t => B.art[t]).join(', ')}</b></div><div><small>Estimate</small><b>${q.any ? range(q.lo, q.hi) : 'Studio confirms'}</b></div><div><small>Deposit</small><b>${B.deposit === 'paid' ? 'Paid (demo)' : 'On confirmation'}</b></div></div></div>
  <div class="cta-row"><button class="btn wa" data-s="wa">${ICON.wa} WhatsApp</button><button class="btn ghost" data-s="email">${ICON.mail} Email</button><button class="btn ghost" data-s="ig">${ICON.ig} Instagram</button></div>
  <div class="cta-row" style="margin-top:10px"><button class="btn ghost sm" id="ics">Add to calendar</button><button class="btn ghost sm" id="cpm">Copy message</button><button class="btn ghost sm" id="again">New booking</button></div>
  <p class="note">${ICON.info}<span>Scroll down to see the messages the client gets next, and how this booking lands on the studio's side.</span></p></div>`;
  $$('[data-s]', w).forEach(b => b.onclick = () => send(b.dataset.s, B.done.msg));
  $('#cpm').onclick = () => copy(B.done.msg, 'Message copied');
  $('#again').onclick = () => { Object.assign(B, { step: 1, types: [], svc: {}, art: {}, date: null, time: null, deposit: null, done: null, ref: null }); renderWiz(); renderSummary() };
  $('#ics').onclick = icsDownload;
}
function icsDownload() {
  const d = B.date, h = B.time, need = blocksNeeded(); const f = hh => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(hh)}0000`;
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ISO Ltd//Flow Inc Ink sample//EN', 'BEGIN:VEVENT', `UID:${B.ref}@flow-inc-ink-sample`, `DTSTAMP:${f(8)}`, `DTSTART;TZID=Africa/Johannesburg:${f(h)}`, `DTEND;TZID=Africa/Johannesburg:${f(h + need)}`, `SUMMARY:Flow Inc Ink: ${B.types.map(t => B.svc[t]).join(' + ')}`, 'LOCATION:Shop M3a\\, Boulders Shopping Centre\\, Midrand', 'DESCRIPTION:Demo booking ' + B.ref, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'flow-inc-ink-booking.ics'; a.click(); toast('Calendar file downloaded');
}
function renderSummary() {
  const s = $('#summary'); if (!s) return; const row = (k, v) => `<dt>${k}</dt><dd class="${v ? '' : 'empty'}">${v || 'Not chosen yet'}</dd>`; const q = quote();
  s.innerHTML = `<h4>Your booking</h4><dl>${row('What', B.types.map(t => TYPES[t].n).join(' + '))}${row('Service', B.types.length && B.types.every(t => B.svc[t]) ? B.types.map(t => B.svc[t]).join(', ') : null)}${row('With', B.types.length && B.types.every(t => B.art[t]) ? B.types.map(t => B.art[t]).join(', ') : null)}${row('When', summaryDt())}</dl>
   <div class="rule"></div><div class="total"><dt>Estimated total</dt><div class="big" id="sumTot">${q.any ? range(q.lo, q.hi) : '&ndash;'}</div><small>${q.any ? (has('tattoo') ? 'Tattoo rates are examples, piercing prices are from the studio list.' : 'From the Flow Inc Ink price list.') : 'Plan a tattoo or build a look to see one.'}</small>
   ${q.lines.length ? `<div class="lines">${q.lines.map(l => `<div><span>${esc(l[0])}</span><span>${esc(l[1])}</span></div>`).join('')}</div>` : ''}</div>
   <div class="rule"></div><p class="ctr">Rather chat? <a href="${waLink('Hi Flow Inc Ink, I would like to book.')}" target="_blank" rel="noopener">WhatsApp</a>, <a href="${mailLink('Booking enquiry')}" target="_blank" rel="noopener">email</a> or <a href="${igLink}" target="_blank" rel="noopener">Instagram</a>.</p>`;
  const any = q.any || T.pieces.length || Object.keys(P.look).length; const tot = q.any ? q : (() => { let lo = 0, hi = 0; if (T.pieces.length) { const e = estimate(); lo += e.plo; hi += e.phi } lo += lookTotal(); hi += lookTotal(); return { lo, hi } })();
  $('#bpEst').textContent = any && tot.hi ? '· ' + range(tot.lo, tot.hi) : '';
}

/* ---------- WhatsApp mocks ---------- */
let wtab = 'confirm';
function mockData() {
  const real = !!B.done; const d = days()[2];
  return { name: real ? (B.name.trim().split(' ')[0] || 'there') : 'Sam', svc: real ? B.types.map(t => B.svc[t].toLowerCase()).join(' and ') : 'new tattoo', art: real ? B.types.map(t => B.art[t]).join(' and ') : 'Artist 1', when: real ? `${fmtDate(B.date)} at ${pad(B.time)}:00` : `${fmtDate(d)} at 11:00`, ref: real ? B.ref : 'FLW-7K2Q', tat: real ? has('tattoo') : true }
}
function renderMocks() {
  const m = mockData(); const ph = t => `<i class="ph">${t}</i>`; const cap = s => s[0].toUpperCase() + s.slice(1);
  const sets = {
    confirm: [['Today', null], [`Hi ${m.name}, your booking with Flow Inc Ink is in. ${cap(m.svc)} with ${m.art}, ${m.when}.\nRef ${m.ref}.\nWe are at Shop M3a, Boulders Shopping Centre, Midrand, next to Old Mutual. Directions: ${ph('maps link')}\nNeed to change it? Just reply here.`, '09:41'], ['Thank you, see you then!', '09:42', 1]],
    remind: [['The day before', null], [`Hi ${m.name}, a reminder that you are booked tomorrow, ${m.when}, with ${m.art}.\nPlease eat beforehand and wear something that gives easy access to the spot.\nReply YES to confirm or tell us if you need to move it.`, '16:00'], ['YES, see you tomorrow', '16:08', 1], ['Great, you are confirmed. See you then.', '16:08']],
    care: m.tat ? [['After your visit', null], [`Hi ${m.name}, thank you for coming in today. Keep your wrap on as your artist told you and follow the aftercare sheet you were given.`, '18:30'], ['Day 3', null], ['A quick check-in: how is it feeling? Keep it clean and avoid picking or scratching. Reply with any questions or a photo.', '10:00'], ['Week 2', null], [`Healing check. If you would like a touch-up look, we can book it here: ${ph('rebook link')}`, '10:00']]
      : [['After your visit', null], [`Hi ${m.name}, thank you for coming in today. Clean it the way your piercer showed you and leave the jewellery in.`, '18:30'], ['Day 3', null], ['A quick check-in: how is it feeling? Reply with any questions or a photo.', '10:00'], ['Week 6', null], [`Time for a check-up? Book a quick look at how it is settling: ${ph('rebook link')}`, '10:00']]
  };
  const leg = { confirm: ['Sent the moment the booking is made', 'Date, who, the reference and a map link', 'The client can reply to change it'], remind: ['Goes out the day before, automatically', 'Asks for a YES, so no-shows drop off the calendar early', 'Replies land in the studio view'], care: ['Aftercare arrives when the client needs it', 'Check-ins on set days, not one long sheet', 'A rebook link brings the client back'] };
  $('#wbody').innerHTML = sets[wtab].map(([t, tm, me], i) => tm === null ? `<div class="dayline">${t}</div>` : `<div class="msg ${me ? 'me' : ''}" style="animation-delay:${i * .18}s">${t.includes('<i') ? t.replace(/\n/g, '<br>') : esc(t)}<time>${tm}</time></div>`).join('');
  $('#wlegend').innerHTML = leg[wtab].map(x => `<li>${x}</li>`).join('');
  $$('#wtabs .tab').forEach(b => b.setAttribute('aria-selected', b.dataset.w === wtab));
}
$$('#wtabs .tab').forEach(b => b.onclick = () => { wtab = b.dataset.w; renderMocks() });

/* ---------- owner view (demo data) ---------- */
const OW = [
  { id: 1, t: '10:00', who: 'Demo client A', what: 'New tattoo, forearm', a: ['Artist 1'], st: ['Confirmed', 'g'], dep: 'Deposit paid', via: 'WhatsApp', est: 'R1 350 to R1 800' },
  { id: 2, t: '11:00', who: 'Demo client B', what: 'Helix and lobe', a: ['Piercer 1'], st: ['Confirmed', 'g'], dep: 'Deposit paid', via: 'Instagram', est: 'R400' },
  { id: 3, t: '13:00', who: 'Demo client C', what: 'Cover-up consult', a: ['Artist 2'], st: ['Waiting on you', 'o'], dep: 'Deposit pending', via: 'Email', est: 'Quote' },
  { id: 4, t: '15:00', who: 'Demo client D', what: 'Touch-up', a: ['Artist 1'], st: ['Confirmed', 'g'], dep: 'Deposit paid', via: 'Walk-in', est: 'Quote' }
];
let oTab = 'all';
function addOwnerRow() { const q = quote(); OW.unshift({ id: Date.now(), t: pad(B.time) + ':00', who: B.name.trim() || 'New client', what: B.types.map(t => B.svc[t]).join(' + '), a: B.types.map(t => B.art[t]), st: ['New request', 'b'], dep: B.deposit === 'paid' ? 'Deposit paid' : 'Deposit pending', fresh: true, day: summaryDt(), ref: B.ref, via: CH[B.channel].replace(/^e/, 'E'), est: q.any ? range(q.lo, q.hi) : 'Quote' }) }
function renderOwner() {
  const list = OW.filter(r => oTab === 'all' || r.a.includes(oTab) || r.a.includes('No preference'));
  const waiting = OW.filter(r => r.st[1] !== 'g').length, paid = OW.filter(r => r.dep === 'Deposit paid').length;
  $('#stats').innerHTML = `<div class="stat"><b>${OW.length}</b><small>Bookings</small></div><div class="stat"><b>${waiting}</b><small>Need action</small></div><div class="stat"><b>${paid}</b><small>Deposits in</small></div>`;
  $('#rows').innerHTML = list.map(r => `<div class="rw ${r.fresh ? 'fresh' : ''}"><time>${r.t}</time><div class="who"><b>${esc(r.who)}${r.ref ? ' &middot; ' + r.ref : ''}</b><small>${esc(r.what)} &middot; ${r.a.join(', ')}${r.day ? ' &middot; ' + r.day : ''} &middot; via ${r.via} &middot; ${r.est}</small></div><div class="st"><i class="${r.st[1]}">${r.st[0]}</i><i class="${r.dep === 'Deposit paid' ? 'g' : 'o'}">${r.dep}</i></div>
   ${r.st[1] !== 'g' ? `<div class="act"><button data-ok="${r.id}">Confirm</button><button class="q" data-msg="${r.id}">Message client</button><button class="q" data-mv="${r.id}">Move</button></div>` : ''}</div>`).join('') || '<p style="color:var(--mut)">Nothing here yet.</p>';
  $$('[data-ok]').forEach(b => b.onclick = () => { const r = OW.find(x => x.id == b.dataset.ok); r.st = ['Confirmed', 'g']; r.fresh = false; renderOwner(); toast('Confirmed. The client gets a message automatically.') });
  $$('[data-msg]').forEach(b => b.onclick = () => toast('Opens a chat with the client'));
  $$('[data-mv]').forEach(b => b.onclick = () => toast('Pick a new time and the client is told automatically'));
}
$$('#otabs button').forEach(b => b.onclick = () => { oTab = b.dataset.o; $$('#otabs button').forEach(x => x.setAttribute('aria-pressed', x === b)); renderOwner() });

/* ---------- footer services: open the booking with that service chosen ---------- */
function svcList(id, type) { $(id).innerHTML = TYPES[type].services.map(s => `<li><button data-fs="${s}" data-ft="${type}">${s}</button></li>`).join('') }
svcList('#fTat', 'tattoo'); svcList('#fPie', 'piercing');
$$('[data-fs]').forEach(b => b.onclick = () => { B.types = [b.dataset.ft]; B.svc = { [b.dataset.ft]: b.dataset.fs }; B.art = {}; B.date = null; B.time = null; B.done = null; B.step = 3; renderWiz(); renderSummary(); goBook() });

/* ---------- init ---------- */
setSkin('brown'); buildFig(); refresh(); buildPierce(); renderWiz(); renderSummary(); renderMocks(); renderOwner(); paintThumbs(); observeReveal();
addEventListener('resize', () => paintFig());
})();
