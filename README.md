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

## Design choices

- **No account, no server, no tracking.** The students who need this most have
  the least data to spare. The whole app is three static files.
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

Plain HTML, CSS and JavaScript. Fonts: Fraunces + Public Sans (Google Fonts).
No frameworks, no dependencies, no build tooling.

## Screenshots

| Desktop | Mobile |
| --- | --- |
| ![Homeroom on desktop](screenshots/desktop.png) | ![Homeroom on mobile](screenshots/mobile.png) |

## Disclosure

AI tools assisted with writing and reviewing code for this project, as
permitted by the Cosmo Hacks rules. The idea, design decisions and final
build are the author's.

## Author

Rizky Dwi Putra Piliang — grade 11, SMKN 1 Bintan Utara, Indonesia.
[github.com/elskyx](https://github.com/elskyx)
