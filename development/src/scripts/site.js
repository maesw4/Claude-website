// AutoFlow Studio — site interactions. Vanilla, no framework.

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const eur = (n) => '€' + Math.round(n).toLocaleString('en-US');

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }),
  { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
);
$$('[data-reveal]').forEach((el) => io.observe(el));

/* ---------- Nav: scrolled state ---------- */
const nav = $('[data-nav]');
// The nav takes the tone of whatever section sits under it (light .paper or dark).
let navTick = 0;
const navTone = () => {
  navTick = 0;
  if (!nav) return;
  nav.classList.toggle('is-scrolled', scrollY > 8);
  const y = nav.offsetHeight + 2;
  const under = document.elementsFromPoint(innerWidth / 2, y).find((el) => !nav.contains(el));
  const tone = under && under.closest('[data-tone]');
  nav.classList.toggle('is-light', tone ? tone.dataset.tone === 'light' : !!(under && under.closest('.paper')));
};
const onScroll = () => { if (!navTick) navTick = requestAnimationFrame(navTone); };
addEventListener('resize', onScroll);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Mega menu ---------- */
$$('[data-mega]').forEach((wrap) => {
  const btn = $('[data-mega-btn]', wrap);
  const panel = $('[data-mega-panel]', wrap);
  let t;
  const open = (v) => { btn.setAttribute('aria-expanded', String(v)); panel.classList.toggle('is-open', v); };
  btn.addEventListener('click', () => open(btn.getAttribute('aria-expanded') !== 'true'));
  wrap.addEventListener('mouseenter', () => { clearTimeout(t); if (matchMedia('(hover: hover)').matches) open(true); });
  wrap.addEventListener('mouseleave', () => { t = setTimeout(() => open(false), 120); });
  wrap.addEventListener('focusout', (e) => { if (!wrap.contains(e.relatedTarget)) open(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { open(false); } });
});

/* ---------- Mobile menu ---------- */
const burger = $('[data-burger]');
const mnav = $('[data-mnav]');
if (burger && mnav) {
  const set = (v) => {
    burger.setAttribute('aria-expanded', String(v));
    burger.setAttribute('aria-label', v ? 'Close menu' : 'Open menu');
    mnav.hidden = !v;
    document.body.classList.toggle('menu-open', v);
  };
  burger.addEventListener('click', () => set(mnav.hidden));
  $$('a', mnav).forEach((a) => a.addEventListener('click', () => set(false)));
  addEventListener('resize', () => { if (innerWidth > 980 && !mnav.hidden) set(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mnav.hidden) set(false); });
}

/* ---------- CRM app mock ---------- */
$$('[data-app]').forEach((app) => {
  const tabs = $$('[data-tab]', app);
  const panels = $$('[data-panel]', app);
  const select = (name, focus = false) => {
    tabs.forEach((t) => {
      const on = t.dataset.tab === name;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    panels.forEach((p) => { p.hidden = p.dataset.panel !== name; });
    app.dataset.current = name;
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => { select(t.dataset.tab); stopAuto(); });
    t.addEventListener('keydown', (e) => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      select(tabs[(i + d + tabs.length) % tabs.length].dataset.tab, true);
      stopAuto();
    });
  });

  // External controls (e.g. feature list on /crm) can drive the mock
  $$(`[data-app-target="${app.id}"]`).forEach((ctl) => {
    ctl.addEventListener('click', () => { select(ctl.dataset.appTab); stopAuto(); });
  });

  // Optional autoplay through tabs until the user interacts
  let auto;
  const stopAuto = () => { clearInterval(auto); auto = null; };
  if (app.hasAttribute('data-autoplay') && !reduced) {
    const order = tabs.map((t) => t.dataset.tab);
    const vis = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !auto && app.dataset.touched !== '1') {
        auto = setInterval(() => {
          const i = order.indexOf(app.dataset.current || order[0]);
          select(order[(i + 1) % order.length]);
        }, 4200);
      } else if (!e.isIntersecting) stopAuto();
    }, { threshold: 0.4 });
    vis.observe(app);
    app.addEventListener('pointerdown', () => { app.dataset.touched = '1'; stopAuto(); });
    app.addEventListener('keydown', () => { app.dataset.touched = '1'; stopAuto(); });
  }

  // Chart draw animation when visible
  new IntersectionObserver(([e], obs) => {
    if (e.isIntersecting) { app.classList.add('is-live'); obs.disconnect(); }
  }, { threshold: 0.3 }).observe(app);

  // --- Kanban drag & drop ---
  const kanban = $('[data-kanban]', app);
  if (kanban) {
    let dragging = null;
    const recalc = () => {
      let open = 0, won = 0;
      $$('.kcol', kanban).forEach((col) => {
        const cards = $$('[data-deal]', col);
        const sum = cards.reduce((a, c) => a + Number(c.dataset.value), 0);
        $('[data-count]', col).textContent = cards.length;
        $('[data-sum]', col).textContent = eur(sum);
        if (col.dataset.stage === 'Won') won += sum; else open += sum;
      });
      $$('[data-kpi="open"]', app).forEach((el) => (el.textContent = eur(open)));
      $$('[data-kpi="won"]', app).forEach((el) => (el.textContent = eur(won)));
      const pipeCount = $('[data-tab="pipeline"] em', app);
      if (pipeCount) pipeCount.textContent = $$('.kcol:not([data-stage="Won"]) [data-deal]', kanban).length;
    };
    const land = (card, list) => {
      list.appendChild(card);
      card.classList.remove('is-landed'); void card.offsetWidth; card.classList.add('is-landed');
      recalc();
    };
    $$('[data-deal]', kanban).forEach((card) => {
      card.addEventListener('dragstart', (e) => {
        dragging = card; card.classList.add('is-drag');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', '');
      });
      card.addEventListener('dragend', () => { card.classList.remove('is-drag'); dragging = null; $$('.is-over', kanban).forEach((l) => l.classList.remove('is-over')); });
      card.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const cols = $$('.kcol', kanban);
        const idx = cols.indexOf(card.closest('.kcol'));
        const next = cols[idx + (e.key === 'ArrowRight' ? 1 : -1)];
        if (next) { land(card, $('[data-drop]', next)); card.focus(); }
      });
    });
    $$('[data-drop]', kanban).forEach((list) => {
      list.addEventListener('dragover', (e) => { if (!dragging) return; e.preventDefault(); list.classList.add('is-over'); });
      list.addEventListener('dragleave', (e) => { if (!list.contains(e.relatedTarget)) list.classList.remove('is-over'); });
      list.addEventListener('drop', (e) => { e.preventDefault(); list.classList.remove('is-over'); if (dragging) land(dragging, list); });
    });
  }

  // --- Contacts search & filter ---
  const search = $('[data-csearch]', app);
  if (search) {
    let filter = 'all';
    const rows = $$('[data-contact]', app);
    const empty = $('[data-cempty]', app);
    const count = $('[data-ccount]', app);
    const apply = () => {
      const q = search.value.trim().toLowerCase();
      let n = 0;
      rows.forEach((r) => {
        const show = (filter === 'all' || r.dataset.status === filter) && (!q || r.dataset.q.includes(q));
        r.hidden = !show; if (show) n++;
      });
      empty.hidden = n > 0;
      count.textContent = n;
    };
    search.addEventListener('input', apply);
    $$('[data-cfilter]', app).forEach((chip) => chip.addEventListener('click', () => {
      filter = chip.dataset.cfilter;
      $$('[data-cfilter]', app).forEach((c) => c.classList.toggle('is-on', c === chip));
      apply();
    }));
  }

  // --- Tasks ---
  const boxes = $$('[data-task]', app);
  if (boxes.length) {
    const upd = () => {
      const done = boxes.filter((b) => b.checked).length;
      $('[data-tdone]', app).textContent = done;
      $('[data-tbar]', app).style.width = (done / boxes.length) * 100 + '%';
      const open = boxes.length - done;
      $$('[data-kpi="tasks"]', app).forEach((el) => (el.textContent = open));
      const tc = $('[data-tab="tasks"] em', app); if (tc) tc.textContent = open;
    };
    boxes.forEach((b) => b.addEventListener('change', () => { b.closest('.task').classList.toggle('is-done', b.checked); upd(); }));
  }
});

