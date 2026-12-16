"use strict";

const body = document.body;
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const compact = window.matchMedia("(max-width: 760px)");
body.classList.add("has-js");

/* ---------- Preloader ---------- */
(() => {
  const counter = document.querySelector("[data-count]");
  const heroImage = document.querySelector(".hero-media img");
  let shown = 0;
  let target = 30;
  let done = false;
  const start = performance.now();

  function finish() {
    if (done) return;
    done = true;
    target = 100;
  }

  function tick(now) {
    // Creep towards 90% while loading, then run to 100% once the hero image is ready.
    if (!done) target = Math.min(90, 30 + (now - start) / 25);
    shown += (target - shown) * (motion.matches ? 1 : 0.12);
    if (target - shown < 0.5) shown = target;
    counter.textContent = Math.round(shown);
    if (shown >= 100) {
      body.classList.add("is-loaded");
      body.classList.remove("is-loading");
      document.dispatchEvent(new Event("site:loaded"));
      return;
    }
    requestAnimationFrame(tick);
  }

  if (heroImage.complete) finish();
  else {
    heroImage.addEventListener("load", finish, {once: true});
    heroImage.addEventListener("error", finish, {once: true});
  }
  setTimeout(finish, 3500); // never hold the page for long
  requestAnimationFrame(tick);
})();

/* ---------- Header and full-screen menu ---------- */
const header = document.querySelector(".site-header");
const menu = document.querySelector("#menu");
const menuToggle = document.querySelector(".menu-toggle");
const menuWord = menuToggle.querySelector(".menu-word");

function setMenu(open) {
  header.classList.toggle("menu-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuWord.textContent = open ? menuWord.dataset.close : menuWord.dataset.open;
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  body.style.overflow = open ? "hidden" : "";
  if (open) {
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add("is-open"));
  } else {
    menu.classList.remove("is-open");
    setTimeout(() => { if (!menu.classList.contains("is-open")) menu.hidden = true; }, 800);
  }
}

menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
menu.addEventListener("click", (event) => { if (event.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuToggle.focus();
  }
});

let lastY = window.scrollY;
function updateHeader() {
  const y = window.scrollY;
  const menuOpen = menuToggle.getAttribute("aria-expanded") === "true";
  header.classList.toggle("is-solid", y > 60);
  header.classList.toggle("is-hidden", !menuOpen && y > 400 && y > lastY + 2);
  if (y < lastY - 2 || y <= 400) header.classList.remove("is-hidden");
  lastY = y;
}

/* ---------- Hero video ---------- */
const hero = document.querySelector(".hero");
const heroMedia = hero.querySelector(".hero-media");
const heroVideo = hero.querySelector(".hero-video");
let heroVisible = true;

function videoEligible() {
  const connection = navigator.connection;
  return !motion.matches && !connection?.saveData && !["slow-2g", "2g"].includes(connection?.effectiveType);
}

function updateHeroVideo() {
  if (!heroVisible || !videoEligible() || document.hidden) {
    heroVideo.pause();
    return;
  }
  if (!heroVideo.getAttribute("src")) {
    const connection = navigator.connection;
    const wideDisplay = window.innerWidth >= 1440 && window.innerWidth * window.devicePixelRatio >= 3000;
    const fastConnection = connection?.effectiveType === "4g" && connection.downlink >= 8;
    if (!heroVideo.canPlayType("video/mp4")) heroVideo.src = heroVideo.dataset.fallbackVideo;
    else if (compact.matches) heroVideo.src = heroVideo.dataset.mobileVideo;
    else heroVideo.src = wideDisplay && fastConnection ? heroVideo.dataset.wideVideo : heroVideo.dataset.video;
  }
  if (heroVideo.paused) heroVideo.play().catch(() => heroVideo.classList.remove("is-playing"));
}

heroVideo.addEventListener("playing", () => heroVideo.classList.add("is-playing"));
heroVideo.addEventListener("error", () => {
  const source = heroVideo.getAttribute("src");
  if (source === heroVideo.dataset.wideVideo) heroVideo.src = heroVideo.dataset.video;
  else if (source !== heroVideo.dataset.fallbackVideo) heroVideo.src = heroVideo.dataset.fallbackVideo;
  else return;
  updateHeroVideo();
});
new IntersectionObserver(([entry]) => { heroVisible = entry.isIntersecting; updateHeroVideo(); }, {threshold: 0.1}).observe(hero);
document.addEventListener("visibilitychange", updateHeroVideo);

