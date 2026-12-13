"use strict";

const header = document.querySelector(".site-header");
const nav = document.querySelector(".site-nav");
const collection = nav.querySelector(".collection-menu");
const collectionTrigger = collection.querySelector("summary");
const comparison = document.querySelector("#compare-villas");
const menuToggle = document.querySelector(".menu-toggle");
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const compact = window.matchMedia("(max-width: 760px)");
const hero = document.querySelector(".hero");
const heroVideo = document.querySelector(".hero-video");
const mobileBooking = document.querySelector(".mobile-booking");

const villas = new Map([
  [
    "heliconia",
    "Heliconia",
    "3 bedrooms",
    "Up to 9 guests",
    "A three-bedroom timber villa with viewing decks overlooking the Malabar Wildlife Sanctuary.",
    "heliconia.webp",
    "Timber exterior at Heliconia Villa"
  ],
  [
    "hibiscus",
    "Hibiscus",
    "4 bedrooms",
    "Up to 12 guests",
    "This four-bedroom timber villa has a private pool and jacuzzi.",
    "hibiscus.webp",
    "Hibiscus Villa set among the trees"
  ],
  [
    "iris",
    "Iris",
    "4 bedrooms",
    "Up to 12 guests",
    "Four bedrooms, a shared living and dining room, and an infinity pool overlooking the reservoir.",
    "iris.webp",
    "Iris Villa framed by woodland"
  ]
].map(([id, name, rooms, capacity, description, image, alt]) => [
  id, {name: name + " Villa", rooms, capacity, description, image, alt}
]));

const filmChapters = [
  {title: "Hibiscus by amã", start: 0},
  {title: "The Western Ghats from above", start: 0},
  {title: "Inside Hibiscus Villa", start: 36}
];

const bookingForm = document.querySelector("#booking-form");
const villaSelect = document.querySelector("#booking-villa");
const checkIn = document.querySelector("#check-in");
const checkOut = document.querySelector("#check-out");
const feedback = document.querySelector("#booking-feedback");
const villaDialog = document.querySelector("#villa-dialog");
const filmDialog = document.querySelector("#film-dialog");
const filmPlayer = document.querySelector("#film-player");
const filmFeedback = document.querySelector("#film-feedback");

document.body.classList.add("has-js");

function icon(name) {
  return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
}

function setMenu(open) {
  header.classList.toggle("menu-open", open);
  if (!open) collection.open = false;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menuToggle.innerHTML = icon(open ? "close" : "menu");
}

menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") === "false"));
nav.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;
  if (link.hash === "#compare-villas") comparison.open = true;
  setMenu(false);
});
compact.addEventListener("change", () => setMenu(false));
document.addEventListener("keydown", (event) => {
  if (event.defaultPrevented || event.key !== "Escape") return;
  if (collection.open) {
    collection.open = false;
    collectionTrigger.focus();
    return;
  }
  if (header.classList.contains("menu-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});
document.addEventListener("click", (event) => {
  const path = event.composedPath();
  if (!path.includes(collection)) collection.open = false;
  if (!path.includes(header) && header.classList.contains("menu-open")) setMenu(false);
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add("is-revealed");
    observer.unobserve(entry.target);
  }
}, {threshold: 0.13});

document.querySelectorAll("[data-reveal]").forEach((item) => revealObserver.observe(item));
const navEntries = [...nav.querySelectorAll(":scope > a, [data-nav-target]")]
  .map((control) => [control, document.querySelector(control.dataset.navTarget || control.hash)]);
const drifting = [...document.querySelectorAll("[data-drift]")];
const outingCollection = document.querySelector(".outing-collection");
const outingStage = outingCollection.querySelector(".outing-stage");
const outingTrack = outingStage.querySelector(".outing-track");
const outingStops = [...outingStage.querySelectorAll(".outing-nav button")];
// Load adjacent photographs before the horizontal movement brings them into view.
new IntersectionObserver(([entry], observer) => {
  if (!entry.isIntersecting) return;
  outingTrack.querySelectorAll("img").forEach(image => { image.loading = "eager"; });
  observer.disconnect();
}, {rootMargin: "600px"}).observe(outingStage);
const booking = document.querySelector("#booking");
const footer = document.querySelector(".site-footer");
let scrollQueued = false;

const collectionScenes = document.querySelector(".collection-scenes");
const collectionStage = collectionScenes.querySelector(".collection-stage");
const portraits = [...collectionStage.querySelectorAll(".villa-portrait")];
const fieldStory = document.querySelector(".field-story");
const fieldStage = fieldStory.querySelector(".field-stage");
const fieldChapters = [...fieldStory.querySelectorAll(".field-chapter")];
const fieldLayout = fieldStory.querySelector(".field-layout");
const routeStops = [...fieldStage.querySelectorAll(".field-route button")];
const shortScreen = window.matchMedia("(max-height: 550px)");

function saturate(value) {
  return Math.max(0, Math.min(1, value));
}

function smoothstep(value) {
  const t = saturate(value);
  return t * t * (3 - 2 * t);
}

function drawFieldStory(viewport) {
  if (!fieldStory.classList.contains("is-scrubbing")) return;

  const bounds = fieldLayout.getBoundingClientRect();
  if (bounds.bottom < 0 || bounds.top > viewport) return;
  const pin = parseFloat(getComputedStyle(fieldStage).top);
  const travel = fieldLayout.offsetHeight - fieldStage.offsetHeight;
  const position = saturate((pin - bounds.top) / travel) * (fieldChapters.length - 1);
  const active = Math.round(position);

  fieldChapters.forEach((chapter, index) => {
    const arrival = index === 0 ? 1 : smoothstep((position - index + .88) / .76);
    const departure = index === fieldChapters.length - 1 ? 0 : smoothstep((position - index - .12) / .76);
    const caption = smoothstep((arrival - .63) / .3) * (1 - smoothstep((departure - .12) / .48));
    const preview = index < 2 ? 1 : smoothstep((position - index + 1.14) / .22);
    chapter.style.opacity = preview;
    chapter.style.setProperty("--fold", (1 - arrival).toFixed(4));
    chapter.style.setProperty("--caption", caption.toFixed(4));
    chapter.style.setProperty("--image-scale", (1 + .10 * departure + .07 * (1 - arrival)).toFixed(4));
    chapter.inert = index !== active;
    const stop = routeStops[index];
    stop.style.setProperty("--read", saturate(1 - Math.abs(index - position)).toFixed(4));
    if (index === active) stop.setAttribute("aria-current", "step");
    else stop.removeAttribute("aria-current");
  });
}

routeStops.forEach((stop, index) => stop.addEventListener("click", () => {
  const pin = parseFloat(getComputedStyle(fieldStage).top);
  const travel = fieldLayout.offsetHeight - fieldStage.offsetHeight;
  const start = scrollY + fieldLayout.getBoundingClientRect().top - pin;
  window.scrollTo({top: start + travel * index / (routeStops.length - 1), behavior: "smooth"});
}));

function syncFieldStory() {
  const animated = !motion.matches && !shortScreen.matches;
  fieldStory.classList.toggle("is-scrubbing", animated);
  if (!animated) {
    fieldChapters.forEach(chapter => {
      chapter.inert = false;
      chapter.style.removeProperty("opacity");
    });
  }
  queueScroll();
}

motion.addEventListener("change", syncFieldStory);
shortScreen.addEventListener("change", syncFieldStory);
syncFieldStory();

function scrollToVilla(portrait, behavior) {
  if (getComputedStyle(collectionStage).position !== "sticky") {
    portrait.scrollIntoView({behavior, block: "start"});
    return;
  }
  const pin = parseFloat(getComputedStyle(collectionStage).top);
  const travel = collectionScenes.offsetHeight - collectionStage.offsetHeight;
  const fraction = portraits.indexOf(portrait) / (portraits.length - 1);
  window.scrollTo({top: scrollY + collectionScenes.getBoundingClientRect().top - pin + fraction * travel, behavior});
}

for (const portrait of portraits) {
  const hash = "#" + portrait.id;
  nav.querySelector('a[href="' + hash + '"]').addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== hash) history.pushState(null, "", hash);
    portrait.querySelector("button").focus({preventScroll: true});
    scrollToVilla(portrait, motion.matches ? "instant" : "smooth");
  });
}

function restoreVillaLink() {
  const portrait = portraits.find(item => "#" + item.id === location.hash);
  if (portrait) scrollToVilla(portrait, "instant");
}

window.addEventListener("load", restoreVillaLink);
window.addEventListener("hashchange", restoreVillaLink);

let previewedPortrait;
function clearPortraitPreview() {
  previewedPortrait?.classList.remove("is-previewed");
  previewedPortrait = null;
}

