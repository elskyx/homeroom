"use strict";
/* Homeroom — vanilla JS, localStorage persistence, no tracking.
   Sample data is labelled "Sample" everywhere it appears. */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem("homeroom:" + key); return v ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set(key, value) { try { localStorage.setItem("homeroom:" + key, JSON.stringify(value)); } catch {} },
};

/* ---------- sample data (labelled in the UI) ---------- */
const SCHEDULE = [
  { time: "07:30", subject: "Homeroom & announcements", teacher: "Ms. Sari", room: "Room 11B" },
  { time: "08:00", subject: "Mathematics", teacher: "Mr. Andi", room: "Room 11B" },
  { time: "09:30", subject: "English", teacher: "Ms. Dewi", room: "Room 11B" },
  { time: "11:00", subject: "Computing", teacher: "Mr. Bimo", room: "Lab 2" },
  { time: "13:00", subject: "Science", teacher: "Ms. Rina", room: "Lab 1" },
  { time: "14:30", subject: "Art & design", teacher: "Ms. Maya", room: "Studio" },
];

const inDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };

const SAMPLE_ASSIGNMENTS = [
  { id: "s1", title: "Maths worksheet 4.2 — quadratic equations", subject: "Maths", due: inDays(1), done: false, sample: true },
  { id: "s2", title: "English essay draft: my neighbourhood", subject: "English", due: inDays(3), done: false, sample: true },
  { id: "s3", title: "Science lab report — plant growth", subject: "Science", due: inDays(5), done: true, sample: true },
];

const SAMPLE_POSTS = [
  { id: "p1", cat: "lost", title: "Found: blue water bottle by the gym bench",
    body: "Left after PE on Tuesday. It's with the school office — describe the sticker on it to claim it.",
    name: "Sample post", when: "Sample" },
  { id: "p2", cat: "club", title: "Robotics club is recruiting two new members",
    body: "We meet Thursdays after school in Lab 2. No experience needed, we teach soldering and basic Python. Grade 10–11 welcome.",
    name: "Sample post", when: "Sample" },
  { id: "p3", cat: "help", title: "Stuck on quadratic equations? Study group Friday",
    body: "A few of us are working through worksheet 4.2 together in the library, Friday 15:30. Bring your questions, leave with answers.",
    name: "Sample post", when: "Sample" },
  { id: "p4", cat: "lost", title: "Lost: black umbrella, canteen table near the window",
    body: "Probably taken by mistake on a rainy afternoon — it happens. If you have it, please drop it at the office, no questions asked.",
    name: "Sample post", when: "Sample" },
  { id: "p5", cat: "club", title: "Beach clean-up crew — Saturday morning",
    body: "Our environment club is cleaning the shore near the harbour, 07:00–09:00. Gloves and bags provided. Community members welcome too.",
    name: "Sample post", when: "Sample" },
  { id: "p6", cat: "help", title: "Need a proofreader for your English essay?",
    body: "I'm happy to swap: I'll read yours if you read mine. We can meet in the library or share drafts through school email.",
    name: "Sample post", when: "Sample" },
];

const EVENTS = [
  { id: "e1", when: "Thursday · 15:30", title: "Robotics club session",
    body: "Line-follower robots this week. Lab 2, bring your notebook.", base: 12 },
  { id: "e2", when: "Friday · 15:30", title: "Maths study group",
    body: "Quadratic equations, worksheet 4.2, library corner table.", base: 7 },
  { id: "e3", when: "Saturday · 07:00", title: "Community beach clean-up",
    body: "Shore near the harbour. Gloves, bags and drinking water provided.", base: 23 },
];

/* ---------- state ---------- */
let assignments = store.get("assignments", SAMPLE_ASSIGNMENTS);
let posts = store.get("posts", SAMPLE_POSTS);
let rsvps = store.get("rsvps", {});
let activeFilter = "all";

/* ---------- toast ---------- */
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
}

/* ---------- schedule ---------- */
function renderSchedule() {
  const now = new Date();
  const mins = now.getHours() * 60 + now.getMinutes();
  const toMins = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  let nowIdx = -1;
  SCHEDULE.forEach((s, i) => { if (mins >= toMins(s.time)) nowIdx = i; });
  const schoolOver = mins > toMins(SCHEDULE[SCHEDULE.length - 1].time) + 60;

  $("#scheduleList").innerHTML = SCHEDULE.map((s, i) => `
    <li class="${i === nowIdx && !schoolOver ? "is-now" : i < nowIdx || schoolOver ? "is-past" : ""}">
      <time>${s.time}</time>
      <span><span class="subject">${esc(s.subject)}</span>
      <span class="teacher">${esc(s.teacher)}</span></span>
      <span class="room">${esc(s.room)}</span>
    </li>`).join("");

  $("#heroSchedule").innerHTML = SCHEDULE.slice(0, 4).map((s) => `
    <li><time>${s.time}</time><span>${esc(s.subject)}</span><span class="room">${esc(s.room)}</span></li>`).join("");

  $("#heroDate").textContent = now.toLocaleDateString("en-GB",
    { weekday: "long", day: "numeric", month: "long" });
  $("#nowChip").textContent = schoolOver ? "School's out — sample timetable" : "Sample timetable";
}

/* ---------- assignments ---------- */
function dueLabel(due, done) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const d = new Date(due + "T00:00:00");
  const diff = Math.round((d - today) / 86400000);
  const nice = d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  if (done) return `Due ${nice}`;
  if (diff < 0) return `<span class="overdue">Overdue — was due ${nice}</span>`;
  if (diff === 0) return `<span class="soon">Due today</span>`;
  if (diff === 1) return `<span class="soon">Due tomorrow</span>`;
  return `Due ${nice} · in ${diff} days`;
}

