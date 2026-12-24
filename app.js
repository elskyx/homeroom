"use strict";
/* Homeroom — vanilla JS, localStorage persistence, no tracking.
   Sample data is labelled "Sample"/"Contoh" everywhere it appears.
   Languages: English + Bahasa Indonesia. Theme: light + dark.
   Installable PWA; the service worker caches the app shell for offline use. */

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
  getRaw(key) { try { return localStorage.getItem("homeroom:" + key); } catch { return null; } },
  setRaw(key, value) { try { localStorage.setItem("homeroom:" + key, value); } catch {} },
};

/* ---------- i18n ---------- */
const STRINGS = {
  en: {
    skip: "Skip to the app", navToday: "Today", navBoard: "Board", navEvents: "Events", navAbout: "About",
    postToBoard: "Post to the board",
    heroTitle: "School life,<br>sorted in one<br><em>homeroom.</em>",
    lede: "Assignments live in one chat, club news in another, and the lost umbrella in nobody's memory. Homeroom puts the schedule, the homework, the notice board and peer help on a single page your whole class can actually check.",
    seeToday: "See today at a glance", browseBoard: "Browse the board",
    heroNote: "No account. Works offline. Everything you add stays in your browser.",
    sticker: "you've<br>got this",
    todayTitle: "Today, without the group-chat archaeology",
    todaySub: "Your lessons in order, and every assignment with its deadline. Tick things off as you finish them — Homeroom remembers, even after you close the tab.",
    scheduleTitle: "Class schedule",
    scheduleNote: "Sample timetable shown. A real class would load its own from one shared link.",
    sampleTimetable: "Sample timetable", schoolOut: "Sample · school's out", now: "now", next: "next", schoolOutTitle: "School's out",
    undo: "Undo", showAll: "Show all posts", blankField: "Type something here first.", today: "Today", yesterday: "Yesterday",
    assignmentsTitle: "Assignments", assignmentsEmpty: "Nothing here. Add your first assignment below.",
    assignmentTitleLabel: "Assignment title", subjectLabel: "Subject", dueDateLabel: "Due date",
    assignmentPlaceholder: "e.g. Maths worksheet 4.2", addAssignment: "Add assignment",
    yourData: "Your data", exportJson: "Export JSON", importJson: "Import JSON",
    boardTitle: "The notice board, minus the lost sticky notes",
    boardSub: "Lost something? Running a club? Stuck on quadratic equations at 9pm? Post it where classmates will actually see it.",
    filterAll: "Everything", catLost: "Lost & found", catClub: "Clubs", catHelp: "Peer help",
    searchBoard: "Search the board", searchPlaceholder: "Search the board…",
    boardEmpty: "No posts match that. Try a different filter or search.",
    categoryLabel: "Category", headlineLabel: "Headline", detailsLabel: "Details", firstNameLabel: "Your first name",
    headlinePlaceholder: "e.g. Found: blue water bottle, gym bench",
    detailsPlaceholder: "Where, when, and how to reach you. No phone numbers — use your school email or meet in person.",
    namePlaceholder: "e.g. Rizky", pinIt: "Pin it to the board",
    postNote: "Posts are saved in this browser only in this demo. Sample posts are labelled.",
    eventsTitle: "What's on this week",
    eventsSub: "Club sessions, community clean-ups and study groups. Tap “I'm in” so organisers know how many chairs to set out.",
    aboutTitle: "Why I built this",
    aboutP1: "I'm a grade 11 student in Bintan, Indonesia. In my class, homework deadlines travel through three chat groups, club announcements get buried under stickers, and lost property is announced by shouting down the corridor.",
    aboutP2: "Homeroom is my answer: one calm page that a whole class — and the community around the school — can open in five seconds. It runs entirely in the browser, works on a cheap phone, and needs no account, because the students who need it most are the ones with the least data to spare.",
    principle1: "<strong>Five-second check.</strong> Today first, everything else one scroll away.",
    principle2: "<strong>No account, no tracking.</strong> Your lists live on your device, not on a server.",
    principle3: "<strong>Community, not just class.</strong> Clubs, clean-ups and peer help sit beside homework.",
    principle4: "<strong>Honest sample data.</strong> Demo posts are labelled “Sample” — nothing here pretends to be real.",
    footerBuilt: "Built solo for Cosmo Hacks 2026 — High School division.<br>Theme: Tech for Student &amp; Community Life.",
    disclosureTitle: "Disclosure",
    disclosureBody: "AI tools assisted with writing and reviewing code for this project, as permitted by the Cosmo Hacks rules. The idea, design decisions and final build are the author's.",
    sourceTitle: "Source", sourceBody: "Plain HTML, CSS and JavaScript. No build step.",
    sample: "Sample", samplePost: "Sample post", justNow: "Just now",
    allClear: "All clear", stillToDo: (n) => `${n} still to do`,
    progress: (done, total) => `${done} of ${total} assignment${total === 1 ? "" : "s"} done`,
    dueOn: (d) => `Due ${d}`, overdue: (d) => `Overdue — was due ${d}`,
    dueToday: "Due today", dueTomorrow: "Due tomorrow", dueInDays: (d, n) => `Due ${d} · in ${n} days`,
    markDone: (t) => `Mark “${t}” as done`, markNotDone: (t) => `Mark “${t}” as not done`,
    deleteAssignment: (t) => `Delete “${t}”`,
    toastDone: "Done. One less thing on your mind.", toastUndone: "Back on the list.",
    toastDeleted: "Assignment deleted.", toastAdded: "Assignment added. Future you says thanks.",
    toastPinned: "Pinned to the board.", toastIn: "You're in. See you there.", toastOut: "Removed — maybe next time.",
    going: (n) => `${n} going`, imIn: "I'm in", youreIn: "You're in",
    alertTitle: "Deadline check", alertDismiss: "Dismiss for today",
    alertOverdue: (t, d) => `“${t}” is overdue (was due ${d}).`,
    alertToday: (t) => `“${t}” is due today.`,
    alertTomorrow: (t) => `“${t}” is due tomorrow.`,
    toastExported: "Exported. Keep that file somewhere safe.",
    importConfirm: "Importing replaces your current assignments, posts and RSVPs on this device. Continue?",
    toastImported: "Imported. Your data is back.",
    toastImportBad: "That file is not a Homeroom export. Nothing was changed.",
    themeToDark: "Switch to dark mode", themeToLight: "Switch to light mode",
    locale: "en-GB",
  },
  id: {
    skip: "Lompat ke aplikasi", navToday: "Hari ini", navBoard: "Papan", navEvents: "Acara", navAbout: "Tentang",
    postToBoard: "Posting ke papan",
    heroTitle: "Kehidupan sekolah,<br>rapi dalam satu<br><em>homeroom.</em>",
    lede: "Tugas ada di satu grup chat, info ekskul di grup lain, dan payung yang hilang tidak diingat siapa pun. Homeroom menaruh jadwal, PR, papan pengumuman, dan bantuan teman dalam satu halaman yang benar-benar bisa dicek sekelas.",
    seeToday: "Lihat hari ini sekilas", browseBoard: "Lihat papan pengumuman",
    heroNote: "Tanpa akun. Bisa offline. Semua yang kamu tambahkan tersimpan di browser-mu.",
    sticker: "kamu<br>pasti bisa",
    todayTitle: "Hari ini, tanpa menggali grup chat",
    todaySub: "Pelajaranmu berurutan, dan setiap tugas dengan tenggatnya. Centang yang sudah selesai — Homeroom mengingatnya, bahkan setelah tab ditutup.",
    scheduleTitle: "Jadwal pelajaran",
    scheduleNote: "Jadwal contoh ditampilkan. Kelas sungguhan akan memuat jadwalnya sendiri dari satu tautan bersama.",
    sampleTimetable: "Jadwal contoh", schoolOut: "Contoh · sekolah selesai", now: "sekarang", next: "berikutnya", schoolOutTitle: "Sekolah selesai",
    undo: "Urungkan", showAll: "Tampilkan semua", blankField: "Isi dulu bagian ini.", today: "Hari ini", yesterday: "Kemarin",
    assignmentsTitle: "Tugas", assignmentsEmpty: "Kosong. Tambahkan tugas pertamamu di bawah.",
    assignmentTitleLabel: "Judul tugas", subjectLabel: "Mata pelajaran", dueDateLabel: "Tanggal tenggat",
    assignmentPlaceholder: "cth. LKS Matematika 4.2", addAssignment: "Tambah tugas",
    yourData: "Datamu", exportJson: "Ekspor JSON", importJson: "Impor JSON",
    boardTitle: "Papan pengumuman, tanpa catatan tempel yang hilang",
    boardSub: "Kehilangan sesuatu? Mengelola ekskul? Mentok di persamaan kuadrat jam 9 malam? Posting di tempat yang benar-benar dilihat teman sekelas.",
    filterAll: "Semua", catLost: "Barang hilang & temuan", catClub: "Ekskul", catHelp: "Bantuan teman",
    searchBoard: "Cari di papan", searchPlaceholder: "Cari di papan…",
    boardEmpty: "Tidak ada postingan yang cocok. Coba filter atau kata kunci lain.",
    categoryLabel: "Kategori", headlineLabel: "Judul", detailsLabel: "Detail", firstNameLabel: "Nama depanmu",
    headlinePlaceholder: "cth. Ditemukan: botol minum biru, bangku gym",
    detailsPlaceholder: "Di mana, kapan, dan cara menghubungimu. Tanpa nomor HP — pakai email sekolah atau bertemu langsung.",
    namePlaceholder: "cth. Rizky", pinIt: "Tempel ke papan",
    postNote: "Postingan hanya tersimpan di browser ini dalam demo ini. Postingan contoh diberi label.",
    eventsTitle: "Acara minggu ini",
    eventsSub: "Sesi ekskul, bersih-bersih komunitas, dan kelompok belajar. Ketuk “Aku ikut” supaya panitia tahu berapa kursi yang disiapkan.",
    aboutTitle: "Kenapa aku membuat ini",
    aboutP1: "Aku siswa kelas 11 di Bintan, Indonesia. Di kelasku, tenggat PR berpindah lewat tiga grup chat, pengumuman ekskul tenggelam di bawah stiker, dan barang hilang diumumkan dengan berteriak di koridor.",
    aboutP2: "Homeroom adalah jawabanku: satu halaman tenang yang bisa dibuka sekelas — dan komunitas di sekitar sekolah — dalam lima detik. Berjalan sepenuhnya di browser, lancar di HP murah, dan tanpa akun, karena siswa yang paling membutuhkannya adalah yang kuotanya paling terbatas.",
    principle1: "<strong>Cek lima detik.</strong> Hari ini dulu, sisanya tinggal scroll.",
    principle2: "<strong>Tanpa akun, tanpa pelacakan.</strong> Daftarmu tinggal di perangkatmu, bukan di server.",
    principle3: "<strong>Komunitas, bukan cuma kelas.</strong> Ekskul, bersih-bersih, dan bantuan teman berdampingan dengan PR.",
    principle4: "<strong>Data contoh yang jujur.</strong> Postingan demo diberi label “Contoh” — tidak ada yang berpura-pura nyata.",
    footerBuilt: "Dibuat sendiri untuk Cosmo Hacks 2026 — divisi SMA.<br>Tema: Tech for Student &amp; Community Life.",
    disclosureTitle: "Keterbukaan",
    disclosureBody: "Alat AI membantu menulis dan meninjau kode proyek ini, sebagaimana diizinkan aturan Cosmo Hacks. Ide, keputusan desain, dan hasil akhir adalah milik penulis.",
    sourceTitle: "Sumber", sourceBody: "HTML, CSS, dan JavaScript murni. Tanpa build step.",
    sample: "Contoh", samplePost: "Postingan contoh", justNow: "Baru saja",
    allClear: "Semua beres", stillToDo: (n) => `${n} belum selesai`,
    progress: (done, total) => `${done} dari ${total} tugas selesai`,
    dueOn: (d) => `Tenggat ${d}`, overdue: (d) => `Terlambat — tenggatnya ${d}`,
    dueToday: "Tenggat hari ini", dueTomorrow: "Tenggat besok", dueInDays: (d, n) => `Tenggat ${d} · ${n} hari lagi`,
    markDone: (t) => `Tandai “${t}” selesai`, markNotDone: (t) => `Tandai “${t}” belum selesai`,
    deleteAssignment: (t) => `Hapus “${t}”`,
    toastDone: "Selesai. Satu beban berkurang.", toastUndone: "Kembali ke daftar.",
    toastDeleted: "Tugas dihapus.", toastAdded: "Tugas ditambahkan. Dirimu di masa depan berterima kasih.",
    toastPinned: "Ditempel ke papan.", toastIn: "Kamu ikut. Sampai jumpa di sana.", toastOut: "Dibatalkan — mungkin lain kali.",
    going: (n) => `${n} ikut`, imIn: "Aku ikut", youreIn: "Kamu ikut",
    alertTitle: "Cek tenggat", alertDismiss: "Tutup untuk hari ini",
    alertOverdue: (t, d) => `“${t}” sudah terlambat (tenggatnya ${d}).`,
    alertToday: (t) => `“${t}” tenggatnya hari ini.`,
    alertTomorrow: (t) => `“${t}” tenggatnya besok.`,
    toastExported: "Sudah diekspor. Simpan file itu baik-baik.",
    importConfirm: "Impor akan mengganti tugas, postingan, dan RSVP saat ini di perangkat ini. Lanjut?",
    toastImported: "Sudah diimpor. Datamu kembali.",
    toastImportBad: "File itu bukan ekspor Homeroom. Tidak ada yang diubah.",
    themeToDark: "Ganti ke mode gelap", themeToLight: "Ganti ke mode terang",
    locale: "id-ID",
  },
};

