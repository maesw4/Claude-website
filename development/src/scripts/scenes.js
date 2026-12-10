// Page motion. Rule: something moves only when something happens (a run executes, a task is automated,
// a balloon is placed). Each plays once and stops. Vanilla JS; every scene degrades to a static layout.

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- Visibility helper ---------- */
const whenVisible = (el, on, off, threshold = 0.2) => {
  new IntersectionObserver(([e]) => (e.isIntersecting ? on() : off && off()), { threshold }).observe(el);
};

/* ---------- Scroll-driven scenes ---------- */
const scenes = [];
const progress = (el) => {
  const r = el.getBoundingClientRect();
  const total = r.height - innerHeight;
  return { p: total > 0 ? clamp(-r.top / total) : 0, on: r.bottom > 0 && r.top < innerHeight };
};
let ticking = 0;
const runScenes = () => {
  ticking = 0;
  scenes.forEach((s) => { const { p, on } = progress(s.el); if (on || s.always) s.set(p); });
};
const queue = () => { if (!ticking) ticking = requestAnimationFrame(runScenes); };
if (!reduced) {
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', () => { scenes.forEach((s) => s.resize && s.resize()); queue(); });
}

// Film: grows from a framed card to full width while the page dims to "cinema", then lifts back to light.
$$('[data-fx]').forEach((fx) => {
  if (reduced) return;
  scenes.push({
    el: fx,
    set(p) {
      const grow = smooth(0.02, 0.42, p);
      const dark = smooth(0.08, 0.4, p) * (1 - smooth(0.78, 0.98, p));
      fx.style.setProperty('--g', grow.toFixed(4));
      fx.style.setProperty('--k', dark.toFixed(4));
      fx.dataset.tone = dark > 0.5 ? 'dark' : 'light';
    },
  });
});

// Hero: the spreadsheet imports itself into the CRM (desktop only).
const xs = $('[data-xs]');
if (xs) {
  const wide = matchMedia('(min-width: 961px) and (min-height: 620px)');
  const rows = $$('.xr--data', xs);
  const deals = rows.length - 1; // the last row is the broken TOTAL
  const count = $('[data-xs-count]', xs);
  const mode = () => xs.classList.toggle('is-scene', wide.matches && !reduced);
  mode();
  wide.addEventListener('change', () => { mode(); queue(); });
  scenes.push({
    el: xs,
    set(p) {
      if (!xs.classList.contains('is-scene')) return;
      let done = 0;
      rows.forEach((r, i) => {
        const a = 0.07 + i * 0.045;
        const q = smooth(a, a + 0.07, p);
        r.style.setProperty('--q', q.toFixed(3));
        r.classList.toggle('is-picked', q > 0.01 && q < 0.99);
        if (i < deals && q > 0.6) done++;
      });
      count.textContent = done;
      const m = smooth(0.04, 0.09, p) * (1 - smooth(0.5, 0.58, p));
      const sh = smooth(0.46, 0.64, p);
      const c = smooth(0.52, 0.76, p);
      xs.style.setProperty('--m', m.toFixed(3));
      xs.style.setProperty('--s', sh.toFixed(3));
      xs.style.setProperty('--c', c.toFixed(3));
      xs.classList.toggle('is-importing', m > 0.02);
      xs.classList.toggle('is-crm', c > 0.6);
    },
  });
}

// How it works: vertical scroll drives a horizontal track of steps.
$$('[data-hw]').forEach((hw) => {
  const track = $('.hw__track', hw);
  const view = $('.hw__viewport', hw);
  const cards = $$('.hw__card', hw);
  const wide = matchMedia('(min-width: 861px)');
  let dist = 0;
  const resize = () => {
    if (reduced || !wide.matches) { hw.style.height = ''; track.style.transform = ''; hw.classList.remove('is-h'); return; }
    hw.classList.add('is-h');
    dist = Math.max(0, track.scrollWidth - view.clientWidth);
    hw.style.height = `${dist + innerHeight * 1.15}px`;
  };
  resize();
  wide.addEventListener('change', () => { resize(); queue(); });
  if (!reduced) {
    scenes.push({
      el: hw,
      resize,
      set(p) {
        if (!wide.matches) {
          // vertical: fill the rail as the steps pass
          const r = hw.getBoundingClientRect();
          const q = clamp((innerHeight * 0.6 - r.top) / r.height);
          hw.style.setProperty('--p', q.toFixed(4));
          cards.forEach((c) => c.classList.toggle('is-on', c.getBoundingClientRect().top < innerHeight * 0.7));
          return;
        }
        const q = smooth(0.04, 0.96, p);
        track.style.transform = `translate3d(${-q * dist}px,0,0)`;
        hw.style.setProperty('--p', q.toFixed(4));
        const at = Math.round(q * (cards.length - 1));
        cards.forEach((c, i) => c.classList.toggle('is-on', i <= at));
      },
    });
    // the vertical variant measures against the viewport, so run it whenever visible
    scenes[scenes.length - 1].always = false;
  } else cards.forEach((c) => c.classList.add('is-on'));
});
queue();