collectionStage.addEventListener("pointermove", event => {
  if (event.pointerType !== "mouse" || compact.matches || motion.matches) return;
  const portrait = event.target.closest(".villa-portrait");
  if (!portrait || portrait === previewedPortrait) return;
  clearPortraitPreview();
  collectionStage.classList.add("is-browsing");
  portrait.classList.add("is-previewed");
  previewedPortrait = portrait;
});
collectionStage.addEventListener("pointerleave", clearPortraitPreview);
collectionStage.addEventListener("focusin", event => {
  if (event.target.matches("button:focus-visible")) {
    clearPortraitPreview();
    scrollToVilla(event.target.closest(".villa-portrait"), motion.matches ? "instant" : "smooth");
  }
});

function drawScroll() {
  scrollQueued = false;
  const scroll = window.scrollY;
  const viewport = window.innerHeight;
  drawOutings(viewport);
  drawFieldStory(viewport);
  if (!motion.matches && collectionStage.offsetHeight < collectionScenes.offsetHeight) {
    const bounds = collectionScenes.getBoundingClientRect();
    if (bounds.bottom >= 0 && bounds.top <= viewport) {
      const pin = Number.parseFloat(getComputedStyle(collectionStage).top);
      const travel = collectionScenes.offsetHeight - collectionStage.offsetHeight;
      const progress = saturate((pin - bounds.top) / travel);
      const position = progress * (portraits.length - 1);
      portraits.forEach((portrait, index) => {
        const distance = Math.abs(position - index);
        const focus = 1 - smoothstep((distance - .12) / .76);
        portrait.style.setProperty("--scroll-focus", focus.toFixed(4));
      });
    }
  }
  header.classList.toggle("scrolled", scroll > 32);
  mobileBooking.hidden = booking.getBoundingClientRect().bottom > 66 ||
    footer.getBoundingClientRect().top < viewport - 90 || villaDialog.open || filmDialog.open;
  const active = navEntries.filter(([, section]) => section.getBoundingClientRect().top < viewport * 0.42).at(-1);
  for (const [link] of navEntries) {
    if (link === active?.[0]) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }

  if (motion.matches || compact.matches) {
    hero.style.removeProperty("--hero-shift");
    drifting.forEach((item) => item.style.removeProperty("--drift"));
    return;
  }

  if (scroll < hero.offsetHeight) hero.style.setProperty("--hero-shift", Math.min(28, scroll * 0.09) + "px");
  for (const item of drifting) {
    const rect = item.parentElement.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > viewport) continue;
    const relative = (rect.top + rect.height / 2 - viewport / 2) / viewport;
    const maxOffset = Math.min(rect.height * 0.035, 17);
    item.style.setProperty("--drift", Math.max(-maxOffset, Math.min(maxOffset, relative * 37)) + "px");
  }
}

function queueScroll() {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(drawScroll);
}

window.addEventListener("scroll", () => {
  if (collectionStage.classList.contains("is-browsing")) {
    clearPortraitPreview();
    collectionStage.classList.remove("is-browsing");
  }
  queueScroll();
}, {passive: true});
window.addEventListener("resize", queueScroll);
queueScroll();

let heroVisible = false;


function videoEligible() {
  const connection = navigator.connection;
  return !motion.matches && !connection?.saveData &&
    !["slow-2g", "2g"].includes(connection?.effectiveType);
}