const SUBJECTS = {
  Maths: { en: "Maths", id: "Matematika" }, English: { en: "English", id: "Bahasa Inggris" },
  Science: { en: "Science", id: "IPA" }, History: { en: "History", id: "Sejarah" },
  Computing: { en: "Computing", id: "Informatika" }, Art: { en: "Art", id: "Seni" },
  Other: { en: "Other", id: "Lainnya" },
};

let lang = document.documentElement.lang === "id" ? "id" : "en";
const t = (key, ...args) => {
  const v = STRINGS[lang][key] ?? STRINGS.en[key] ?? key;
  return typeof v === "function" ? v(...args) : v;
};
const subjectName = (s) => (SUBJECTS[s] ? SUBJECTS[s][lang] : s);

/* ---------- sample data (labelled in the UI) ---------- */
const SCHEDULE = [
  { time: "07:30", subject: { en: "Homeroom & announcements", id: "Wali kelas & pengumuman" }, teacher: { en: "Ms. Sari", id: "Bu Sari" }, room: { en: "Room 11B", id: "Ruang 11B" } },
  { time: "08:00", subject: { en: "Mathematics", id: "Matematika" }, teacher: { en: "Mr. Andi", id: "Pak Andi" }, room: { en: "Room 11B", id: "Ruang 11B" } },
  { time: "09:30", subject: { en: "English", id: "Bahasa Inggris" }, teacher: { en: "Ms. Dewi", id: "Bu Dewi" }, room: { en: "Room 11B", id: "Ruang 11B" } },
  { time: "11:00", subject: { en: "Computing", id: "Informatika" }, teacher: { en: "Mr. Bimo", id: "Pak Bimo" }, room: { en: "Lab 2", id: "Lab 2" } },
  { time: "13:00", subject: { en: "Science", id: "IPA" }, teacher: { en: "Ms. Rina", id: "Bu Rina" }, room: { en: "Lab 1", id: "Lab 1" } },
  { time: "14:30", subject: { en: "Art & design", id: "Seni & desain" }, teacher: { en: "Ms. Maya", id: "Bu Maya" }, room: { en: "Studio", id: "Studio" } },
];

