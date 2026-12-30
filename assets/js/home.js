(() => {
  const id = name => document.getElementById(name);
  const views = Array.from(document.querySelectorAll('[data-screen]'));
  function choose(buttons, selected) {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button === selected));
  }
  function showView(button) {
    choose(views, button);
    const item = button.dataset;
    id('screen').src = item.image;
    id('screen').alt = item.alt;
    id('screen-note').textContent = item.note;
    id('screen').parentElement.classList.toggle('tablet', item.screen === 'ipad');
    id('device-label').textContent = item.label;
  }
  views.forEach(button => button.addEventListener('click', () => showView(button)));
  // Without JavaScript the link simply opens the film.
  id('film-play').addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const link = event.currentTarget;
    const portrait = matchMedia('(max-width:650px)').matches;
    const film = document.createElement('video');
    film.controls = true;
    film.muted = true;
    film.playsInline = true;
    film.poster = link.querySelector('img').currentSrc;
    film.src = portrait ? link.dataset.portrait : link.href;
    film.setAttribute('aria-labelledby', 'film-title');
    // Keep the shape of the chosen film when the phone is turned.
    id('film-stage').classList.add(portrait ? 'portrait' : 'landscape');
    link.replaceWith(film);
    film.focus({ preventScroll: true });
    film.play().catch(() => {});
  });
  const viewer = id('viewer');
  id('enlarge').addEventListener('click', () => {
    id('large').src = id('screen').src;
    id('large').alt = id('screen').alt;
    viewer.showModal();
  });
  id('close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
  });
  // Alte geteilte Links wie ?moment=bei-oma springen zur passenden Szene.
  const moment = { 'bei-oma': 'bei-oma', abholen: 'erinnern', 'zeit-zu-zweit': 'zu-zweit' }[new URL(location.href).searchParams.get('moment')];
  if (moment && !location.hash) id(moment).scrollIntoView({ behavior: 'instant' });
})();