/* ---------- Capabilities explorer ---------- */
const cap = $('[data-cap]');
if (cap) {
  const items = $$('[data-cap-item]', cap);
  const scenesV = $$('[data-scene]', cap);
  let cur = 0;
  const set = (n) => {
    cur = n;
    items.forEach((it, k) => {
      it.classList.toggle('is-on', k === n);
      $('.cap__btn', it).setAttribute('aria-expanded', String(k === n));
    });
    scenesV.forEach((s, k) => s.classList.toggle('is-on', k === n));
  };
  items.forEach((it, k) => {
    const b = $('.cap__btn', it);
    b.addEventListener('click', () => set(k));
    it.addEventListener('mouseenter', (e) => { if (matchMedia('(hover: hover)').matches) set(k); });
  });
}

/* ---------- CRM demo ---------- */
const demo = $('[data-crm-demo]');
if (demo) {
  const board = $('[data-board]', demo);
  const tasks = $('[data-tasks]', demo);
  const chart = $('[data-chart]', demo);
  const toasts = $('[data-toasts]', demo);
  const kpi = Object.fromEntries($$('[data-k]', demo).map((el) => [el.dataset.k, el]));
  const snap = { board: board.innerHTML, tasks: tasks.innerHTML, chart: chart.innerHTML, kpi: Object.fromEntries(Object.entries(kpi).map(([k, el]) => [k, el.dataset.v])) };
  const fmt = (k, v) => (k === 'pipe' ? '€' + Math.round(v).toLocaleString('en-US') : String(Math.round(v)));
  const count = (k, to) => {
    const el = kpi[k];
    const from = +el.dataset.v;
    el.dataset.v = to;
    el.classList.remove('is-bump'); void el.offsetWidth; el.classList.add('is-bump');
    const t0 = performance.now();
    const step = (t) => {
      const q = clamp((t - t0) / 700);
      el.textContent = fmt(k, from + (to - from) * (1 - Math.pow(1 - q, 3)));
      if (q < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const toast = (html, kind = '') => {
    const t = document.createElement('div');
    t.className = `cd__toast ${kind}`;
    t.innerHTML = html;
    toasts.prepend(t);
    requestAnimationFrame(() => t.classList.add('is-in'));
    setTimeout(() => { t.classList.remove('is-in'); setTimeout(() => t.remove(), 500); }, 2600);
  };
  const colCount = () => $$('.cd__col', board).forEach((c) => { $('.cd__colh i', c).textContent = $$('.cd__deal', c).length; });
  const flip = (el, dest, before) => {
    const a = el.getBoundingClientRect();
    before ? dest.insertBefore(el, before) : dest.appendChild(el);
    const b = el.getBoundingClientRect();
    el.animate(
      [{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) rotate(-2deg)`, boxShadow: '0 18px 40px -12px rgba(60,30,120,.35)' }, { transform: 'none' }],
      { duration: 900, easing: 'cubic-bezier(.2,.7,.2,1)' },
    );
  };
  const reset = () => {
    board.innerHTML = snap.board; tasks.innerHTML = snap.tasks; chart.innerHTML = snap.chart;
    Object.entries(snap.kpi).forEach(([k, v]) => { kpi[k].dataset.v = v; kpi[k].textContent = fmt(k, +v); });
  };

  let playing = false, runId = 0;
  const play = async () => {
    const id = ++runId;
    const alive = () => playing && id === runId;
    if (alive()) {
      reset();
      await wait(900); if (!alive()) return;
      // 1 · a contact arrives from the web form
      const lead = $('[data-col="lead"]', board);
      const card = document.createElement('div');
      card.className = 'cd__deal is-new';
      card.innerHTML = '<b>Hendriks Bakkerij</b><span>Noor Hendriks · web form</span><em>€4,800</em>';
      lead.insertBefore(card, $('.cd__deal', lead));
      colCount();
      count('pipe', +kpi.pipe.dataset.v + 4800);
      toast('<i class="cd__ic">+</i><span><b>New contact</b> Noor Hendriks, from your web form</span>');
      await wait(2000); if (!alive()) return;
      // 2 · a deal moves to Won
      const mover = $('.is-mover', board);
      const won = $('[data-col="won"]', board);
      flip(mover, won, $('.cd__deal', won));
      mover.classList.add('is-won');
      colCount();
      count('won', +kpi.won.dataset.v + 1);
      count('pipe', +kpi.pipe.dataset.v - 15200);
      const bars = $$('i', chart);
      bars[bars.length - 1].style.height = '84%';
      bars[bars.length - 1].classList.add('is-hot');
      toast('<i class="cd__ic cd__ic--won">€</i><span><b>Deal won</b> Visser Installaties · €15,200</span>', 'is-won');
      await wait(2200); if (!alive()) return;
      // 3 · a task is completed
      const tgt = $('.is-target', tasks);
      tgt.classList.add('is-done');
      $('em', tgt).textContent = 'Done';
      count('tasks', +kpi.tasks.dataset.v - 1);
      await wait(1500); if (!alive()) return;
      // 4 · a follow-up is set for the new contact
      card.classList.add('has-follow');
      toast('<i class="cd__ic cd__ic--auto">↻</i><span><b>Follow-up set</b> Noor Hendriks · Tue 09:00</span>', 'is-auto');
    }
    playing = false;
  };
  if (reduced) {
    // show a meaningful still: the won deal and the ticked task
    const mover = $('.is-mover', board); const won = $('[data-col="won"]', board);
    won.insertBefore(mover, $('.cd__deal', won)); mover.classList.add('is-won'); colCount();
    $('.is-target', tasks).classList.add('is-done');
  } else {
    whenVisible(demo, () => { if (!playing) { playing = true; play(); } }, () => { playing = false; runId++; }, 0.35);
  }
}

/* ---------- Count-up figures ---------- */
const counters = $$('[data-count]');
if (counters.length && !reduced) {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    io.unobserve(en.target);
    const el = en.target;
    const text = el.firstChild && el.firstChild.nodeType === 3 ? el.firstChild : null;
    if (!text) return;
    const full = text.nodeValue;
    const m = full.match(/\d[\d,]*(\.\d+)?/);
    if (!m || /\d\s*[–-]\s*\d/.test(full)) return;
    const target = parseFloat(m[0].replace(/,/g, ''));
    const dec = m[1] ? m[1].length - 1 : 0;
    const t0 = performance.now();
    const step = (t) => {
      const q = clamp((t - t0) / 1200);
      const v = target * (1 - Math.pow(1 - q, 3));
      const str = dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');
      text.nodeValue = full.slice(0, m.index) + str + full.slice(m.index + m[0].length);
      if (q < 1) requestAnimationFrame(step); else text.nodeValue = full;
    };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  counters.forEach((c) => io.observe(c));
}

/* ---------- Ledger: each chore is struck through in turn, then the total drops ---------- */
$$('[data-ledger]').forEach((t) => {
  if (reduced) { t.classList.add('is-done'); return; }
  new IntersectionObserver(([e], obs) => {
    if (!e.isIntersecting) return;
    obs.disconnect();
    t.classList.add('is-run');
    const rows = $$('tbody tr', t);
    setTimeout(() => t.classList.add('is-done'), 500 + rows.length * 420);
  }, { threshold: 0.55 }).observe(t);
});

/* ---------- Balloons: placed once, in order, when the figure is in view ---------- */
$$('[data-balloons]').forEach((f) => {
  if (reduced) { f.classList.add('is-in'); return; }
  new IntersectionObserver(([e], obs) => { if (e.isIntersecting) { f.classList.add('is-in'); obs.disconnect(); } }, { threshold: 0.3 }).observe(f);
});
