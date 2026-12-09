// Homepage motion: scroll-driven scenes, the workflow run, the CRM demo, the capability explorer,
// and the lazy 3D hero. Vanilla JS; every scene degrades to a readable static layout.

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

/* ---------- 3D hero (lazy) ---------- */
const hero3d = $('[data-hero3d]');
if (hero3d) {
  const ok = (() => {
    try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
  })();
  if (ok) {
    const go = () => import('./hero3d.js').then((m) => m.mountHero3D(hero3d)).catch(() => {});
    'requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 900 }) : setTimeout(go, 200);
  }
}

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

// Problem: scattered tools snap into a ring around the AutoFlow hub; lines draw, copy flips.
const pb = $('[data-pb]');
if (pb && !reduced) {
  scenes.push({
    el: pb,
    set(p) {
      const e = smooth(0.18, 0.62, p);
      const l = smooth(0.5, 0.8, p);
      pb.style.setProperty('--e', e.toFixed(4));
      pb.style.setProperty('--l', l.toFixed(4));
      pb.classList.toggle('is-b', e > 0.55);
    },
  });
}
if (pb && reduced) { pb.style.setProperty('--e', 1); pb.style.setProperty('--l', 1); pb.classList.add('is-b'); }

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

/* ---------- Workflow run (Lead → … → Customer) ---------- */
$$('[data-flow]').forEach((flow) => {
  const nodes = $$('.run__node', flow);
  const lines = $$('.run__line', flow);
  let i = 0, timer = 0, hold = 0;
  const set = (n) => {
    i = n;
    flow.style.setProperty('--at', i);
    flow.style.setProperty('--n', nodes.length - 1);
    nodes.forEach((b, k) => {
      b.setAttribute('aria-pressed', String(k === i));
      b.classList.toggle('is-past', k < i);
    });
    lines.forEach((l, k) => l.classList.toggle('is-on', k === i));
  };
  const tick = () => { if (Date.now() > hold) set((i + 1) % nodes.length); };
  nodes.forEach((b, k) => b.addEventListener('click', () => { hold = Date.now() + 8000; set(k); }));
  set(0);
  if (!reduced) whenVisible(flow, () => { clearInterval(timer); timer = setInterval(tick, 2100); }, () => clearInterval(timer), 0.35);
});

/* ---------- Capabilities explorer ---------- */
const cap = $('[data-cap]');
if (cap) {
  const items = $$('[data-cap-item]', cap);
  const scenesV = $$('[data-scene]', cap);
  let cur = 0, auto = 0, touched = false;
  const set = (n) => {
    cur = n;
    items.forEach((it, k) => {
      it.classList.toggle('is-on', k === n);
      $('.cap__btn', it).setAttribute('aria-expanded', String(k === n));
    });
    scenesV.forEach((s, k) => s.classList.toggle('is-on', k === n));
  };
  const stopAuto = () => { touched = true; clearInterval(auto); };
  items.forEach((it, k) => {
    const b = $('.cap__btn', it);
    b.addEventListener('click', () => { stopAuto(); set(k); });
    it.addEventListener('mouseenter', (e) => { if (matchMedia('(hover: hover)').matches) { stopAuto(); set(k); } });
  });
  if (!reduced) whenVisible(cap, () => { if (!touched) { clearInterval(auto); auto = setInterval(() => set((cur + 1) % items.length), 4200); } }, () => clearInterval(auto), 0.3);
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
    while (alive()) {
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
      await wait(3600);
    }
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