// Local calendar date. toISOString() is UTC and gives yesterday before 07:00 in UTC+7.
const isoDay = (d) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
const inDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return isoDay(d); };

const SAMPLE_ASSIGNMENTS = [
  { id: "s1", title: "Maths worksheet 4.2 — quadratic equations", subject: "Maths", due: inDays(1), done: false, sample: true },
  { id: "s2", title: "English essay draft: my neighbourhood", subject: "English", due: inDays(3), done: false, sample: true },
  { id: "s3", title: "Science lab report — plant growth", subject: "Science", due: inDays(5), done: true, sample: true },
];
const SAMPLE_TITLES_ID = {
  s1: "LKS Matematika 4.2 — persamaan kuadrat",
  s2: "Draf esai Bahasa Inggris: lingkunganku",
  s3: "Laporan lab IPA — pertumbuhan tanaman",
};
const assignmentTitle = (a) => (a.sample && lang === "id" && SAMPLE_TITLES_ID[a.id]) ? SAMPLE_TITLES_ID[a.id] : a.title;

const SAMPLE_POSTS = [
  { id: "p1", cat: "lost", title: "Found: blue water bottle by the gym bench",
    body: "Left after PE on Tuesday. It's with the school office — describe the sticker on it to claim it.",
    name: "Sample post", when: "Sample", sample: true },
  { id: "p2", cat: "club", title: "Robotics club is recruiting two new members",
    body: "We meet Thursdays after school in Lab 2. No experience needed, we teach soldering and basic Python. Grade 10–11 welcome.",
    name: "Sample post", when: "Sample", sample: true },
  { id: "p3", cat: "help", title: "Stuck on quadratic equations? Study group Friday",
    body: "A few of us are working through worksheet 4.2 together in the library, Friday 15:30. Bring your questions, leave with answers.",
    name: "Sample post", when: "Sample", sample: true },
  { id: "p4", cat: "lost", title: "Lost: black umbrella, canteen table near the window",
    body: "Probably taken by mistake on a rainy afternoon — it happens. If you have it, please drop it at the office, no questions asked.",
    name: "Sample post", when: "Sample", sample: true },
  { id: "p5", cat: "club", title: "Beach clean-up crew — Saturday morning",
    body: "Our environment club is cleaning the shore near the harbour, 07:00–09:00. Gloves and bags provided. Community members welcome too.",
    name: "Sample post", when: "Sample", sample: true },
  { id: "p6", cat: "help", title: "Need a proofreader for your English essay?",
    body: "I'm happy to swap: I'll read yours if you read mine. We can meet in the library or share drafts through school email.",
    name: "Sample post", when: "Sample", sample: true },
];
const SAMPLE_POSTS_ID = {
  p1: { title: "Ditemukan: botol minum biru di bangku gym", body: "Tertinggal setelah olahraga hari Selasa. Ada di kantor sekolah — sebutkan stikernya untuk mengambilnya." },
  p2: { title: "Ekskul robotik membuka dua anggota baru", body: "Kami bertemu Kamis sepulang sekolah di Lab 2. Tanpa pengalaman, kami ajarkan menyolder dan Python dasar. Kelas 10–11 boleh ikut." },
  p3: { title: "Mentok di persamaan kuadrat? Kelompok belajar Jumat", body: "Beberapa dari kami mengerjakan LKS 4.2 bersama di perpustakaan, Jumat 15:30. Bawa pertanyaanmu, pulang dengan jawaban." },
  p4: { title: "Hilang: payung hitam, meja kantin dekat jendela", body: "Mungkin terbawa tanpa sengaja di sore hujan — wajar. Kalau ada padamu, titipkan ke kantor saja, tanpa ditanya-tanya." },
  p5: { title: "Tim bersih-bersih pantai — Sabtu pagi", body: "Ekskul lingkungan kami membersihkan pantai dekat pelabuhan, 07:00–09:00. Sarung tangan dan kantong disediakan. Warga sekitar juga boleh ikut." },
  p6: { title: "Butuh proofreader untuk esai Bahasa Inggrismu?", body: "Aku senang bertukar: kubaca punyamu kalau kamu baca punyaku. Kita bisa bertemu di perpustakaan atau berbagi draf lewat email sekolah." },
};

