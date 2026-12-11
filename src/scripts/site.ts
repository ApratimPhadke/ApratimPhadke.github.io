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