// Ein Donnerstag: Der Scrollstand bestimmt Uhrzeit, Licht und App-Ansicht.
// q läuft von 0 bis 4.76. Der ganze Teil ist die Szene, bis HOLD steht sie, danach blendet sie über.
(() => {
  const id = name => document.getElementById(name);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const day = id('alltag'), stage = id('stage'), root = document.documentElement;
  const HOUR = 68, HOLD = .76, LAST = 4;
  const times = [9.6833, 11.1667, 13.5, 17.8333, 21.6667];
  const view = [9.4, 11.5, 13, 16, 9.1];
  const hills = [['#E3C3A0', '#A9B48C', '#5F8463'], ['#A8C7B0', '#7FA785', '#3F7152'], ['#CDB878', '#94A068', '#4F7450'], ['#4B4A49', '#2F4A44', '#19322C'], ['#1C3733', '#17302B', '#1B3A35']];
  // Sonne und Mond: x, y, x, y als Anteil der Bühne. Abends überlappen sie sich zum Logo.
  const wide = [[.62, .60, 1.25, .9], [.58, .24, 1.1, .5], [.48, .32, .95, .4], [.46, .25, .54, .31], [.47, .2, .55, .26]];
  // Im Hochformat zählt y ab der Oberkante des iPhones.
  const tall = [[.8, -.005, 1.3, 0], [.5, -.055, 1.2, 0], [.84, -.05, 1.15, 0], [.76, -.075, .86, -.055], [.44, -.075, .54, -.055]];
  const clamp = v => Math.max(0, Math.min(1, v));
  const ease = (v, a, b) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
  const mix = (a, b, k) => a + (b - a) * k;
  const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const blend = (a, b, k) => { const x = rgb(a), y = rgb(b); return `rgb(${x.map((v, i) => Math.round(mix(v, y[i], k)))})`; };
  const still = matchMedia('(prefers-reduced-motion:reduce)'), upright = matchMedia('(max-width:860px) and (min-height:521px)');
  const scenes = all('.scene'), clocks = all('.scene time'), skies = all('.sky'), names = all('.phone > b');
  const dot = root.lang === 'da' ? '.' : ':';
  const clock = t => { const m = Math.round(t * 60); return String(Math.floor(m / 60)).padStart(2, '0') + dot + String(m % 60).padStart(2, '0'); };
  const phone = name => { const el = id(name), lunch = el.querySelector('.lunch'), label = lunch.querySelector('span'); return { el, lunch, label, before: label.textContent, cal: el.querySelector('.cal'), now: el.querySelector('.now') }; };
  const mum = phone('phone-mum'), dad = phone('phone-dad');
  const shots = [id('shot-day'), null, id('shot-who'), id('shot-us'), null];
  const top = id('top');
  let W, V, frame = 0, bounds, phoneTop = 0, pairFit = 1, wasDark;

  function circle(name, x, y, r) { const el = id(name); el.setAttribute('cx', x); el.setAttribute('cy', y); el.setAttribute('r', r); }
  function measure() {
    W = stage.clientWidth; V = stage.clientHeight;
    if (upright.matches) {
      // Das iPhone beginnt unter dem längsten Text, frühestens in der Bildschirmmitte.
      phoneTop = Math.max(innerHeight * .51, 76 + 24 + Math.max(...scenes.map(el => el.offsetHeight)));
      stage.style.setProperty('--phone-top', phoneTop + 'px');
    } else {
      // Zwei iPhones müssen neben den Text passen.
      const text = scenes[0].getBoundingClientRect();
      pairFit = (id('phone-dad').parentElement.getBoundingClientRect().right - text.right - 38) / 600;
    }
    const at = el => el.getBoundingClientRect().top + scrollY;
    bounds = { track: day.offsetHeight - V, end: at(day) + day.offsetHeight, light: at(document.querySelector('.morning')) };
    draw();
  }
  function draw() {
    frame = 0;
    const y = scrollY, past = y > bounds.track + 4;
    top.classList.toggle('night', past && y < bounds.light - 40);
    top.classList.toggle('light', y >= bounds.light - 40);
    if (y > bounds.end) return;
    const tallView = upright.matches, q = clamp(y / bounds.track) * (LAST + HOLD);
    const i = Math.min(LAST, Math.floor(q)), j = Math.min(i + 1, LAST);
    let l = q - i;
    // Ohne Bewegung: jede Szene steht sofort in ihrem Endzustand.
    if (still.matches) l = i ? .7 : 0;
    const k = i < LAST ? ease(l, HOLD, 1) : 0;
    const share = n => n === i ? 1 - (i === j ? 0 : k) : n === j ? k : 0;
    scenes.forEach((el, n) => {
      const o = n === i ? 1 - clamp(k * 2.2) : n === j ? clamp(k * 2.2 - 1.2) : 0;
      el.style.opacity = o; el.style.visibility = o ? 'visible' : 'hidden';
    });
    skies.forEach((el, n) => { el.style.opacity = n === i ? 1 : n === j ? k : 0; });
    const dark = i + (k > .5) >= 3;
    if (dark !== wasDark) {
      wasDark = dark;
      root.classList.toggle('is-dark', dark);
      root.style.setProperty('--day-ink', dark ? '#F7F1E5' : '#20382E');
    }
    const t = mix(times[i], times[j], k);
    clocks.forEach((el, n) => { if (n === i || n === j) el.textContent = clock(t); });
    ['hill1', 'hill2', 'hill3'].forEach((name, n) => { id(name).style.fill = blend(hills[i][n], hills[j][n], k); });
    id('trees').style.fill = blend(hills[i][2], hills[j][2], k);
    const glow = i >= 3 ? 1 : i === 2 ? k : 0;
    id('windows').style.fill = blend('#E9DCC4', '#FFCF74', glow);
    id('stars').style.opacity = glow * (tallView ? .3 : .7);
    const orbs = tallView ? tall : wide, base = tallView ? phoneTop : 0, o = orbs[i].map((v, n) => mix(v, orbs[j][n], k)), r = Math.min(W, V) * (tallView ? .08 : .105);
    circle('orb-a', o[0] * W, base + o[1] * V, r); circle('orb-a2', o[0] * W, base + o[1] * V, r);
    circle('orb-b', o[2] * W, base + o[3] * V, r); circle('orb-mix', o[2] * W, base + o[3] * V, r);

    // Zwei iPhones nebeneinander in Szene 1 und 4.
    const pair = Math.max(share(1), share(4));
    const fit = tallView ? 1 : Math.min(1, (V - 130) / 631);
    const scale = mix(fit, tallView ? Math.min(.8, W / 640) : Math.min(fit * .9, pairFit), pair), off = tallView ? 300 * scale / 2 + 5 : 0;
    dad.el.style.transform = `translate(${off * pair}px,${tallView ? 20 * pair : 0}px) scale(${scale})`;
    mum.el.style.transform = `translate(${tallView ? -off * pair : -(300 * scale + 14) * pair}px,${tallView ? 20 * pair : 0}px) scale(${scale})`;
    for (const p of [mum, dad]) p.el.style.transformOrigin = tallView ? '50% 0' : '100% 50%';
    mum.el.style.opacity = pair;
    names.forEach(el => { el.style.opacity = pair; });
    id('demo-note').style.opacity = pair > .5 ? 1 : 0;
    id('demo').style.opacity = pair ? 1 : 0;
    shots.forEach((el, n) => {
      if (!el) return;
      const s = n === i ? 1 - ease(k, 0, .7) : n === j ? ease(k, .3, 1) : 0;
      el.style.opacity = s; el.style.visibility = s ? 'visible' : 'hidden';
      // Im Hochformat fährt die Aufnahme zur entscheidenden Stelle, bei der Einladung bis unter die Antwortleiste.
      const seen = (innerHeight - phoneTop) / scale - 9, room = tallView && n ? Math.max(0, (n === 3 ? 583 : 613) - seen) : 0;
      el.style.transform = `translateY(${-room * (n === i ? ease(l, .1, .5) : n > i ? 0 : 1)}px)`;
    });

    // Erst ändert Mama die Uhrzeit, kurz darauf steht sie auch bei Papa.
    const step = (a, b) => i > 1 ? 1 : i === 1 ? ease(l, a, b) : 0;
    [[mum, step(.12, .34)], [dad, step(.38, .6)]].forEach(([p, m]) => {
      p.lunch.style.transform = `translateY(${m * HOUR / 2}px)`;
      p.label.textContent = m > .5 ? p.label.dataset.after : p.before;
      p.cal.style.transform = `translateY(${-((mix(view[i], view[j], k) - 6) * HOUR - 20)}px)`;
      p.now.style.setProperty('--t', t);
    });
  }
  addEventListener('scroll', () => { frame = frame || requestAnimationFrame(draw); }, { passive: true });
  new ResizeObserver(measure).observe(document.body);
  addEventListener('resize', measure);
  measure();
})();