const EVENTS = [
  { id: "e1", when: { en: "Thursday · 15:30", id: "Kamis · 15:30" }, title: { en: "Robotics club session", id: "Sesi ekskul robotik" },
    body: { en: "Line-follower robots this week. Lab 2, bring your notebook.", id: "Robot line-follower minggu ini. Lab 2, bawa buku catatanmu." }, base: 12 },
  { id: "e2", when: { en: "Friday · 15:30", id: "Jumat · 15:30" }, title: { en: "Maths study group", id: "Kelompok belajar Matematika" },
    body: { en: "Quadratic equations, worksheet 4.2, library corner table.", id: "Persamaan kuadrat, LKS 4.2, meja pojok perpustakaan." }, base: 7 },
  { id: "e3", when: { en: "Saturday · 07:00", id: "Sabtu · 07:00" }, title: { en: "Community beach clean-up", id: "Bersih-bersih pantai komunitas" },
    body: { en: "Shore near the harbour. Gloves, bags and drinking water provided.", id: "Pantai dekat pelabuhan. Sarung tangan, kantong, dan air minum disediakan." }, base: 23 },
];

/* ---------- state ---------- */
let assignments = store.get("assignments", SAMPLE_ASSIGNMENTS);
let posts = store.get("posts", SAMPLE_POSTS);
let rsvps = store.get("rsvps", {});
let activeFilter = "all";