/* ---------- Scroll-driven effects ---------- */
const prologueTitle = document.querySelector(".split-words");
const words = [];
if (prologueTitle) {
  const text = prologueTitle.textContent.trim().split(/\s+/);
  prologueTitle.textContent = "";
  text.forEach((word, index) => {
    const span = document.createElement("span");
    span.className = "w";
    span.textContent = word.replace(/ /g, " ");
    prologueTitle.append(span, index < text.length - 1 ? " " : "");
    words.push(span);
  });
}
const parallaxItems = [...document.querySelectorAll("[data-parallax] img")];

function onScroll() {
  updateHeader();
  if (motion.matches) return;
  const vh = window.innerHeight;

  // Hero: slow zoom-out as you leave it.
  const heroProgress = Math.min(1, window.scrollY / vh);
  heroMedia.style.transform = "scale(" + (1.12 - heroProgress * 0.12) + ") translateY(" + heroProgress * 12 + "%)";

  // Prologue: words light up as the paragraph moves through the viewport.
  if (words.length) {
    const box = prologueTitle.getBoundingClientRect();
    const progress = (vh * 0.85 - box.top) / (box.height + vh * 0.35);
    const lit = Math.round(Math.max(0, Math.min(1, progress)) * words.length);
    words.forEach((word, index) => word.classList.toggle("is-on", index < lit));
  }

  // Gentle image parallax inside rounded frames.
  for (const image of parallaxItems) {
    const box = image.parentElement.getBoundingClientRect();
    if (box.bottom < 0 || box.top > vh) continue;
    const progress = (box.top + box.height / 2 - vh / 2) / vh;
    image.style.transform = "translateY(" + (-progress * 8) + "%)";
  }
}

let queued = false;
window.addEventListener("scroll", () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; onScroll(); });
}, {passive: true});
window.addEventListener("resize", onScroll);
onScroll();
if (motion.matches) words.forEach((word) => word.classList.add("is-on"));

/* ---------- Reveal on scroll ---------- */
const revealObserver = new IntersectionObserver((entries, observer) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add("is-revealed");
    observer.unobserve(entry.target);
  }
}, {threshold: 0.15});
document.querySelectorAll("[data-reveal]").forEach((item) => revealObserver.observe(item));

/* ---------- Count-up figures ---------- */
const countObserver = new IntersectionObserver((entries, observer) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    observer.unobserve(entry.target);
    const el = entry.target;
    const end = Number(el.dataset.countup);
    if (motion.matches) continue;
    const startTime = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - startTime) / 1400);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(end * eased)).padStart(2, "0");
      if (t < 1) requestAnimationFrame(step);
    };
    el.textContent = "00";
    requestAnimationFrame(step);
  }
}, {threshold: 0.6});
document.querySelectorAll("[data-countup]").forEach((el) => countObserver.observe(el));

/* ---------- Drag-to-scroll tracks ---------- */
function enableDrag(track) {
  let startX = 0;
  let startScroll = 0;
  let moved = false;
  let active = false;
  track.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse") return; // touch scrolls natively
    active = true;
    moved = false;
    startX = event.clientX;
    startScroll = track.scrollLeft;
  });
  window.addEventListener("pointermove", (event) => {
    if (!active) return;
    const dx = event.clientX - startX;
    if (Math.abs(dx) > 5) { moved = true; track.classList.add("is-dragging"); }
    if (moved) track.scrollLeft = startScroll - dx;
  });
  window.addEventListener("pointerup", () => {
    if (!active) return;
    active = false;
    track.classList.remove("is-dragging");
  });
  // Swallow the click that ends a drag, so cards don't open by accident.
  track.addEventListener("click", (event) => {
    if (moved) { event.preventDefault(); event.stopPropagation(); moved = false; }
  }, true);
}

/* ---------- Villa slider ---------- */
const villaTrack = document.querySelector(".villa-track");
const villaCards = [...villaTrack.querySelectorAll(".villa")];
const currentLabel = document.querySelector("[data-current]");
const prevButton = document.querySelector("[data-prev]");
const nextButton = document.querySelector("[data-next]");
document.querySelector("[data-total]").textContent = String(villaCards.length).padStart(2, "0");
enableDrag(villaTrack);
enableDrag(document.querySelector(".gallery-track"));

function currentVilla() {
  const left = villaTrack.getBoundingClientRect().left;
  let best = 0;
  let distance = Infinity;
  villaCards.forEach((card, index) => {
    const d = Math.abs(card.getBoundingClientRect().left - left - parseFloat(getComputedStyle(villaTrack).paddingLeft));
    if (d < distance) { distance = d; best = index; }
  });
  return best;
}

