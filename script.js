// Put photos in assets/photos and list them here.
// Example: { src: "assets/photos/photo1.jpg", alt: "Umar and Shana" }
const photos = [];

const byId = id => document.getElementById(id);
const date = byId("date");
const place = document.querySelector(".place").textContent;
const city = document.querySelector(".city").textContent;
const names = [...document.querySelectorAll("h1 .name")].map(name => name.textContent.trim());
const couple = names.join(" & ");

// Use the same local date and times for guests in every time zone.
const timeZone = "Asia/Kolkata";
const clock = new Intl.DateTimeFormat("en-US", {
  timeZone, hour: "numeric", minute: "2-digit", hour12: true
});
date.dateTime = date.textContent.trim();
function formatTime(id) {
  const field = byId(id);
  field.dateTime = field.textContent.trim();
  const instant = new Date(date.dateTime + "T" + field.dateTime + ":00+05:30");
  field.textContent = clock.format(instant).replace(/\s/g, " ");
  return instant;
}
const start = formatTime("start");
const end = formatTime("end");
formatTime("arrival");
date.textContent = start.toLocaleDateString("en-GB", {
  timeZone, day: "numeric", month: "long", year: "numeric"
});
const weekday = start.toLocaleDateString("en-GB", { timeZone, weekday: "long" });
byId("details").textContent = weekday;
byId("ceremony-time").textContent = byId("ceremony").textContent;
byId("lunch").dateTime = byId("end").dateTime;
byId("lunch").textContent = byId("end").textContent;
document.querySelector("#venue .lead").textContent = place;
byId("venue-city").textContent = city;
document.querySelector("[data-map]").href = byId("directions").href;
document.title = "Nikah Invitation | " + couple;
document.querySelector('meta[name="description"]').content =
  "You are cordially invited to the Nikah of " + names.join(" and ") +
  " on " + weekday + ", " + date.textContent + " at " + place + ", " + city + ".";

const stamp = instant => instant.toISOString().replace(/[-:]|\.\d{3}/g, "");
const calendar = new URL("https://calendar.google.com/calendar/render");
calendar.search = new URLSearchParams({
  action: "TEMPLATE",
  text: "Nikah | " + couple,
  dates: stamp(start) + "/" + stamp(end),
  details: "We look forward to celebrating with you!",
  location: place + ", " + byId("address").textContent
});
document.querySelectorAll("[data-calendar]").forEach(link => { link.href = calendar.href; });

// Keep the same four counters through the ceremony and afterwards.
function show(id, value, size = 2) {
  const field = byId(id);
  const text = String(value).padStart(size, "0");
  if (field.textContent !== text) field.textContent = text;
}
function tick() {
  const now = Date.now();
  const before = now < start;
  const during = !before && now < end;
  const title = before ? "The Nikah begins in" : during ? "The Nikah ends in" : "Since our Nikah";
  const heading = byId("timer-title");
  if (heading.textContent !== title) heading.textContent = title;
  const remaining = (before ? start : end) - now;
  const seconds = before || during
    ? Math.ceil(remaining / 1000)
    : Math.floor((now - start) / 1000);
  show("days", Math.floor(seconds / 86400), 3);
  show("hours", Math.floor(seconds / 3600) % 24);
  show("minutes", Math.floor(seconds / 60) % 60);
  show("seconds", seconds % 60);
}
tick();
setInterval(tick, 1000);

// Keep the note available if every listed image fails to load.
const note = byId("photo-note");
for (const photo of photos) {
  const image = new Image();
  image.loading = "lazy";
  image.alt = photo.alt;
  image.addEventListener("load", () => { note.hidden = true; });
  image.addEventListener("error", () => image.remove());
  image.src = photo.src;
  byId("photos").append(image);
}
function updatePhotoNote() {
  note.textContent = Date.now() < end
    ? "Please check back for photos in the weeks after our Nikah on " + date.textContent + "."
    : "We’ll share our wedding photos here when they’re ready. Please check back in a few days.";
}

// Details and Schedule can land at the same scroll position on tall screens.
// Prefer the chosen anchor when it has reached its destination.
const navLinks = document.querySelectorAll("header nav a");
const sections = [byId("details"), byId("schedule")];
function currentSection() {
  const dialog = document.querySelector("dialog[open]");
  if (dialog) return dialog.id;
  const atBottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
  const target = sections.find(section => "#" + section.id === location.hash);
  if (target) {
    const top = target.getBoundingClientRect().top - parseFloat(getComputedStyle(target).scrollMarginTop);
    if (Math.abs(top) < 2 || (top >= 0 && atBottom)) return target.id;
  }
  if (scrollY < 2) return "home";
  if (atBottom || byId("schedule").getBoundingClientRect().top <= innerHeight * 0.4) return "schedule";
  return byId("details").getBoundingClientRect().top <= innerHeight * 0.4 ? "details" : "home";
}
let activeSection;
function updateNavigation() {
  const current = currentSection();
  if (current === activeSection) return;
  activeSection = current;
  for (const link of navLinks) {
    const active = link.hash === "#" + current;
    link.classList.toggle("current", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
for (const event of ["scroll", "resize", "hashchange", "pageshow"]) {
  window.addEventListener(event, updateNavigation);
}
updateNavigation();

// Each family starts at the name, even on short screens.
document.querySelector(".family-switch").addEventListener("change", () => {
  document.querySelector(".family-panels").scrollTop = 0;
});

document.querySelectorAll("[data-dialog]").forEach(link => link.addEventListener("click", event => {
  event.preventDefault();
  const dialog = byId(link.dataset.dialog);
  if (dialog.id === "gallery") updatePhotoNote();
  dialog.showModal();
  if (dialog.id === "families") dialog.querySelector(".family-panels").scrollTop = 0;
  updateNavigation();
}));
document.querySelectorAll("dialog").forEach(dialog => {
  dialog.addEventListener("close", updateNavigation);
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
});