// Saved sample items keep moving with the calendar, so a returning visitor never sees stale demo deadlines.
assignments.forEach((a) => {
  const sample = a.sample && SAMPLE_ASSIGNMENTS.find((x) => x.id === a.id);
  if (sample) a.due = sample.due;
});

/* ---------- toast ---------- */
let toastTimer;
let toastUndo = null;
let toastReturn = null;
function hideToast() {
  const t = $("#toast");
  // Never pull the Undo button away from someone who is on it.
  if (t.matches(":hover") || t.contains(document.activeElement)) { toastTimer = setTimeout(hideToast, 2000); return; }
  t.classList.remove("show");
  toastUndo = null;
}
function toast(msg, undo) {
  $("#toastMsg").textContent = msg;
  toastUndo = undo || null;
  $("#toastAction").hidden = !undo;
  $("#toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, undo ? 7000 : 3200);
}
$("#toastAction").addEventListener("click", () => {
  const undo = toastUndo;
  toastUndo = null;
  $("#toast").classList.remove("show");
  if (undo) undo();
});

/* ---------- motion (optional: the app works the same without the library) ---------- */
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
function move(el, keyframes, duration = 0.35) {
  if (!el || !window.Motion || reducedMotion.matches) return;
  window.Motion.animate(el, keyframes, { duration, ease: [0.22, 1, 0.36, 1] })
    .then(() => { el.style.transform = ""; el.style.opacity = ""; }); // hand control back to CSS hover states
}
const enter = { opacity: [0, 1], transform: ["translateY(-12px)", "translateY(0px)"] };

/* Sliding highlight behind the active item (pattern from CuiCui's animated tabs). */
function placePill(group, activeSelector) {
  let pill = group.querySelector(":scope > .pill");
  if (!pill) {
    pill = document.createElement("span");
    pill.className = "pill";
    pill.setAttribute("aria-hidden", "true");
    group.prepend(pill);
    group.classList.add("has-pill");
  }
  const item = group.querySelector(activeSelector);
  if (!item || !item.offsetWidth) { pill.classList.remove("on", "slides"); return; }
  pill.style.width = item.offsetWidth + "px";
  pill.style.height = item.offsetHeight + "px";
  pill.style.transform = `translate(${item.offsetLeft}px, ${item.offsetTop}px)`;
  if (pill.classList.contains("on")) pill.classList.add("slides"); // never slide in from the corner
  pill.classList.add("on");
}
function placePills() {
  placePill($(".filters"), ".is-active");
  placePill($(".tabbar"), "[aria-current]");
}

/* Reject values made only of spaces, using the browser's own validation bubble. */
function filled(...fields) {
  return fields.every((f) => {
    f.setCustomValidity(f.value.trim() ? "" : t("blankField"));
    if (!f.validity.valid) { f.reportValidity(); return false; }
    return true;
  });
}
document.addEventListener("input", (e) => e.target.setCustomValidity && e.target.setCustomValidity(""));

/* ---------- theme ---------- */
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  store.setRaw("theme", theme);
  const btn = $("#themeToggle");
  btn.setAttribute("aria-pressed", String(theme === "dark"));
  btn.setAttribute("aria-label", theme === "dark" ? t("themeToLight") : t("themeToDark"));
  $("#themeColor").setAttribute("content", theme === "dark" ? "#10231c" : "#f7f1e3");
}
$("#themeToggle").addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

