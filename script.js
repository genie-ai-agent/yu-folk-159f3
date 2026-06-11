import { REGIONS, ARTISTS, TIMELINE } from './data.js';

/* ---------- REGION TABS ---------- */
const tabsEl = document.querySelector('.region-tabs');
const stageEl = document.getElementById('regionStage');

// Romanized large numerals for the showpiece numeral on each region card
const REGION_NUMERAL = ['I', 'II', 'III', 'IV', 'V', 'VI'];

function motifSvg(motif) {
  // Simple motif glyphs in pure SVG, drawn in current color.
  const inner = {
    kolo:  '<circle cx="35" cy="35" r="26" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="35" cy="35" r="4" fill="currentColor"/>'
         + '<circle cx="35" cy="9"  r="3" fill="currentColor"/>'
         + '<circle cx="61" cy="35" r="3" fill="currentColor"/>'
         + '<circle cx="35" cy="61" r="3" fill="currentColor"/>'
         + '<circle cx="9"  cy="35" r="3" fill="currentColor"/>',
    klapa: '<path d="M10 40 Q35 10 60 40" fill="none" stroke="currentColor" stroke-width="2"/>'
         + '<path d="M10 50 Q35 20 60 50" fill="none" stroke="currentColor" stroke-width="2"/>'
         + '<path d="M10 60 Q35 30 60 60" fill="none" stroke="currentColor" stroke-width="2"/>',
    sevdah:'<path d="M35 12 C12 12 12 40 35 56 C58 40 58 12 35 12 Z" fill="none" stroke="currentColor" stroke-width="2"/>'
         + '<path d="M35 26 L35 46" stroke="currentColor" stroke-width="2"/>',
    oro:   '<polygon points="35,8 44,30 68,30 49,45 56,67 35,54 14,67 21,45 2,30 26,30" fill="none" stroke="currentColor" stroke-width="2"/>',
    oberkrainer:'<rect x="12" y="18" width="46" height="34" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>'
         + '<line x1="22" y1="18" x2="22" y2="52" stroke="currentColor" stroke-width="1.4"/>'
         + '<line x1="32" y1="18" x2="32" y2="52" stroke="currentColor" stroke-width="1.4"/>'
         + '<line x1="42" y1="18" x2="42" y2="52" stroke="currentColor" stroke-width="1.4"/>'
         + '<line x1="52" y1="18" x2="52" y2="52" stroke="currentColor" stroke-width="1.4"/>',
    gusle: '<path d="M35 6 L35 50" stroke="currentColor" stroke-width="2"/>'
         + '<ellipse cx="35" cy="54" rx="14" ry="10" fill="none" stroke="currentColor" stroke-width="2"/>'
         + '<path d="M30 8 L40 8" stroke="currentColor" stroke-width="2"/>'
  };
  return `<svg class="motif-svg" viewBox="0 0 70 70" aria-hidden="true">${inner[motif] || ''}</svg>`;
}

function renderTabs(activeId) {
  tabsEl.innerHTML = REGIONS.map((r, i) => `
    <button class="region-tab ${r.id === activeId ? 'active' : ''}"
            role="tab"
            data-id="${r.id}"
            style="--accent:${r.accent}">
      <span class="num">${String(i+1).padStart(2,'0')}</span>
      <span class="nm">${r.name}</span>
      <span class="nv">${r.native}</span>
    </button>
  `).join('');
}