function updateSlider() {
  const index = currentVilla();
  const atEnd = villaTrack.scrollLeft + villaTrack.clientWidth >= villaTrack.scrollWidth - 4;
  const shown = atEnd ? villaCards.length - 1 : index;
  currentLabel.textContent = String(shown + 1).padStart(2, "0");
  prevButton.disabled = villaTrack.scrollLeft <= 4;
  nextButton.disabled = atEnd;
}

function goTo(index) {
  const card = villaCards[Math.max(0, Math.min(villaCards.length - 1, index))];
  const padding = parseFloat(getComputedStyle(villaTrack).paddingLeft);
  villaTrack.scrollTo({left: card.offsetLeft - padding, behavior: motion.matches ? "auto" : "smooth"});
}

prevButton.addEventListener("click", () => goTo(currentVilla() - 1));
nextButton.addEventListener("click", () => goTo(currentVilla() + 1));
villaTrack.addEventListener("scroll", () => requestAnimationFrame(updateSlider), {passive: true});
window.addEventListener("resize", updateSlider);
updateSlider();

/* ---------- Landscape tabs ---------- */
const tabs = [...document.querySelectorAll(".tabs [role=tab]")];
const sceneImages = [...document.querySelectorAll(".landscape-media img")];

function selectTab(tab) {
  tabs.forEach((item) => {
    const selected = item === tab;
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute("aria-controls")).hidden = !selected;
  });
  const scene = document.getElementById(tab.getAttribute("aria-controls")).dataset.scene;
  sceneImages.forEach((image) => image.classList.toggle("is-active", image.dataset.scene === scene));
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (event) => {
    const move = {ArrowRight: 1, ArrowLeft: -1}[event.key];
    if (!move) return;
    const next = tabs[(index + move + tabs.length) % tabs.length];
    next.focus();
    selectTab(next);
  });
});

/* ---------- Films ---------- */
const filmChapters = [
  {title: "Hibiscus by amã", start: 0},
  {title: "The Western Ghats from above", start: 0},
  {title: "Inside Hibiscus Villa", start: 36}
];
const filmDialog = document.querySelector("#film-dialog");
const filmPlayer = document.querySelector("#film-player");
const filmFeedback = document.querySelector("#film-feedback");
let filmOpener = null;

document.querySelectorAll("[data-film]").forEach((button) => button.addEventListener("click", () => {
  const index = Number(button.dataset.film);
  const chapter = filmChapters[index];
  document.querySelector("#film-dialog-title").textContent = chapter.title;
  filmFeedback.textContent = "";
  filmPlayer.poster = "assets/hq/film-" + index + "-960.webp";
  const connection = navigator.connection;
  const limitedData = connection?.saveData || ["slow-2g", "2g", "3g"].includes(connection?.effectiveType);
  const filmAsset = compact.matches || limitedData ? "hibiscus-mobile.mp4" : "hibiscus-film.mp4";
  filmPlayer.src = "assets/" + filmAsset + (chapter.start ? "#t=" + chapter.start : "");
  filmOpener = button;
  filmDialog.showModal();
  filmPlayer.play().catch(() => {});
}));

filmDialog.querySelector("[data-dismiss]").addEventListener("click", () => filmDialog.close());
filmDialog.addEventListener("click", (event) => { if (event.target === filmDialog) filmDialog.close(); });
filmPlayer.addEventListener("error", () => {
  if (filmDialog.open) filmFeedback.textContent = "The film could not load. Close and try again.";
});
filmDialog.addEventListener("close", () => {
  filmPlayer.pause();
  filmPlayer.removeAttribute("src");
  filmPlayer.load();
  filmOpener?.focus();
});

/* ---------- Booking ---------- */
const bookingForm = document.querySelector("#booking-form");
const villaSelect = document.querySelector("#booking-villa");
const checkIn = document.querySelector("#check-in");
const checkOut = document.querySelector("#check-out");
const feedback = document.querySelector("#booking-feedback");

document.querySelectorAll("[data-book]").forEach((link) => link.addEventListener("click", () => {
  villaSelect.value = link.dataset.book;
  feedback.textContent = "";
}));

function propertyDate() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date());
  return ["year", "month", "day"].map((key) => parts.find((part) => part.type === key).value).join("-");
}