/* ---------- language ---------- */
function applyLang(next) {
  lang = next === "id" ? "id" : "en";
  document.documentElement.lang = lang;
  store.setRaw("lang", lang);
  document.title = lang === "id"
    ? "Homeroom — kehidupan sekolah, rapi dalam satu tempat"
    : "Homeroom — school life, sorted in one place";
  $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  $("#assignmentTitle").placeholder = t("assignmentPlaceholder");
  $("#boardSearch").placeholder = t("searchPlaceholder");
  $("#postTitle").placeholder = t("headlinePlaceholder");
  $("#postBody").placeholder = t("detailsPlaceholder");
  $("#postName").placeholder = t("namePlaceholder");
  $$("#assignmentSubject option").forEach((o) => { o.textContent = subjectName(o.value); });
  $$("#postCategory option").forEach((o) => {
    o.textContent = t(o.value === "lost" ? "catLost" : o.value === "club" ? "catClub" : "catHelp");
  });
  const sw = $("#langSwitch");
  sw.dataset.active = lang;
  $$("#langSwitch button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  applyTheme(document.documentElement.dataset.theme || "light");
  renderAll();
  placePills(); // labels changed width
}
$$("#langSwitch button").forEach((b) =>
  b.addEventListener("click", () => applyLang(b.dataset.lang)));

/* ---------- schedule ---------- */
function renderSchedule() {
  const now = new Date();
  const mins = now.getHours() * 60 + now.getMinutes();
  const toMins = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
  let nowIdx = -1;
  SCHEDULE.forEach((s, i) => { if (mins >= toMins(s.time)) nowIdx = i; });
  const schoolOver = mins > toMins(SCHEDULE[SCHEDULE.length - 1].time) + 60;
  const live = schoolOver ? -1 : nowIdx;

  $("#scheduleList").innerHTML = SCHEDULE.map((s, i) => `
    <li class="${i === live ? "is-now" : !schoolOver && i < nowIdx ? "is-past" : ""}">
      <time>${s.time}</time>
      <span><span class="subject">${esc(s.subject[lang])}${i === live ? ` <span class="now-tag">· ${esc(t("now"))}</span>` : ""}</span>
      <span class="teacher">${esc(s.teacher[lang])}</span></span>
      <span class="room">${esc(s.room[lang])}</span>
    </li>`).join("");

  // The hero shows four lessons starting from the current one.
  const from = Math.max(0, Math.min(live, SCHEDULE.length - 4));
  const next = schoolOver ? -1 : nowIdx + 1;
  $("#heroSchedule").innerHTML = SCHEDULE.slice(from, from + 4).map((s, j) => {
    const i = from + j;
    const tag = i === live ? t("now") : i === next ? t("next") : "";
    return `<li class="${i === live ? "is-now" : ""}"><time>${s.time}</time><span>${esc(s.subject[lang])}${tag ? `<span class="tag">${esc(tag)}</span>` : ""}</span><span class="room">${esc(s.room[lang])}</span></li>`;
  }).join("");
  $("#panelTitle").textContent = schoolOver ? t("schoolOutTitle") : t("navToday");

  $("#heroDate").textContent = now.toLocaleDateString(t("locale"),
    { weekday: "long", day: "numeric", month: "long" });
  $("#nowChip").textContent = schoolOver ? t("schoolOut") : t("sampleTimetable");
}

/* ---------- assignments + deadline alerts ---------- */
function daysUntil(due) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return Math.round((new Date(due + "T00:00:00") - today) / 86400000);
}
function niceDate(due) {
  return new Date(due + "T00:00:00").toLocaleDateString(t("locale"),
    { weekday: "short", day: "numeric", month: "short" });
}
function dueLabel(a) {
  const diff = daysUntil(a.due), nice = niceDate(a.due);
  if (a.done) return esc(t("dueOn", nice));
  if (diff < 0) return `<span class="overdue">${esc(t("overdue", nice))}</span>`;
  if (diff === 0) return `<span class="soon">${esc(t("dueToday"))}</span>`;
  if (diff === 1) return `<span class="soon">${esc(t("dueTomorrow"))}</span>`;
  return esc(t("dueInDays", nice, diff));
}

function renderDeadlineAlerts() {
  const box = $("#deadlineAlerts");
  const urgent = assignments
    .filter((a) => !a.done && daysUntil(a.due) <= 1)
    .sort((a, b) => a.due.localeCompare(b.due));
  const todayKey = inDays(0);
  const dismissed = store.get("alertsDismissed", null);
  const signature = todayKey + ":" + urgent.map((a) => a.id + "@" + a.due).join(",");
  if (!urgent.length || dismissed === signature) { box.hidden = true; box.innerHTML = ""; return; }
  const html = `
    <div class="alert-head">
      <strong>${esc(t("alertTitle"))}</strong>
      <button type="button" class="alert-dismiss" id="alertDismiss">${esc(t("alertDismiss"))}</button>
    </div>
    <ul>${urgent.map((a) => {
      const diff = daysUntil(a.due);
      const msg = diff < 0 ? t("alertOverdue", assignmentTitle(a), niceDate(a.due))
        : diff === 0 ? t("alertToday", assignmentTitle(a))
        : t("alertTomorrow", assignmentTitle(a));
      return `<li class="${diff < 0 ? "is-overdue" : ""}">${esc(msg)}</li>`;
    }).join("")}</ul>`;
  if (!box.hidden && box.dataset.html === html) return;
  box.dataset.html = html;
  box.hidden = false;
  box.innerHTML = html;
  $("#alertDismiss").addEventListener("click", () => {
    store.set("alertsDismissed", signature);
    renderDeadlineAlerts();
    $("#assignmentTitle").focus({ preventScroll: true });
  });
}

function renderAssignments() {
  const sorted = [...assignments].sort((a, b) =>
    (a.done - b.done) || a.due.localeCompare(b.due));
  $("#assignmentList").innerHTML = sorted.map((a) => `
    <li class="${a.done ? "is-done" : ""}" data-id="${esc(a.id)}">
      <label class="check"><input type="checkbox" data-toggle="${esc(a.id)}" ${a.done ? "checked" : ""}
        aria-label="${esc(a.done ? t("markNotDone", assignmentTitle(a)) : t("markDone", assignmentTitle(a)))}"></label>
      <div class="assignment-main">
        <span class="assignment-title">${esc(assignmentTitle(a))}</span>
        <div class="assignment-meta">${esc(subjectName(a.subject))} · ${dueLabel(a)}${a.sample ? ` · <span class="sample-tag">${esc(t("sample"))}</span>` : ""}</div>
      </div>
      <button type="button" class="delete-btn" data-delete="${esc(a.id)}"
        aria-label="${esc(t("deleteAssignment", assignmentTitle(a)))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    </li>`).join("");
  $("#assignmentsEmpty").hidden = assignments.length > 0;

  const done = assignments.filter((a) => a.done).length;
  const open = assignments.length - done;
  $("#dueChip").textContent = open === 0 ? t("allClear") : t("stillToDo", open);
  $("#heroProgressText").textContent = t("progress", done, assignments.length);
  const pct = assignments.length ? Math.round((done / assignments.length) * 100) : 0;
  $("#heroProgressFill").style.width = pct + "%";
  $("#heroProgressBar").setAttribute("aria-valuenow", pct);
  store.set("assignments", assignments);
  renderDeadlineAlerts();
}

