"use strict";
document.documentElement.classList.remove("no-js");
const $ = (s) => document.querySelector(s),
  $$ = (s) => document.querySelectorAll(s);
const { stories, screens, ui } = JSON.parse($("#day-data").textContent);
const rail = $(".moments"),
  viewer = $("#viewer"),
  burger = $("#burger");
const language = document.documentElement.lang;
const update = () => {
  $("#back").disabled = rail.scrollLeft < 2;
  $("#forward").disabled =
    rail.scrollWidth - rail.clientWidth - rail.scrollLeft < 2;
};
function shift(n) {
  rail.scrollBy({
    left: n * (rail.children[1].offsetLeft - rail.children[0].offsetLeft),
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}
$("#back").onclick = () => shift(-1);
$("#forward").onclick = () => shift(1);
rail.onscroll = update;
new ResizeObserver(update).observe(rail);
update();
let index = 0,
  scene = false;
function show(i, mode = scene) {
  scene = mode;
  const collection = scene ? stories : screens;
  index = (i + collection.length) % collection.length;
  const a = collection[index];
  $(".picture").className =
    "picture" + (scene ? " scene" : index === 5 ? " tabletview" : "");
  const shot = $("#shot");
  shot.src = a.src;
  shot.alt = scene ? a.title : "TidTil – " + a.title;
  if (scene) {
    shot.setAttribute("aria-describedby", "ai-viewer-note");
  } else {
    shot.removeAttribute("aria-describedby");
  }
  const preview = ui.preview && (scene ? [1, 2, 3].includes(index) : [2, 3].includes(index));
  const label = scene
    ? a.time + (language === "de" ? " Uhr" : "")
    : index === 5
      ? ui.pad
      : ui.phone;
  const germanExample =
    language !== "de" && !scene && a.src.startsWith("/start/");
  $("#topic").textContent = [
    label,
    preview ? ui.preview : "",
    germanExample ? ui.sample : "",
  ]
    .filter(Boolean)
    .join(" · ");
  $("#viewerTitle").textContent = a.title;
  $("#explain").textContent = a.text;
  $("#counter").textContent = index + 1 + " / " + collection.length;
  $(".fromStory").hidden = !scene;
  if (!viewer.open) viewer.showModal();
  viewer.scrollTop = 0;
}
$$("[data-tour]").forEach(
  (b) => (b.onclick = () => show(+b.dataset.tour, false)),
);
$$("[data-story]").forEach(
  (b) => (b.onclick = () => show(+b.dataset.story, true)),
);
$(".fromStory").onclick = () => {
  show(stories[index].screen, false);
  $("#after").focus();
};
$(".close").onclick = () => viewer.close();
$("#before").onclick = () => show(index - 1);
$("#after").onclick = () => show(index + 1);
viewer.onclick = (e) => {
  if (e.target === viewer) viewer.close();
};
viewer.onkeydown = (e) => {
  if (e.key === "ArrowRight") show(index + 1);
  if (e.key === "ArrowLeft") show(index - 1);
};
let sx, sy;
viewer.ontouchstart = (e) => {
  sx = e.touches[0].clientX;
  sy = e.touches[0].clientY;
};
viewer.ontouchend = (e) => {
  let dx = e.changedTouches[0].clientX - sx,
    dy = e.changedTouches[0].clientY - sy;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5)
    show(index - Math.sign(dx));
};
const nav = $("#menu");
const mobileNav = matchMedia("(max-width: 880px)");
const menuIsOpen = () => burger.getAttribute("aria-expanded") === "true";
function menu(open, restoreFocus = false) {
  nav.classList.toggle("show", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? ui.closemenu : ui.openmenu);
  if (open) nav.querySelector("a[href]")?.focus();
  if (restoreFocus) burger.focus();
}
burger.onclick = () => menu(!menuIsOpen());
document.addEventListener("focusin", (event) => {
  if (menuIsOpen() && event.target !== burger && !nav.contains(event.target)) menu(false);
});
document.addEventListener("click", (event) => {
  if (menuIsOpen() && !event.target.closest("#burger, #menu")) {
    menu(false, nav.contains(document.activeElement));
  }
});
nav.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!menuIsOpen() || !link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;
  menu(false);
  const heading = target.querySelector("h1, h2") || target;
  if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
  requestAnimationFrame(() => heading.focus({ preventScroll: true }));
});
document.addEventListener("keydown", (event) => {
  if (!menuIsOpen()) return;
  const reverseFromFirstLink = event.key === "Tab" && event.shiftKey &&
    document.activeElement === nav.querySelector("a[href]");
  if (event.key === "Escape" || reverseFromFirstLink) {
    event.preventDefault();
    menu(false, true);
  }
});
mobileNav.addEventListener("change", (event) => {
  if (!event.matches && menuIsOpen()) menu(false);
});
$$("[data-plan]").forEach(
  (b) =>
    (b.onclick = () => {
      $$("[data-plan]").forEach((btn) =>
        btn.setAttribute("aria-pressed", String(btn === b)),
      );
      $(".cost strong").textContent = b.dataset.price;
      $(".cost span").textContent = b.dataset.unit;
      $("#costnote").textContent = b.dataset.note;
    }),
);
const anchors = {
  alltag: "today",
  funktionen: "features",
  preise: "pricing",
  fragen: "faq",
  demo: "features",
  soon: "features",
};
function previousLink() {
  const id = anchors[location.hash.slice(1)];
  if (typeof id === "string") document.getElementById(id)?.scrollIntoView();
}
window.addEventListener("hashchange", previousLink);
previousLink();
// Der Film ist rein dekorativ. Ohne Autostart bleibt das ursprüngliche Foto stehen.
function familienfilm() {
  const film = $("#film"),
    taste = $("#filmTaste"),
    stand = taste.querySelector(".stand");
  if (!film.canPlayType('video/mp4; codecs="avc1.640028"')) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const sparsam = () => still.matches || navigator.connection?.saveData;
  let sichtbar = false,
    gewollt = !sparsam(),
    nr = 0;
  film.muted = true;
  taste.hidden = false;
  function status() {
    const spielt = !film.paused;
    taste.classList.toggle("laeuft", spielt);
    taste.setAttribute("aria-label", spielt ? ui.pause : ui.play);
  }
  function sync() {
    const id = ++nr;
    if (!gewollt || document.hidden || !sichtbar || viewer.open) {
      film.pause();
      return;
    }
    if (!film.hasAttribute("src")) film.src = "/start/bilder/familienfilm.mp4";
    film.play().catch(() => {
      if (id === nr) {
        gewollt = false;
        status();
      }
    });
  }
  film.addEventListener("playing", () => {
    film.classList.add("bereit");
    status();
  });
  film.addEventListener("pause", status);
  film.addEventListener("timeupdate", () => {
    if (film.duration)
      stand.setAttribute(
        "stroke-dashoffset",
        1 - film.currentTime / film.duration,
      );
  });
  film.addEventListener("error", () => {
    gewollt = false;
    film.classList.remove("bereit");
    taste.hidden = true;
  });
  taste.addEventListener("click", () => {
    gewollt = film.paused;
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pageshow", sync);
  still.addEventListener("change", () => {
    if (sparsam()) {
      gewollt = false;
      sync();
    }
  });
  new MutationObserver(sync).observe(viewer, {
    attributes: true,
    attributeFilter: ["open"],
  });
  new IntersectionObserver(
    ([entry]) => {
      sichtbar = entry.isIntersecting;
      sync();
    },
    { rootMargin: "-65px 0px 0px 0px" },
  ).observe($(".landscape"));
}
familienfilm();