function renderAssignments() {
  const sorted = [...assignments].sort((a, b) =>
    (a.done - b.done) || a.due.localeCompare(b.due));
  $("#assignmentList").innerHTML = sorted.map((a) => `
    <li class="${a.done ? "is-done" : ""}">
      <input type="checkbox" data-toggle="${a.id}" ${a.done ? "checked" : ""}
        aria-label="Mark “${esc(a.title)}” as ${a.done ? "not done" : "done"}">
      <div class="assignment-main">
        <span class="assignment-title">${esc(a.title)}</span>
        <div class="assignment-meta">${esc(a.subject)} · ${dueLabel(a.due, a.done)}${a.sample ? ' · <span class="sample-tag">Sample</span>' : ""}</div>
      </div>
      <button type="button" class="delete-btn" data-delete="${a.id}"
        aria-label="Delete “${esc(a.title)}”">×</button>
    </li>`).join("");
  $("#assignmentsEmpty").hidden = assignments.length > 0;

  const done = assignments.filter((a) => a.done).length;
  const open = assignments.length - done;
  $("#dueChip").textContent = open === 0 ? "All clear" : `${open} still to do`;
  $("#heroProgressText").textContent =
    `${done} of ${assignments.length} assignment${assignments.length === 1 ? "" : "s"} done`;
  const pct = assignments.length ? Math.round((done / assignments.length) * 100) : 0;
  $("#heroProgressFill").style.width = pct + "%";
  $("#heroProgressBar").setAttribute("aria-valuenow", pct);
  store.set("assignments", assignments);
}

$("#assignmentList").addEventListener("change", (e) => {
  const id = e.target.dataset.toggle;
  if (!id) return;
  const a = assignments.find((x) => x.id === id);
  if (a) { a.done = e.target.checked; renderAssignments();
    toast(a.done ? "Done. One less thing on your mind." : "Back on the list."); }
});
$("#assignmentList").addEventListener("click", (e) => {
  const id = e.target.dataset.delete;
  if (!id) return;
  assignments = assignments.filter((x) => x.id !== id);
  renderAssignments(); toast("Assignment deleted.");
});
$("#assignmentForm").addEventListener("submit", (e) => {
  e.preventDefault();
  assignments.push({
    id: "a" + Date.now(),
    title: $("#assignmentTitle").value.trim(),
    subject: $("#assignmentSubject").value,
    due: $("#assignmentDue").value,
    done: false,
  });
  e.target.reset();
  renderAssignments();
  toast("Assignment added. Future you says thanks.");
});

/* ---------- board ---------- */
const CAT_LABEL = { lost: "Lost & found", club: "Clubs", help: "Peer help" };

function renderBoard() {
  const q = $("#boardSearch").value.trim().toLowerCase();
  const visible = posts.filter((p) =>
    (activeFilter === "all" || p.cat === activeFilter) &&
    (!q || (p.title + " " + p.body).toLowerCase().includes(q)));
  $("#boardGrid").innerHTML = visible.map((p) => `
    <article class="post">
      <span class="post-cat cat-${p.cat}">${CAT_LABEL[p.cat]}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.body)}</p>
      <div class="post-meta"><span>${esc(p.name)}</span><span>${esc(p.when)}</span></div>
    </article>`).join("");
  $("#boardEmpty").hidden = visible.length > 0;
  store.set("posts", posts);
}

$$(".filter").forEach((btn) => btn.addEventListener("click", () => {
  activeFilter = btn.dataset.filter;
  $$(".filter").forEach((b) => b.classList.toggle("is-active", b === btn));
  renderBoard();
}));
$("#boardSearch").addEventListener("input", renderBoard);

$("#postForm").addEventListener("submit", (e) => {
  e.preventDefault();
  posts.unshift({
    id: "p" + Date.now(),
    cat: $("#postCategory").value,
    title: $("#postTitle").value.trim(),
    body: $("#postBody").value.trim(),
    name: $("#postName").value.trim(),
    when: "Just now",
  });
  e.target.reset();
  activeFilter = "all";
  $$(".filter").forEach((b) => b.classList.toggle("is-active", b.dataset.filter === "all"));
  renderBoard();
  toast("Pinned to the board.");
  $("#boardGrid").scrollIntoView({ behavior: "smooth", block: "start" });
});

/* ---------- events ---------- */
function renderEvents() {
  $("#eventList").innerHTML = EVENTS.map((ev) => {
    const joined = !!rsvps[ev.id];
    return `
    <article class="event">
      <p class="event-when">${esc(ev.when)}</p>
      <h3>${esc(ev.title)}</h3>
      <p>${esc(ev.body)}</p>
      <div class="event-foot">
        <span class="event-count">${ev.base + (joined ? 1 : 0)} going <span class="sample-tag">(sample)</span></span>
        <button type="button" class="rsvp" data-rsvp="${ev.id}" aria-pressed="${joined}">
          ${joined ? "You're in ✓" : "I'm in"}</button>
      </div>
    </article>`;
  }).join("");
  store.set("rsvps", rsvps);
}
$("#eventList").addEventListener("click", (e) => {
  const id = e.target.dataset.rsvp;
  if (!id) return;
  rsvps[id] = !rsvps[id];
  renderEvents();
  toast(rsvps[id] ? "You're in. See you there." : "Removed — maybe next time.");
});

/* ---------- init ---------- */
$("#assignmentDue").min = inDays(0);
renderSchedule();
renderAssignments();
renderBoard();
renderEvents();
setInterval(renderSchedule, 60000);