// Re-render, then let rows that changed place glide there (FLIP).
function reorderAssignments() {
  const rows = () => $$("#assignmentList li");
  const before = new Map(rows().map((li) => [li.dataset.id, li.getBoundingClientRect().top]));
  renderAssignments();
  rows().forEach((li) => {
    const old = before.get(li.dataset.id);
    if (old === undefined) return move(li, enter);
    const delta = old - li.getBoundingClientRect().top;
    if (delta) move(li, { transform: [`translateY(${delta}px)`, "translateY(0px)"] });
  });
}

$("#assignmentList").addEventListener("change", (e) => {
  const id = e.target.dataset.toggle;
  const a = id && assignments.find((x) => x.id === id);
  if (!a) return;
  a.done = e.target.checked;
  reorderAssignments();
  $(`[data-toggle="${CSS.escape(id)}"]`).focus({ preventScroll: true });
  toast(a.done ? t("toastDone") : t("toastUndone"));
});
$("#assignmentList").addEventListener("click", (e) => {
  const id = e.target.dataset.delete;
  const index = assignments.findIndex((x) => x.id === id);
  if (index < 0) return;
  const [removed] = assignments.splice(index, 1);
  const row = $$("#assignmentList li").findIndex((li) => li.dataset.id === id);
  reorderAssignments();
  const boxes = $$("[data-toggle]");
  toastReturn = boxes[Math.min(row, boxes.length - 1)] || $("#assignmentTitle");
  toast(t("toastDeleted"), () => {
    assignments.splice(index, 0, removed);
    reorderAssignments();
    $(`[data-toggle="${CSS.escape(removed.id)}"]`).focus();
  });
  if (e.detail === 0) $("#toastAction").focus(); // keyboard users land on Undo
});
$("#toast").addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  $("#toast").classList.remove("show");
  if (toastReturn) toastReturn.focus();
});
$("#assignmentForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!filled($("#assignmentTitle"))) return;
  assignments.push({
    id: "a" + Date.now(),
    title: $("#assignmentTitle").value.trim(),
    subject: $("#assignmentSubject").value,
    due: $("#assignmentDue").value,
    done: false,
  });
  e.target.reset();
  reorderAssignments();
  toast(t("toastAdded"));
});