/* ---------- Run logs ---------- */
$$('[data-runlog]').forEach((log) => {
  const rows = $$('[data-step]', log);
  const stateText = $('[data-state-text]', log);
  let timers = [];
  const reset = () => {
    timers.forEach(clearTimeout); timers = [];
    rows.forEach((r) => r.classList.remove('is-active', 'is-done'));
    log.dataset.status = 'queued'; stateText.textContent = 'Queued';
  };
  const play = () => {
    reset();
    if (reduced) {
      rows.forEach((r) => r.classList.add('is-done'));
      log.dataset.status = 'done'; stateText.textContent = 'Completed';
      return;
    }
    log.dataset.status = 'running'; stateText.textContent = 'Running';
    rows.forEach((r, i) => {
      timers.push(setTimeout(() => {
        if (i > 0) { rows[i - 1].classList.remove('is-active'); rows[i - 1].classList.add('is-done'); }
        r.classList.add('is-active');
      }, 350 + i * 650));
    });
    timers.push(setTimeout(() => {
      const last = rows[rows.length - 1];
      last.classList.remove('is-active'); last.classList.add('is-done');
      log.dataset.status = 'done'; stateText.textContent = 'Completed';
    }, 350 + rows.length * 650));
  };
  new IntersectionObserver(([e], obs) => {
    if (e.isIntersecting) { play(); obs.disconnect(); }
  }, { threshold: 0.45 }).observe(log);
  $('[data-replay]', log)?.addEventListener('click', play);
});