function nextDate(value) {
  const date = new Date(value + "T00:00:00Z");
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

function providerDate(value) {
  return value.split("-").reverse().join("/");
}

function synchronizeDates() {
  checkIn.min = propertyDate();
  checkOut.min = nextDate(checkIn.value && checkIn.value >= checkIn.min ? checkIn.value : checkIn.min);
  feedback.textContent = "";
}

synchronizeDates();
checkIn.addEventListener("input", synchronizeDates);
checkOut.addEventListener("input", () => { feedback.textContent = ""; });
villaSelect.addEventListener("change", () => { feedback.textContent = ""; });
bookingForm.addEventListener("invalid", (event) => {
  if (event.target === checkIn) feedback.textContent = "Choose a check-in date from today onward.";
  if (event.target === checkOut) feedback.textContent = "Choose a check-out date after check-in.";
}, true);

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  synchronizeDates();
  if (!bookingForm.reportValidity()) return;

  if (Boolean(checkIn.value) !== Boolean(checkOut.value)) {
    const missing = checkIn.value ? checkOut : checkIn;
    feedback.textContent = "Choose both dates to search a specific stay.";
    missing.focus();
    return;
  }

  const selection = villaSelect.value;
  if (checkIn.value && !selection) {
    feedback.textContent = "Select a villa to check your dates.";
    villaSelect.focus();
    return;
  }

  const target = new URL(bookingForm.action);
  if (selection) target.pathname = "/en-in/the-malabar-villa-" + selection + "-kozhikode";
  if (checkIn.value) {
    target.searchParams.set("from", providerDate(checkIn.value));
    target.searchParams.set("to", providerDate(checkOut.value));
    target.searchParams.set("overrideSessionDates", "true");
    target.searchParams.set("rooms", "1");
  }
  window.location.assign(target);
});

/* ---------- Lazy images: fade in when loaded ---------- */
body.classList.add("lazy-fx");
document.querySelectorAll('img[loading="lazy"]').forEach((image) => {
  const done = () => image.classList.add("is-loaded");
  if (image.complete) done();
  else {
    image.addEventListener("load", done, {once: true});
    image.addEventListener("error", done, {once: true});
  }
});
// Sideways galleries: fetch all their pictures once the section is near.
document.querySelectorAll(".villa-track, .gallery-track, .landscape-media").forEach((track) => {
  new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    track.querySelectorAll("img").forEach((image) => { image.loading = "eager"; });
    observer.disconnect();
  }, {rootMargin: "800px 0px"}).observe(track);
});
// Safety net: never leave a picture blurred if a load event is missed.
setInterval(() => {
  document.querySelectorAll('img[loading="lazy"]:not(.is-loaded)').forEach((image) => {
    if (image.complete) image.classList.add("is-loaded");
  });
}, 1500);

