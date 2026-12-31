# Homeroom

**Your whole school day, in one place.** A student-built hub for class schedules, assignments, the notice board, and events.

Built solo for Cosmo Hacks 2026 (Middle/High School division), theme: *Tech for Student & Community Life*. Submitted on Devpost: https://devpost.com/software/homeroom-jbzwl4

**Live:** https://elskyx.github.io/homeroom/

**Demo video:** https://youtu.be/xr4KhCJKbTY

## What it does

- **Today:** the now/next lesson, the closest deadline, and assignment progress at a glance.
- **Assignments:** add, tick off, and delete homework with real deadlines. Overdue, due today, and due tomorrow are each called out. Deletes can be undone.
- **Notice board:** categories, live search, and a posting form. Your own posts are deletable, with undo.
- **Events:** club sessions and community activities with one-tap "I'm in" RSVPs.
- **Deadline banner:** calls out overdue, due today, and due tomorrow items. Dismiss it for the day; it returns when a new deadline gets close.
- **English / Bahasa Indonesia:** a segmented switch translates the whole UI. Your choice is remembered.
- **Light / dark mode:** warm paper by day, deep green by night, following your system preference on first visit. Remembered.
- **Export / import JSON:** download all your data as one file and restore it elsewhere. Imports are validated; a file that is not a Homeroom export changes nothing.
- **Installable PWA, works offline:** `manifest.webmanifest` + `sw.js` cache the app after the first visit, so Homeroom opens with no connection.

## What is demo-only

- The class timetable and events are sample data, labelled "Sample" in the UI. Nothing pretends to be real.
- Everything you add is stored in this browser only (`localStorage`), so posts are not shared between devices.
- Export / import JSON is the way to move your data to another device.

## Design notes

- Warm paper background with chalkboard green, and one orange accent reserved for primary actions and urgent deadlines.
- Instrument Sans (400/500/600/700), SVG line icons.
- Motion: 200–500ms ease-out, respects `prefers-reduced-motion`.
- Buttons are 44px targets with visible focus rings.

## Run it

No build step. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Live on GitHub Pages from the root of the `main` branch.

## Tech

Plain HTML, CSS, and JavaScript, plus a web app manifest and a service worker for offline use. Fonts: Instrument Sans (Google Fonts, cached by the service worker after first load). No third-party JS libraries, no frameworks, no build tooling. Language and theme can also be forced with URL parameters, e.g. `?lang=id&theme=dark`.

## Disclosure

AI tools assisted with writing and reviewing code for this project, as permitted by the hackathon rules.

## Forking & Use Permission

Forking, copying, redistributing, or reusing this project requires prior written permission from Rizky Dwi Putra Piliang (elskyx / Zennn Dev). Contact: Telegram @elskyyyx or Instagram @zennndev.id.