/* ---------- Home intake → audit ---------- */
const intake = $('[data-intake]');
if (intake) {
  const input = $('input', intake);
  $$('[data-example]').forEach((b) => b.addEventListener('click', () => { input.value = b.dataset.example; input.focus(); }));
  intake.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = input.value.trim();
    location.href = '/audit' + (v ? '?need=' + encodeURIComponent(v) : '');
  });
}

/* ---------- Toggle groups (e.g. CRM audience switch) ---------- */
$$('[data-toggle-group]').forEach((group) => {
  const btns = $$('[data-toggle]', group);
  const scope = group.closest('[data-toggle-scope]') || group;
  btns.forEach((b) => b.addEventListener('click', () => {
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    $$('[data-toggle-pane]', scope).forEach((p) => { p.hidden = p.dataset.togglePane !== b.dataset.toggle; });
  }));
});

/* ---------- Audit form (multi-step) ---------- */
const form = $('[data-audit]');
if (form) {
  const steps = $$('[data-astep]', form);
  const bar = $('[data-abar]', form);
  const label = $('[data-alabel]', form);
  let cur = 0;
  const need = new URLSearchParams(location.search).get('need');
  if (need) { const ta = $('textarea[name="details"]', form); if (ta) ta.value = need; }

  const show = (i) => {
    cur = i;
    steps.forEach((s, j) => { s.hidden = j !== i; });
    bar.style.width = ((i + 1) / steps.length) * 100 + '%';
    label.textContent = `Step ${i + 1} of ${steps.length}`;
    const first = $('input, textarea, select, button', steps[i]);
    if (first && i > 0) first.focus({ preventScroll: true });
  };
  const err = (step, msg) => {
    const box = $('[data-aerr]', step);
    box.textContent = msg || '';
    box.hidden = !msg;
  };
  const validate = (i) => {
    const s = steps[i];
    if (i === 0 && !$$('input[name="goal"]:checked', s).length) { err(s, 'Pick at least one thing you want gone.'); return false; }
    if (i === 1 && !$('input[name="size"]:checked', s)) { err(s, 'Choose your team size.'); return false; }
    if (i === 2) {
      const bad = $$('input[required]', s).find((f) => !f.checkValidity());
      if (bad) { err(s, bad.type === 'email' ? 'Enter a valid work email.' : 'Fill in your name and email.'); bad.focus(); return false; }
    }
    err(s, '');
    return true;
  };
  $$('[data-anext]', form).forEach((b) => b.addEventListener('click', () => { if (validate(cur)) show(cur + 1); }));
  $$('[data-aback]', form).forEach((b) => b.addEventListener('click', () => show(cur - 1)));
  const submit = $('[data-asubmit]', form);
  const submitHTML = submit.innerHTML;
  const fieldStep = { goal: 0, size: 1, details: 1, name: 2, email: 2 };
  const fail = (msg, field) => {
    const i = fieldStep[field] ?? cur;
    if (i !== cur) show(i);
    const box = $('[data-aerr]', steps[i]);
    box.textContent = msg + ' ';
    if (!field) {
      // Delivery failed: always leave a way through.
      const a = document.createElement('a');
      a.href = form.dataset.booking; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = 'Book in the calendar instead ↗';
      box.append(a);
    }
    box.hidden = false;
    if (field) $(`[name="${field}"]`, steps[i])?.focus();
  };
  let sending = false;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending || !validate(cur)) return;
    const data = new FormData(form);
    const goals = data.getAll('goal');
    const payload = {
      goals,
      size: data.get('size') || '',
      details: data.get('details') || '',
      name: data.get('name') || '',
      email: data.get('email') || '',
      company: data.get('company') || '',
      phone: data.get('phone') || '',
      website: data.get('website') || '',
      page: location.pathname + location.search,
    };

    sending = true;
    submit.disabled = true;
    submit.setAttribute('aria-busy', 'true');
    submit.textContent = 'Sending…';
    let res, body = {};
    try {
      res = await fetch('/api/audit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      body = await res.json().catch(() => ({}));
    } catch { /* network error: handled below */ }
    sending = false;
    submit.disabled = false;
    submit.removeAttribute('aria-busy');
    submit.innerHTML = submitHTML;

    if (!res || !res.ok || !body.ok) {
      fail(body.error || 'Something went wrong sending your request.', body.field);
      return;
    }
    $('[data-aname]').textContent = String(payload.name).trim().split(' ')[0] || 'there';
    $('[data-agoals]').textContent = goals.length ? goals.join(', ').toLowerCase() : 'your workflows';
    form.hidden = true;
    $('[data-adone]').hidden = false;
    $('[data-adone]').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  });
  show(0);
}

