# Emerald Nikah Invitation Website

A single-page invitation for Umar Kamaal and Shana Fathima. Open `index.html` in a browser. No installation or build step is needed.

## Updating the invitation

Edit the event details in `index.html`. The values inside the `<time>` elements are in India Standard Time.

| Field | Where to edit |
| --- | --- |
| Date | `#date` in YYYY-MM-DD format |
| Guest arrival, Nikah start and end | `#arrival`, `#start` and `#end` in 24-hour HH:MM format |
| Venue and city | `.place` and `.city` in the details section |
| Street address and postcode | `#address` in the venue dialog. Keep the `#venue-city` span for the city. |
| Directions | The `href` on `#directions` |

`script.js` uses these values for the weekday, schedule, countdown, Google Calendar links, venue dialog and directions. Lunch starts at the end of the ceremony. The timer counts down to the start, then to the end. Afterwards it shows time elapsed since the start.

## Family details

Edit the groom and bride sections in the `#families` dialog in `index.html`. On phones, select **Meet Our Families** below the couple’s names, then choose **Groom** or **Bride**. On wide screens, **Our Families** in the main navigation shows both families side by side. The names and home addresses are part of the HTML and will be publicly readable if the site is published.

## Adding photos

Create `assets/photos/`, put the image files there and list them in the `photos` array at the top of `script.js`.

```js
const photos = [
  { src: "assets/photos/photo1.jpg", alt: "Umar and Shana at the Nikah" }
];
```

The gallery shows a check-back message until a photo loads successfully.

## Layout and publishing

`style.css` stacks the content below 820px. On wider screens, the desktop rules use the original artwork’s 1024 × 1536 coordinates. Shared grids keep the timer, event details, schedule and buttons aligned with their frames.

For GitHub Pages, publish the repository root from the intended branch. If the public address changes, update both files in `Wedding_QR_Code/` before printing.
