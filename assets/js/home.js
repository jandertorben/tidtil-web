(() => {
  const id = name => document.getElementById(name);
  const photos = Array.from(document.querySelectorAll('[data-story]'));
  const views = Array.from(document.querySelectorAll('[data-screen]'));
  function choose(buttons, selected) {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button === selected));
  }
  function showStory(button) {
    const item = button.dataset;
    choose(photos, button);
    const accent = document.createElement('em');
    accent.textContent = item.accent;
    id('title').replaceChildren(item.lead, document.createElement('br'), accent);
    id('copy').textContent = item.copy;
    id('caption').textContent = item.caption;
    id('folio').textContent = item.time;
    id('folio').dateTime = item.time;
    id('scene').src = item.image;
    id('scene').alt = item.alt;
    id('proof-label').textContent = item.link;
    id('story-link').href = item.view === 'pair' ? '#zu-zweit' : '#einblicke';
  }
  function restoreStory() {
    const key = new URL(location.href).searchParams.get('moment');
    showStory(photos.find(button => button.dataset.story === key) || photos[0]);
  }
  photos.forEach(button => button.addEventListener('click', () => {
    showStory(button);
    const url = new URL(location.href);
    url.searchParams.set('moment', button.dataset.story);
    history.replaceState(null, '', url);
  }));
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
  id('story-link').addEventListener('click', () => {
    const selected = photos.find(button => button.getAttribute('aria-pressed') === 'true');
    const view = views.find(button => button.dataset.screen === selected.dataset.view);
    if (view) showView(view);
  });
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
  if (new URL(location.href).searchParams.has('moment')) {
    restoreStory();
    // The story sits below the introduction, so shared links go straight to it.
    if (!location.hash) id('alltag').scrollIntoView({ behavior: 'instant' });
  }
  window.addEventListener('popstate', restoreStory);
})();