function updateHeroVideo() {
  if (!heroVisible || !videoEligible() || document.hidden) {
    heroVideo.pause();
    if (!videoEligible()) heroVideo.classList.remove("is-playing");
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

  if (heroVideo.paused) {
    heroVideo.play().catch(() => heroVideo.classList.remove("is-playing"));
  }
}

heroVideo.addEventListener("error", () => {
  const source = heroVideo.getAttribute("src");
  if (source === heroVideo.dataset.wideVideo) heroVideo.src = heroVideo.dataset.video;
  else if (source === heroVideo.dataset.video || source === heroVideo.dataset.mobileVideo) {
    heroVideo.src = heroVideo.dataset.fallbackVideo;
  } else return;
  updateHeroVideo();
});

heroVideo.addEventListener("playing", () => heroVideo.classList.add("is-playing"));
new IntersectionObserver(([entry]) => {
  heroVisible = entry.isIntersecting;
  updateHeroVideo();
}, {threshold: 0.2}).observe(hero);
document.addEventListener("pointerdown", updateHeroVideo, {passive: true});
document.addEventListener("keydown", updateHeroVideo);

function updateMotion() {
  document.body.classList.toggle("has-motion", !motion.matches);
  updateHeroVideo();
  queueScroll();
}

motion.addEventListener("change", updateMotion);
compact.addEventListener("change", updateHeroVideo);
navigator.connection?.addEventListener("change", updateHeroVideo);
document.addEventListener("visibilitychange", updateHeroVideo);
updateMotion();

function drawOutings(viewport) {
  if (motion.matches || shortScreen.matches) return;
  const bounds = outingCollection.getBoundingClientRect();
  if (bounds.top > viewport || bounds.bottom < 0) return;
  const pin = parseFloat(getComputedStyle(outingStage).top);
  const travel = outingCollection.offsetHeight - outingStage.offsetHeight;
  const position = saturate((pin - bounds.top) / travel) * (outingStops.length - 1);
  const segment = Math.floor(position);
  const step = segment + smoothstep((position - segment - .08) / .84);
  const distance = outingTrack.scrollWidth - outingTrack.clientWidth;
  const offset = -distance * step / (outingStops.length - 1);
  outingTrack.style.setProperty("--outing-x", offset.toFixed(2) + "px");
  outingStops.forEach((button, index) => {
    if (index === Math.round(position)) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });
}

outingStops.forEach((button, index) => button.addEventListener("click", () => {
  const pin = parseFloat(getComputedStyle(outingStage).top);
  const start = scrollY + outingCollection.getBoundingClientRect().top - pin;
  const travel = outingCollection.offsetHeight - outingStage.offsetHeight;
  window.scrollTo({top: start + travel * index / (outingStops.length - 1), behavior: "smooth"});
}));

const returnFocus = new WeakMap();

function openDialog(dialog, trigger) {
  returnFocus.set(dialog, trigger);
  dialog.showModal();
  updateHeroVideo();
  queueScroll();
}

for (const dialog of [villaDialog, filmDialog]) {
  dialog.querySelector("[data-dismiss]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (dialog.returnValue !== "booking") returnFocus.get(dialog)?.focus({preventScroll: true});
    dialog.returnValue = "";
    updateHeroVideo();
    queueScroll();
  });
}

document.querySelectorAll("[data-villa]").forEach((button) => button.addEventListener("click", () => {
  const id = button.dataset.villa;
  const villa = villas.get(id);
  const image = document.querySelector("#villa-dialog-image");
  image.src = "assets/" + villa.image;
  image.alt = villa.alt;
  document.querySelector("#villa-dialog-title").textContent = villa.name;
  document.querySelector("#villa-dialog-description").textContent = villa.description;
  document.querySelector("#villa-dialog-meta").textContent = villa.rooms + " · " + villa.capacity;
  document.querySelector("#villa-dialog-book").dataset.selection = id;
  openDialog(villaDialog, button);
}));

document.querySelector("#villa-dialog-book").addEventListener("click", (event) => {
  villaSelect.value = event.currentTarget.dataset.selection;
  feedback.textContent = "";
  villaDialog.close("booking");
  villaSelect.focus({preventScroll: true});
});

document.querySelectorAll("[data-film]").forEach((button) => button.addEventListener("click", () => {
  const index = Number(button.dataset.film);
  const chapter = filmChapters[index];
  document.querySelector("#film-dialog-title").textContent = chapter.title;
  filmFeedback.textContent = "";
  filmPlayer.poster = "assets/film-" + index + ".webp";
  const connection = navigator.connection;
  const limitedData = connection?.saveData || ["slow-2g", "2g", "3g"].includes(connection?.effectiveType);
  const filmAsset = compact.matches || limitedData ? "hibiscus-mobile.mp4" : "hibiscus-film.mp4";
  filmPlayer.src = "assets/" + filmAsset + (chapter.start ? "#t=" + chapter.start : "");
  openDialog(filmDialog, button);
  filmPlayer.play().catch(() => {});
}));

filmPlayer.addEventListener("error", () => {
  if (filmDialog.open) filmFeedback.textContent = "The film could not load. Close and try again.";
});
filmDialog.addEventListener("close", () => {
  filmPlayer.pause();
  filmPlayer.removeAttribute("src");
  filmPlayer.load();
});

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