/* ---------- Films: muted loops + shared player ---------- */
const modal = $('[data-vmodal]');
if (modal) {
  const mv = $('[data-vmodal-video]', modal);
  const mt = $('[data-vmodal-title]', modal);
  let opener = null;
  const close = () => { mv.pause(); modal.close(); };
  $$('[data-film]').forEach((b) => b.addEventListener('click', () => {
    opener = b;
    mt.textContent = b.dataset.filmTitle || '';
    if (mv.getAttribute('src') !== b.dataset.film) { mv.src = b.dataset.film; mv.poster = b.dataset.filmPoster || ''; }
    modal.showModal();
    mv.currentTime = 0;
    mv.play().catch(() => {});
  }));
  $('[data-vmodal-close]', modal).addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  modal.addEventListener('close', () => { mv.pause(); opener?.focus({ preventScroll: true }); });
}

// Muted loops play only while visible, and never with reduced motion or data saver on.
const loops = $$('[data-film-loop]');
const saveData = navigator.connection && navigator.connection.saveData;
if (loops.length && !reduced && !saveData && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    const v = en.target;
    if (en.isIntersecting) {
      v.preload = 'auto';
      v.play().then(() => v.classList.add('is-playing')).catch(() => {});
    } else v.pause();
  }), { threshold: 0.25 });
  loops.forEach((v) => io.observe(v));
}

/* ---------- Current year etc. ---------- */
document.documentElement.classList.add('js-ready');