/* ---------- Hero title: letters typed in as particles, then scattered on scroll ---------- */
(() => {
  const canvas = document.querySelector(".title-particles");
  const title = document.querySelector("#hero-title");
  const lines = [...title.querySelectorAll(".tl")];
  const ctx = canvas && canvas.getContext("2d");
  if (!ctx || motion.matches) return;
  body.classList.add("fx-title");

  let particles = [];
  let chars = [];            // {x, y, h} right edge of each char, for the cursor
  let dpr = 1;
  let startTime = 0;
  let introDone = false;
  let solidAt = 0;
  let running = false;
  let scatter = 0;
  const STEP_MS = 75;        // typing speed per letter
  const FLY_MS = 750;        // time for a letter's particles to settle

  function build() {
    const heroBox = hero.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(heroBox.width * dpr);
    canvas.height = Math.round(heroBox.height * dpr);
    const style = getComputedStyle(title);
    const size = parseFloat(style.fontSize);
    const font = style.fontWeight + " " + size + "px " + style.fontFamily;
    const gap = Math.max(2.5, size / 46);
    particles = [];
    chars = [];
    let charIndex = 0;

    for (const line of lines) {
      const box = line.getBoundingClientRect();
      const text = line.textContent.toUpperCase();
      const off = document.createElement("canvas");
      const w = Math.ceil(box.width + size * 0.4);
      const h = Math.ceil(box.height);
      off.width = w;
      off.height = h;
      const o = off.getContext("2d", {willReadFrequently: true});
      o.font = font;
      if ("letterSpacing" in o) o.letterSpacing = style.letterSpacing;
      const m = o.measureText(text);
      const ascent = m.fontBoundingBoxAscent ?? size * 0.92;
      const descent = m.fontBoundingBoxDescent ?? size * 0.29;
      const baseline = (h - (ascent + descent)) / 2 + ascent;
      o.fillStyle = "#fff";
      o.fillText(text, 0, baseline);
      const edges = [];
      for (let i = 1; i <= text.length; i++) edges.push(o.measureText(text.slice(0, i)).width);
      const data = o.getImageData(0, 0, w, h).data;
      const left = box.left - heroBox.left;
      const top = box.top - heroBox.top;
      for (let y = 0; y < h; y += gap) {
        for (let x = 0; x < w; x += gap) {
          const jx = x + Math.random() * gap * 0.6;
          const jy = y + Math.random() * gap * 0.6;
          if (jx >= w || jy >= h) continue;
          if (data[(Math.floor(jy) * w + Math.floor(jx)) * 4 + 3] < 120) continue;
          let c = edges.findIndex((edge) => jx < edge);
          if (c < 0) c = text.length - 1;
          const angle = Math.random() * Math.PI * 2;
          const radius = size * (0.4 + Math.random() * 1.4);
          particles.push({
            tx: left + jx, ty: top + jy,
            sx: Math.cos(angle) * radius, sy: Math.sin(angle) * radius * 0.6,
            dx: (Math.random() - 0.3) * size * 5, dy: (Math.random() - 0.5) * size * 1.4 - size * 0.6,
            c: charIndex + c,
            a: 0.55 + Math.random() * 0.45,
            s: gap * (0.45 + Math.random() * 0.4),
            p: Math.random() * Math.PI * 2
          });
        }
      }
      edges.forEach((edge) => chars.push({x: left + edge + size * 0.06, y: top + baseline - ascent * 0.72, h: ascent * 0.82}));
      charIndex += text.length;
    }
  }

  const ease = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);

  function frame(now) {
    const t = now - startTime;
    const typed = Math.floor((t - FLY_MS * 0.55) / STEP_MS);
    const totalChars = chars.length;
    if (!introDone && t > totalChars * STEP_MS + FLY_MS + 350) {
      introDone = true;
      solidAt = now;
      body.classList.add("title-solid");
    }
    // Particles fade out once the solid title is in, and come back as you scroll away.
    const settleFade = introDone ? Math.max(0, 1 - (now - solidAt) / 900) : 1;
    const visible = Math.max(settleFade, Math.min(1, scatter * 3));
    title.querySelector(".title-lines").style.opacity = introDone ? String(Math.max(0, 1 - scatter * 3)) : "";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (visible > 0.01) {
      ctx.fillStyle = "#f6f2ea";
      const sc = ease(scatter);
      for (const q of particles) {
        const local = (t - q.c * STEP_MS) / FLY_MS;
        if (local <= 0) continue;
        const e = ease(local);
        const shimmer = introDone ? 0 : Math.sin(now / 140 + q.p) * 0.6;
        const x = q.tx + q.sx * (1 - e) + q.dx * sc + shimmer;
        const y = q.ty + q.sy * (1 - e) + q.dy * sc;
        ctx.globalAlpha = q.a * Math.min(1, local * 1.6) * visible * (1 - sc * 0.6);
        ctx.fillRect(x, y, q.s, q.s);
      }
      // Typing cursor
      const cursorOn = !introDone && Math.floor(now / 380) % 2 === 0;
      if (cursorOn && typed >= 0) {
        const at = chars[Math.min(typed, totalChars - 1)];
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#c4b08c";
        ctx.fillRect(at.x, at.y, Math.max(2, at.h * 0.035), at.h);
      }
      ctx.globalAlpha = 1;
    }

    const keepGoing = !introDone || settleFade > 0 || scatter > 0.001 || pending;
    pending = false;
    if (keepGoing) requestAnimationFrame(frame);
    else running = false;
  }

  let pending = false;
  function wake() {
    pending = true;
    if (!running && startTime) { running = true; requestAnimationFrame(frame); }
  }

  function start() {
    if (startTime) return;
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
      build();
      startTime = performance.now() + 250;
      running = true;
      requestAnimationFrame(frame);
    });
  }

  window.addEventListener("scroll", () => {
    const next = Math.min(1, Math.max(0, window.scrollY / (hero.offsetHeight * 0.6)));
    if (next !== scatter) { scatter = next; wake(); }
  }, {passive: true});
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (startTime) { build(); wake(); } }, 200);
  });

  if (body.classList.contains("is-loaded")) start();
  else document.addEventListener("site:loaded", start, {once: true});
})();