/* ---------- export / import ---------- */
$("#exportBtn").addEventListener("click", () => {
  const data = {
    app: "homeroom", version: 1, exportedAt: new Date().toISOString(),
    lang, theme: document.documentElement.dataset.theme,
    assignments, posts, rsvps,
  };
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `homeroom-export-${inDays(0)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(t("toastExported"));
});

const isStr = (v, max = 500) => typeof v === "string" && v.length <= max;
function validImport(d) {
  if (!d || d.app !== "homeroom" || !Array.isArray(d.assignments) || !Array.isArray(d.posts)) return false;
  const okAssignment = (a) => a && isStr(a.id, 64) && isStr(a.title, 200) && isStr(a.subject, 64) &&
    /^\d{4}-\d{2}-\d{2}$/.test(a.due || "") && typeof a.done === "boolean";
  const okPost = (p) => p && isStr(p.id, 64) && ["lost", "club", "help"].includes(p.cat) &&
    isStr(p.title, 200) && isStr(p.body, 1000) && isStr(p.name, 100);
  return d.assignments.every(okAssignment) && d.posts.every(okPost) &&
    (d.rsvps === undefined || (d.rsvps && typeof d.rsvps === "object" && !Array.isArray(d.rsvps)));
}
$("#importFile").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  let data;
  try { data = JSON.parse(await file.text()); } catch { data = null; }
  if (!validImport(data)) { toast(t("toastImportBad")); return; }
  if (!confirm(t("importConfirm"))) return;
  assignments = data.assignments;
  posts = data.posts;
  rsvps = data.rsvps || {};
  store.set("posts", posts); store.set("rsvps", rsvps);
  if (data.theme === "dark" || data.theme === "light") applyTheme(data.theme);
  if (data.lang === "id" || data.lang === "en") applyLang(data.lang); else renderAll();
  toast(t("toastImported"));
});

/* ---------- board ---------- */
const CAT_KEY = { lost: "catLost", club: "catClub", help: "catHelp" };
const isSamplePost = (p) => p.sample || (SAMPLE_POSTS_ID[p.id] && p.name === "Sample post");
function postText(p) {
  if (isSamplePost(p) && lang === "id" && SAMPLE_POSTS_ID[p.id]) return SAMPLE_POSTS_ID[p.id];
  return { title: p.title, body: p.body };
}
// Posts made here are stamped in their id, so the date stays true after "today".
function postedLabel(p) {
  const stamp = Number(p.id.slice(1));
  if (!(stamp > 1e12)) return p.when === "Just now" ? t("justNow") : p.when;
  const day = isoDay(new Date(stamp));
  if (day === inDays(0)) return t("today");
  if (day === inDays(-1)) return t("yesterday");
  return new Date(stamp).toLocaleDateString(t("locale"), { day: "numeric", month: "short" });
}

function renderBoard() {
  const q = $("#boardSearch").value.trim().toLowerCase();
  const visible = posts.filter((p) => {
    const txt = postText(p);
    return (activeFilter === "all" || p.cat === activeFilter) &&
      (!q || (txt.title + " " + txt.body + " " + p.title + " " + p.body).toLowerCase().includes(q));
  });
  $("#boardGrid").innerHTML = visible.map((p) => {
    const txt = postText(p);
    return `
    <article class="post">
      <span class="post-cat cat-${p.cat}">${esc(t(CAT_KEY[p.cat]))}</span>
      <h3>${esc(txt.title)}</h3>
      <p>${esc(txt.body)}</p>
      <div class="post-meta">${isSamplePost(p) ? `<span class="sample-tag">${esc(t("samplePost"))}</span>` : `<span>${esc(p.name)}</span><span>${esc(postedLabel(p))}</span>`}</div>
    </article>`;
  }).join("");
  $("#boardEmpty").hidden = visible.length > 0;
  store.set("posts", posts);
}

function setFilter(filter) {
  activeFilter = filter;
  $$(".filters .filter").forEach((b) => {
    const on = b.dataset.filter === filter;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-pressed", on);
  });
  placePill($(".filters"), ".is-active");
  renderBoard();
}
$$(".filters .filter").forEach((btn) => btn.addEventListener("click", () => setFilter(btn.dataset.filter)));
$("#boardReset").addEventListener("click", () => {
  $("#boardSearch").value = "";
  setFilter("all");
  $('.filters [data-filter="all"]').focus();
});
$("#boardSearch").addEventListener("input", renderBoard);

$("#postForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!filled($("#postTitle"), $("#postName"), $("#postBody"))) return;
  posts.unshift({
    id: "p" + Date.now(),
    cat: $("#postCategory").value,
    title: $("#postTitle").value.trim(),
    body: $("#postBody").value.trim(),
    name: $("#postName").value.trim(),
    when: "Just now",
  });
  e.target.reset();
  $("#boardSearch").value = ""; // a leftover search must not hide the new post
  setFilter("all");
  toast(t("toastPinned"));
  $("#boardGrid").scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "start" });
  move($("#boardGrid .post"), { opacity: [0, 1], transform: ["translateY(-24px) rotate(-3deg)", "translateY(0px) rotate(0deg)"] }, 0.6);
});

/* ---------- events ---------- */
const rsvpLabel = (joined) => joined
  ? `${esc(t("youreIn"))} <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>` : esc(t("imIn"));
const goingLabel = (ev, joined) => t("going", ev.base + (joined ? 1 : 0));

function renderEvents() {
  $("#eventList").innerHTML = EVENTS.map((ev) => {
    const joined = !!rsvps[ev.id];
    return `
    <article class="event">
      <p class="event-when">${esc(ev.when[lang])}</p>
      <h3>${esc(ev.title[lang])}</h3>
      <p>${esc(ev.body[lang])}</p>
      <div class="event-foot">
        <span class="event-count"><span data-count="${ev.id}">${esc(goingLabel(ev, joined))}</span> <span class="sample-tag">(${esc(t("sample").toLowerCase())})</span></span>
        <button type="button" class="rsvp" data-rsvp="${ev.id}" aria-pressed="${joined}">${rsvpLabel(joined)}</button>
      </div>
    </article>`;
  }).join("");
  store.set("rsvps", rsvps);
}
$("#eventList").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-rsvp]");
  if (!btn) return;
  const id = btn.dataset.rsvp;
  const joined = rsvps[id] = !rsvps[id];
  btn.setAttribute("aria-pressed", joined);
  btn.innerHTML = rsvpLabel(joined);
  $(`[data-count="${id}"]`).textContent = goingLabel(EVENTS.find((ev) => ev.id === id), joined);
  store.set("rsvps", rsvps);
  if (joined) move(btn, { transform: ["scale(0.92)", "scale(1)"] });
  toast(joined ? t("toastIn") : t("toastOut"));
});

/* ---------- current section in the nav ---------- */
function markSection() {
  let current = "";
  ["today", "board", "events", "about"].forEach((id) => {
    if ($("#" + id).getBoundingClientRect().top <= window.innerHeight * 0.4) current = id;
  });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = "about";
  $$(".topnav a, .tabbar a").forEach((link) => {
    if (link.hash === "#" + current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  placePill($(".tabbar"), "[aria-current]");
}
window.addEventListener("scroll", markSection, { passive: true });

/* ---------- init ---------- */
function renderAll() {
  renderSchedule();
  renderAssignments();
  renderBoard();
  renderEvents();
}
$("#assignmentDue").min = inDays(0);
applyTheme(document.documentElement.dataset.theme || "light");
applyLang(lang);
markSection();
window.addEventListener("resize", placePills);
if (document.fonts) document.fonts.ready.then(placePills);
let shownDay = inDays(0);
setInterval(() => {
  renderSchedule();
  if (shownDay !== inDays(0)) { // tab left open past midnight
    shownDay = $("#assignmentDue").min = inDays(0);
    renderAssignments();
  } else renderDeadlineAlerts();
}, 60000);

/* PWA: register the offline shell (https or localhost only). */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
