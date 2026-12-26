// Wedding details used by the countdown, calendar and map buttons.
// The wording shown on the page is in index.html.
const wedding = {
  start: "2027-03-21T11:30:00+05:30",
  end: "2027-03-21T12:30:00+05:30",
  title: "Nikah | Umar Kamaal & Shana Fathima",
  address: "R K Convention Centre, Sports School Road, near G V Raja Sports School, Mailom, Aruvikkara, Trivandrum, Kerala 695013",
  map: "https://maps.app.goo.gl/DsubPMYyL3UiSdzK9",
  // Put photos in assets/photos and list them here, for example:
  // { src: "assets/photos/photo1.jpg", alt: "Umar and Shana" }
  photos: []
};

// Countdown
const startTime = new Date(wedding.start).getTime();
function tick() {
  const left = Math.max(0, Math.floor((startTime - Date.now()) / 1000));
  const show = (id, value, size) => { document.getElementById(id).textContent = String(value).padStart(size, "0"); };
  show("days", Math.floor(left / 86400), 3);
  show("hours", Math.floor(left / 3600) % 24, 2);
  show("minutes", Math.floor(left / 60) % 60, 2);
  show("seconds", left % 60, 2);
}
tick();
setInterval(tick, 1000);

// Google Calendar and map links
const stamp = value => new Date(value).toISOString().replace(/[-:]|\.\d{3}/g, "");
const calendar = new URL("https://calendar.google.com/calendar/render");
calendar.search = new URLSearchParams({
  action: "TEMPLATE",
  text: wedding.title,
  dates: `${stamp(wedding.start)}/${stamp(wedding.end)}`,
  details: "We look forward to celebrating with you!",
  location: wedding.address
});
document.querySelectorAll("[data-calendar]").forEach(link => { link.href = calendar.href; });
document.querySelectorAll("[data-map]").forEach(link => { link.href = wedding.map; });

// Photo gallery
if (wedding.photos.length) {
  document.getElementById("photos").replaceChildren(...wedding.photos.map(photo => {
    const image = new Image();
    image.loading = "lazy";
    image.src = photo.src;
    image.alt = photo.alt;
    return image;
  }));
}

// Pop-ups for the venue and gallery
document.querySelectorAll("[data-dialog]").forEach(link => link.addEventListener("click", event => {
  event.preventDefault();
  document.getElementById(link.dataset.dialog).showModal();
}));
document.querySelectorAll("dialog").forEach(dialog => dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
}));