function renderRegion(id) {
  const r = REGIONS.find(x => x.id === id);
  if (!r) return;
  const idx = REGIONS.indexOf(r);
  stageEl.style.setProperty('--accent', r.accent);
  stageEl.innerHTML = `
    <article class="region-card" style="--accent:${r.accent}">
      <div class="region-art" style="background:${r.accent}">
        ${motifSvg(r.motif)}
        <p class="native">${r.native}</p>
        <h3 class="name">${r.name}</h3>
        <p class="blurb">${r.blurb}</p>
        <div class="meta">
          <span>Capital · ${r.capital}</span>
          <span>Republic ${idx + 1} / 6</span>
        </div>
        <div class="big-num">${REGION_NUMERAL[idx]}</div>
      </div>
      <div class="region-body">
        <h3>Living traditions</h3>
        <ul class="tradition-list">
          ${r.traditions.map(t => `
            <li>
              <p class="t-name">${t.name}</p>
              <p class="t-detail">${t.detail}</p>
            </li>`).join('')}
        </ul>
        <p class="inst-row"><strong>Instruments</strong> ${r.instruments.join(' · ')}</p>
      </div>
    </article>
  `;
  // sync tab actives
  tabsEl.querySelectorAll('.region-tab').forEach(b => {
    b.classList.toggle('active', b.dataset.id === id);
  });
  // also re-filter artists to this region for cohesion (only if user hasn't picked 'all')
  // Actually keep artist filter independent so it doesn't surprise; just sync visually.
}

renderTabs(REGIONS[0].id);
renderRegion(REGIONS[0].id);

tabsEl.addEventListener('click', e => {
  const btn = e.target.closest('.region-tab');
  if (!btn) return;
  renderRegion(btn.dataset.id);
});

/* ---------- ARTIST FILTER ---------- */
const chipRow = document.getElementById('chipRow');
const grid = document.getElementById('artistGrid');

const chips = [{ id: 'all', label: 'All' }, ...REGIONS.map(r => ({ id: r.id, label: r.name, accent: r.accent }))];

chipRow.innerHTML = chips.map(c => `
  <button class="chip ${c.id === 'all' ? 'active' : ''}" data-id="${c.id}">${c.label}</button>
`).join('');

function regionAccent(id) {
  const r = REGIONS.find(x => x.id === id);
  return r ? r.accent : 'var(--rust)';
}
function regionName(id) {
  const r = REGIONS.find(x => x.id === id);
  return r ? r.name : '';
}

let io = null;

function renderArtists(filter = 'all') {
  const list = filter === 'all' ? ARTISTS : ARTISTS.filter(a => a.region === filter);
  grid.innerHTML = list.map(a => `
    <article class="artist" style="--accent:${regionAccent(a.region)}">
      <p class="a-region">${regionName(a.region)}</p>
      <h3 class="a-name">${a.name}</h3>
      <div class="a-meta">
        <span>${a.years}</span><span class="sep"></span><span>${a.role}</span>
      </div>
      <p class="a-blurb">${a.blurb}</p>
    </article>
  `).join('');
  observeArtists();
}

chipRow.addEventListener('click', e => {
  const c = e.target.closest('.chip');
  if (!c) return;
  chipRow.querySelectorAll('.chip').forEach(x => x.classList.remove('active'));
  c.classList.add('active');
  renderArtists(c.dataset.id);
});

renderArtists();

/* Reveal-on-scroll for artist cards.
   Also reveal cards already in viewport on first paint, since IntersectionObserver
   only fires after the next layout pass and full-page screenshot tools may capture
   before that happens. */
function observeArtists() {
  if (io) io.disconnect();
  io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
  const vh = window.innerHeight || document.documentElement.clientHeight;
  document.querySelectorAll('.artist').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < vh * 1.1) {
      el.classList.add('in');
    } else {
      // Add 'pre' so the off-screen cards animate in when scrolled to.
      // Without this class they're already visible (default state),
      // so the page is readable even if the observer never fires.
      el.classList.add('pre');
      io.observe(el);
    }
  });
}

/* ---------- TIMELINE ---------- */
const tl = document.getElementById('timelineList');
tl.innerHTML = TIMELINE.map(t => `
  <li>
    <p class="yr">${t.year}</p>
    <p class="tx">${t.text}</p>
  </li>
`).join('');

/* ---------- SMOOTH SCROLL ---------- */
document.querySelectorAll('.topnav a').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
