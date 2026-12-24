# Homeroom

**School life, sorted in one place.** A student-built hub for class schedules,
assignments, lost & found, clubs, peer help and community events.

Built solo for **Cosmo Hacks 2026** (High School division) —
theme: *Tech for Student & Community Life*.

## The problem

In a typical class, homework deadlines travel through three chat groups, club
announcements get buried under stickers, and lost property is announced by
shouting down the corridor. The information exists — it's just scattered
across places nobody checks twice.

## What Homeroom does

- **Today at a glance** — the class schedule in order, with the current lesson
  highlighted, and a progress bar for assignments.
- **Assignments** — add, tick off and delete homework with real deadlines.
  Overdue and due-tomorrow items are called out. Everything persists in
  `localStorage`, so closing the tab loses nothing.
- **Notice board** — lost & found, club announcements and peer-help requests,
  with category filters, live search, and a posting form.
- **Events** — club sessions and community activities with one-tap "I'm in"
  RSVPs so organisers know how many chairs to set out.
- **Deadline alerts** — an in-app banner calls out assignments that are
  overdue, due today or due tomorrow. Dismiss it for the day; it returns if
  a new deadline gets close.
- **English / Bahasa Indonesia** — a segmented EN | ID switch translates the
  whole UI, including the sample schedule, posts and events. Your own posts
  stay in the language you wrote them. The choice is remembered.
- **Light / dark mode** — warm paper by day, deep forest green by night,
  following your system preference on first visit. The choice is remembered.
- **Export / import JSON** — download all your assignments, posts and RSVPs
  as one file, and restore them on another device. Imports are validated;
  a file that is not a Homeroom export changes nothing.
- **Installable PWA, works offline** — `manifest.webmanifest` + `sw.js` cache
  the app shell (and fonts) after the first visit, so Homeroom opens with no
  connection and can be added to a phone home screen.

## Design choices

- **No account, no server, no tracking.** The students who need this most have
  the least data to spare. The whole app is a handful of static files.
- **Works on a cheap phone.** Responsive down to small screens, 44px touch
  targets, keyboard accessible, respects `prefers-reduced-motion`.
- **Honest demo data.** Every sample post, assignment and headcount is
  labelled "Sample" in the UI. Nothing pretends to be real.
- **Safety by design.** The posting form tells students not to share phone
  numbers and to use school email or meet in person instead.

## Run it

No build step. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Deploy-ready for GitHub Pages: push this folder to a repo and enable Pages
on the root of the default branch (`.nojekyll` included).

## Tech

Plain HTML, CSS and JavaScript, plus a web app manifest and a service
worker for offline use. Fonts: Fraunces + Public Sans (Google Fonts, cached
by the service worker after first load). No frameworks and no build tooling.
One optional library, [Motion](https://motion.dev) (mini build, about 5 KB
gzipped, loaded from jsDelivr), adds small transitions; the app works the same
without it. Language and theme can also be forced with URL parameters,
e.g. `?lang=id&theme=dark`.

## Screenshots

| Desktop, light (EN) | Desktop, dark (ID) |
| --- | --- |
| ![Homeroom desktop light](screenshots/desktop-light.png) | ![Homeroom desktop dark](screenshots/desktop-dark.png) |

| Mobile, light (ID) | Mobile, dark (EN) |
| --- | --- |
| ![Homeroom mobile light](screenshots/mobile-light.png) | ![Homeroom mobile dark](screenshots/mobile-dark.png) |

## Disclosure

AI tools assisted with writing and reviewing code for this project, as
permitted by the Cosmo Hacks rules. The idea, design decisions and final
build are the author's.

## Author

Rizky Dwi Putra Piliang — grade 11, SMKN 1 Bintan Utara, Indonesia.
[github.com/elskyx](https://github.com/elskyx)
