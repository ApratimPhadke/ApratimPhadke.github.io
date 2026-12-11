// The only client JS on the site: theme toggle, mobile menu, project filter, email assembly, lightbox.
const root = document.documentElement;

const themeBtn = document.getElementById('theme-toggle');
themeBtn?.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  const meta = document.querySelector('meta[name="theme-color"]');
  meta?.setAttribute('content', next === 'light' ? '#f3f7f2' : '#08140f');
  try { localStorage.setItem('theme', next); } catch {}
});

const menuBtn = document.querySelector<HTMLButtonElement>('.menu-btn');
const nav = document.getElementById('nav');
menuBtn?.addEventListener('click', () => {
  const open = nav?.classList.toggle('open') ?? false;
  menuBtn.setAttribute('aria-expanded', String(open));
});
nav?.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a')) { nav.classList.remove('open'); menuBtn?.setAttribute('aria-expanded', 'false'); }
});

// Email is assembled here so it is not sitting in the HTML as plain text.
document.querySelectorAll<HTMLElement>('[data-mail]').forEach((el) => {
  const addr = `${el.dataset.u}@${el.dataset.d}`;
  if (el instanceof HTMLAnchorElement) el.href = `mailto:${addr}`;
  if (el.dataset.mail === 'text') el.textContent = addr;
});

// Project filter chips (all items stay visible without JS).
const chips = document.querySelectorAll<HTMLButtonElement>('.chip[data-filter]');
const items = document.querySelectorAll<HTMLElement>('[data-tracks]');
chips.forEach((chip) =>
  chip.addEventListener('click', () => {
    const f = chip.dataset.filter!;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    items.forEach((it) => { it.hidden = f !== 'all' && !(it.dataset.tracks ?? '').split(' ').includes(f); });
    document.dispatchEvent(new Event('filtered'));
    document.getElementById('filter-status')!.textContent =
      f === 'all' ? 'Showing all projects' : `Showing ${document.querySelectorAll('[data-tracks]:not([hidden])').length} projects for ${f}`;
  }),
);

// Lightbox for project images.
const dlg = document.querySelector<HTMLDialogElement>('dialog.lightbox');
if (dlg) {
  const big = dlg.querySelector('img')!;
  const cap = dlg.querySelector('p')!;
  document.querySelectorAll<HTMLAnchorElement>('.gallery a').forEach((a) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      big.src = a.href; big.alt = a.querySelector('img')?.alt ?? ''; cap.textContent = big.alt;
      dlg.showModal();
    }),
  );
  dlg.addEventListener('click', (e) => { if (e.target === dlg || (e.target as HTMLElement).tagName === 'BUTTON') dlg.close(); });
}

// Stage tracker: highlight the section in view.
const tracks = document.querySelectorAll<HTMLAnchorElement>('.tracker a');
if (tracks.length && 'IntersectionObserver' in window) {
  const byId = new Map<string, HTMLAnchorElement>();
  tracks.forEach((a) => byId.set(a.getAttribute('href')!.slice(1), a));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { tracks.forEach((t) => t.classList.remove('on')); byId.get(e.target.id)?.classList.add('on'); }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  byId.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}

// Interactive 3D stack: drag to rotate, tilt with the pointer, hover a layer tag to lift that layer.
const wrap = document.querySelector<HTMLElement>('.stack-wrap');
const stack = wrap?.querySelector<HTMLElement>('.stack');
if (wrap && stack) {
  let drag = false, sx = 0, base = 0, dz = 0;
  wrap.addEventListener('pointerdown', (e) => {
    if ((e.target as HTMLElement).closest('a')) return;
    drag = true; sx = e.clientX; wrap.classList.add('drag'); wrap.setPointerCapture(e.pointerId);
  });
  wrap.addEventListener('pointermove', (e) => {
    if (drag) { dz = base + (e.clientX - sx) * 0.35; stack.style.setProperty('--tz', dz + 'deg'); return; }
    if (e.pointerType !== 'mouse') return;
    const r = wrap.getBoundingClientRect();
    stack.style.setProperty('--tz', dz + ((e.clientX - r.left) / r.width - 0.5) * 14 + 'deg');
    stack.style.setProperty('--ty', ((e.clientY - r.top) / r.height - 0.5) * -10 + 'deg');
  });
  const end = () => { if (drag) { drag = false; base = dz; wrap.classList.remove('drag'); } };
  wrap.addEventListener('pointerup', end);
  wrap.addEventListener('pointercancel', end);
  wrap.addEventListener('pointerleave', () => { if (!drag) { stack.style.setProperty('--ty', '0deg'); stack.style.setProperty('--tz', dz + 'deg'); } });
  wrap.querySelectorAll<HTMLAnchorElement>('.layer-tags a').forEach((a) => {
    const on = () => { stack.dataset.hot = a.dataset.i!; };
    const off = () => { delete stack.dataset.hot; };
    a.addEventListener('mouseenter', on); a.addEventListener('focus', on);
    a.addEventListener('mouseleave', off); a.addEventListener('blur', off);
  });
}

// Flagship index: the sticky 3D preview follows hover, focus and scroll.
const index = document.querySelector<HTMLElement>('.index');
if (index) {
  const projs = [...index.querySelectorAll<HTMLElement>('.proj')];
  const wide = window.matchMedia('(min-width: 62rem)');
  const set = (k: number) => projs.forEach((p, j) => {
    p.querySelector('.shot')?.classList.toggle('on', j === k);
    p.querySelector('.txt')?.classList.toggle('on', j === k);
  });
  projs.forEach((p, k) => {
    const t = p.querySelector<HTMLElement>('.txt')!;
    t.addEventListener('mouseenter', () => wide.matches && set(k));
    t.addEventListener('focusin', () => wide.matches && set(k));
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting && wide.matches) set(projs.indexOf(e.target.closest('.proj') as HTMLElement)); });
    }, { rootMargin: '-42% 0px -50% 0px' });
    projs.forEach((p) => io.observe(p.querySelector('.txt')!));
  }
  document.addEventListener('filtered', () => {
    const k = projs.findIndex((p) => !p.hidden);
    if (k >= 0) set(k);
  });
  index.addEventListener('pointermove', (e) => {
    if (!wide.matches) return;
    const shot = index.querySelector<HTMLElement>('.shot.on');
    if (!shot) return;
    const r = shot.getBoundingClientRect();
    const px = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
    const py = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
    shot.style.setProperty('--ry', -10 + px * 6 + 'deg');
    shot.style.setProperty('--rx', 3 - py * 4 + 'deg');
  });
}

// Smooth reveal: blocks fade up as they enter the viewport (content is fully visible without JS).
const rv = document.querySelectorAll<HTMLElement>('.rv');
if (rv.length) {
  const show = (el: Element) => el.classList.add('in');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    rv.forEach((el) => io.observe(el));
    window.setTimeout(() => rv.forEach(show), 4000);
  } else rv.forEach(show);
}
