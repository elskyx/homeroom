"use strict";
/* Homeroom — vanilla JS, localStorage, no tracking, no build step.
   Sample data is labelled "Sample"/"Contoh" everywhere it appears.
   Languages: English + Bahasa Indonesia. Theme: light + dark. Installable PWA. */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem("homeroom:" + key); return v ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem("homeroom:" + key, JSON.stringify(value)); return true; }
    catch { showStorageWarning(); return false; }
  },
  getRaw(key) { try { return localStorage.getItem("homeroom:" + key); } catch { return null; } },
  setRaw(key, value) { try { localStorage.setItem("homeroom:" + key, value); } catch { showStorageWarning(); } },
};

let storageBroken = false;
function showStorageWarning() {
  if (storageBroken) return;
  storageBroken = true;
  const el = $("#storageWarn");
  if (el) el.hidden = false;
}

/* ---------- i18n ---------- */
const STRINGS = {
  en: {
    skip: "Skip to today",
    bootLoading: "Loading Homeroom…",
    navToday: "Today", navBoard: "Board", navEvents: "Events", navAbout: "About",
    todayTitle: "Today",
    todaySub: "Lessons in order, every deadline in one place. The whole check takes five seconds.",
    glanceProgress: "Assignment progress",
    glanceProgressSub: "Nothing open yet",
    scheduleTitle: "Class schedule",
    sampleChip: "Sample",
    scheduleNote: "Sample timetable for this demo. A real class would fill in its own times.",
    assignmentsTitle: "Assignments",
    assignmentsEmpty: "No assignments yet",
    assignmentsEmptyHint: "Add the first one below. Ten seconds now saves a hunt through the group chat tonight.",
    assignmentTitleLabel: "Assignment",
    subjectLabel: "Subject",
    dueDateLabel: "Due date",
    addAssignment: "Add assignment",
    yourData: "Your data",
    exportJson: "Export",
    importJson: "Import",
    boardTitle: "Notice board",
    boardSub: "Lost property, club news and homework help. Search it before you ask.",
    filterAll: "Everything", catLost: "Lost & found", catClub: "Clubs", catHelp: "Peer help",
    searchBoard: "Search the board",
    searchPlaceholder: "Search the board…",
    boardEmpty: "No posts match that",
    boardEmptyHint: "Try another category, a shorter word, or clear the search.",
    showAll: "Show all posts",
    postFormTitle: "Post to the board",
    categoryLabel: "Category",
    firstNameLabel: "Your first name",
    headlineLabel: "Headline",
    detailsLabel: "Details",
    pinIt: "Pin it to the board",
    postNote: "Posts stay in this browser only in this demo. Sample posts are labelled.",
    eventsTitle: "What's on this week",
    eventsSub: "Club sessions, clean-ups and study groups. Tap “I'm in” so organisers know how many chairs to set out.",
    eventsEmpty: "Nothing on this week",
    eventsEmptyHint: "When a club posts a session it will show up here.",
    aboutTitle: "Why I built this",
    aboutP1: "I'm a grade 11 student in Bintan, Indonesia. In my class, homework deadlines travel through three chat groups, club announcements get buried under stickers, and lost property is announced by shouting down the corridor.",
    aboutP2: "Homeroom is my answer: one calm page that opens in five seconds, runs in the browser, works on a cheap phone, and needs no account.",
    aboutBound: "What is demo-only: the timetable and events are sample data, and everything you add is saved in this browser on this device. Export JSON to move it.",
    helpTitle: "How it works",
    help1: "Today shows the current lesson and the closest deadline. That is the whole five-second check.",
    help2: "Assignments, posts and RSVPs are saved on this device. Export them to move to another phone.",
    help3: "Install it from your browser menu to keep it on the home screen and open it offline.",
    principle1: "No account, no tracking. Your lists stay on your device.",
    principle2: "Community, not just class: clubs, clean-ups and peer help sit beside homework.",
    principle3: "Honest sample data: demo posts are labelled, nothing pretends to be real.",
    disclosureTitle: "Disclosure",
    disclosureBody: "AI tools assisted with writing and reviewing code for this project, as permitted by the Cosmo Hacks rules. The idea, design decisions and final build are the author's.",
    sampleNote: "All sample posts, events and headcounts are labelled “Sample”.",
    authorTitle: "Author",
    authorLine: "Rizky Dwi Putra Piliang, grade 11, SMKN 1 Bintan Utara, Indonesia.",
    footerBuilt: "Built solo for Cosmo Hacks 2026, High School division.",
    footerTag: "School life, sorted in one place.",
    undo: "Undo",
    storageWarn: "Your browser is not saving changes. Open Homeroom in a normal tab, or export your data before closing.",
    themeToDark: "Switch to dark mode", themeToLight: "Switch to light mode",
    blankField: "Type something here first.",
    now: "Now", next: "Next", schoolOut: "School's out", tomorrow: "Tomorrow",
    nowLesson: (s) => `Now: ${s}`,
    nextLesson: (s) => `Next: ${s}`,
    lessonAt: (room, time) => `${room}, until ${time}`,
    startsAt: (room, time) => `${room}, starts ${time}`,
    noLesson: "No lesson on the sample timetable right now.",
    glanceDueLabel: "Closest deadline",
    noneDue: "Nothing due",
    noneDueHint: "Add an assignment and the next deadline shows up here.",
    dueToday: "Due today",
    dueTomorrow: "Due tomorrow",
    overdueBy: (n) => (n === 1 ? "Overdue by 1 day" : `Overdue by ${n} days`),
    dueIn: (n) => `Due in ${n} days`,
    dueOn: (d) => `Due ${d}`,
    sample: "Sample",
    samplePost: "Sample post",
    today: "Today", yesterday: "Yesterday", justNow: "Just now",
    xOfY: (done, total) => `${done} of ${total}`,
    progressSub: (open) => (open === 0 ? "All caught up" : open === 1 ? "1 still open" : `${open} still open`),
    allClear: "All clear",
    boardStatus: (n) => `${n} ${n === 1 ? "post" : "posts"} shown`,
    stillOpen: (n) => (n === 1 ? "1 open" : `${n} open`),
    markDone: (t) => `Mark “${t}” as done`,
    markNotDone: (t) => `Mark “${t}” as not done`,
    deleteTask: (t) => `Delete “${t}”`,
    deletePost: (t) => `Delete post “${t}”`,
    going: (n) => `${n} going`,
    imIn: "I'm in",
    youreIn: "You're in",
    toastDone: "Done. One less thing on your mind.",
    toastUndone: "Back on the list.",
    toastDeletedTask: "Assignment deleted.",
    toastAdded: "Assignment added.",
    toastPinned: "Pinned to the board.",
    toastPostDeleted: "Post deleted.",
    toastIn: "You're in. See you there.",
    toastOut: "Removed. Maybe next time.",
    toastExported: "Exported. Keep that file somewhere safe.",
    toastImported: "Imported. Your data is back.",
    toastImportBad: "That file is not a Homeroom export. Nothing was changed.",
    importConfirm: "Importing replaces your current assignments, posts and RSVPs on this device. Continue?",
    alertTitle: "Deadline check",
    alertMore: (n) => `+${n} more`,
    alertDismiss: "Dismiss for today",
    alertOverdue: (t, d) => `“${t}” is overdue (was due ${d}).`,
    alertToday: (t) => `“${t}” is due today.`,
    alertTomorrow: (t) => `“${t}” is due tomorrow.`,
    locale: "en-GB",
  },
  id: {
    skip: "Lompat ke hari ini",
    bootLoading: "Memuat Homeroom…",
    navToday: "Hari ini", navBoard: "Papan", navEvents: "Acara", navAbout: "Tentang",
    todayTitle: "Hari ini",
    todaySub: "Pelajaran berurutan dan semua tenggat di satu tempat. Cek lima detik selesai.",
    glanceProgress: "Progres tugas",
    glanceProgressSub: "Belum ada yang terbuka",
    scheduleTitle: "Jadwal pelajaran",
    sampleChip: "Contoh",
    scheduleNote: "Jadwal contoh untuk demo ini. Kelas sungguhan akan mengisi waktunya sendiri.",
    assignmentsTitle: "Tugas",
    assignmentsEmpty: "Belum ada tugas",
    assignmentsEmptyHint: "Tambahkan yang pertama di bawah. Butuh sepuluh detik, dan kamu tidak perlu lagi mencarinya di grup chat.",
    assignmentTitleLabel: "Tugas",
    subjectLabel: "Mata pelajaran",
    dueDateLabel: "Tanggal tenggat",
    addAssignment: "Tambah tugas",
    yourData: "Datamu",
    exportJson: "Ekspor",
    importJson: "Impor",
    boardTitle: "Papan pengumuman",
    boardSub: "Barang hilang, pengumuman ekskul dan bantuan PR. Cari dulu sebelum bertanya.",
    filterAll: "Semua", catLost: "Barang hilang", catClub: "Ekskul", catHelp: "Bantuan teman",
    searchBoard: "Cari di papan",
    searchPlaceholder: "Cari di papan…",
    boardEmpty: "Tidak ada postingan yang cocok",
    boardEmptyHint: "Coba kategori lain, kata yang lebih pendek, atau hapus pencarian.",
    showAll: "Tampilkan semua",
    postFormTitle: "Posting ke papan",
    categoryLabel: "Kategori",
    firstNameLabel: "Nama depanmu",
    headlineLabel: "Judul",
    detailsLabel: "Detail",
    pinIt: "Tempel ke papan",
    postNote: "Postingan hanya tersimpan di browser ini dalam demo ini. Postingan contoh diberi label.",
    eventsTitle: "Acara minggu ini",
    eventsSub: "Sesi ekskul, bersih-bersih dan kelompok belajar. Ketuk “Aku ikut” supaya panitia tahu berapa kursi yang disiapkan.",
    eventsEmpty: "Tidak ada acara minggu ini",
    eventsEmptyHint: "Saat ekskul memposting sesi, acaranya muncul di sini.",
    aboutTitle: "Kenapa aku membuat ini",
    aboutP1: "Aku siswa kelas 11 di Bintan, Indonesia. Di kelasku, tenggat PR berpindah lewat tiga grup chat, pengumuman ekskul tenggelam di bawah stiker, dan barang hilang diumumkan dengan berteriak di koridor.",
    aboutP2: "Homeroom adalah jawabanku: satu halaman tenang yang terbuka dalam lima detik, berjalan di browser, lancar di HP murah, dan tanpa akun.",
    aboutBound: "Yang demo-only: jadwal dan acara adalah data contoh, dan semua yang kamu tambahkan tersimpan di browser di perangkat ini. Ekspor JSON untuk memindahkannya.",
    helpTitle: "Cara kerjanya",
    help1: "Hari ini menampilkan pelajaran yang sedang berlangsung dan tenggat terdekat. Itulah cek lima detiknya.",
    help2: "Tugas, postingan dan RSVP tersimpan di perangkat ini. Ekspor untuk pindah ke HP lain.",
    help3: "Pasang dari menu browser supaya ada di layar utama dan bisa dibuka offline.",
    principle1: "Tanpa akun, tanpa pelacakan. Daftarmu tinggal di perangkatmu.",
    principle2: "Komunitas, bukan cuma kelas: ekskul, bersih-bersih dan bantuan teman berdampingan dengan PR.",
    principle3: "Data contoh yang jujur: postingan demo diberi label, tidak ada yang berpura-pura nyata.",
    disclosureTitle: "Keterbukaan",
    disclosureBody: "Alat AI membantu menulis dan meninjau kode proyek ini, sebagaimana diizinkan aturan Cosmo Hacks. Ide, keputusan desain dan hasil akhir adalah milik penulis.",
    sampleNote: "Semua postingan, acara dan jumlah peserta contoh diberi label “Contoh”.",
    authorTitle: "Penulis",
    authorLine: "Rizky Dwi Putra Piliang, kelas 11, SMKN 1 Bintan Utara, Indonesia.",
    footerBuilt: "Dibuat sendiri untuk Cosmo Hacks 2026, divisi SMA.",
    footerTag: "Kehidupan sekolah, rapi dalam satu tempat.",
    undo: "Urungkan",
    storageWarn: "Browser-mu tidak menyimpan perubahan. Buka Homeroom di tab biasa, atau ekspor datamu sebelum ditutup.",
    themeToDark: "Ganti ke mode gelap", themeToLight: "Ganti ke mode terang",
    blankField: "Isi dulu bagian ini.",
    now: "Sekarang", next: "Berikutnya", schoolOut: "Sekolah selesai", tomorrow: "Besok",
    nowLesson: (s) => `Sekarang: ${s}`,
    nextLesson: (s) => `Berikutnya: ${s}`,
    lessonAt: (room, time) => `${room}, sampai ${time}`,
    startsAt: (room, time) => `${room}, mulai ${time}`,
    noLesson: "Tidak ada pelajaran di jadwal contoh saat ini.",
    glanceDueLabel: "Tenggat terdekat",
    noneDue: "Tidak ada tenggat",
    noneDueHint: "Tambahkan tugas dan tenggat berikutnya muncul di sini.",
    dueToday: "Tenggat hari ini",
    dueTomorrow: "Tenggat besok",
    overdueBy: (n) => (n === 1 ? "Terlambat 1 hari" : `Terlambat ${n} hari`),
    dueIn: (n) => `${n} hari lagi`,
    dueOn: (d) => `Tenggat ${d}`,
    sample: "Contoh",
    samplePost: "Postingan contoh",
    today: "Hari ini", yesterday: "Kemarin", justNow: "Baru saja",
    xOfY: (done, total) => `${done} dari ${total}`,
    progressSub: (open) => (open === 0 ? "Semua beres" : `${open} belum selesai`),
    allClear: "Semua beres",
    boardStatus: (n) => `${n} postingan ditampilkan`,
    stillOpen: (n) => `${n} terbuka`,
    markDone: (t) => `Tandai “${t}” selesai`,
    markNotDone: (t) => `Tandai “${t}” belum selesai`,
    deleteTask: (t) => `Hapus “${t}”`,
    deletePost: (t) => `Hapus postingan “${t}”`,
    going: (n) => `${n} ikut`,
    imIn: "Aku ikut",
    youreIn: "Kamu ikut",
    toastDone: "Selesai. Satu beban berkurang.",
    toastUndone: "Kembali ke daftar.",
    toastDeletedTask: "Tugas dihapus.",
    toastAdded: "Tugas ditambahkan.",
    toastPinned: "Ditempel ke papan.",
    toastPostDeleted: "Postingan dihapus.",
    toastIn: "Kamu ikut. Sampai jumpa di sana.",
    toastOut: "Dibatalkan. Mungkin lain kali.",
    toastExported: "Sudah diekspor. Simpan file itu baik-baik.",
    toastImported: "Sudah diimpor. Datamu kembali.",
    toastImportBad: "File itu bukan ekspor Homeroom. Tidak ada yang diubah.",
    importConfirm: "Impor akan mengganti tugas, postingan dan RSVP saat ini di perangkat ini. Lanjut?",
    alertTitle: "Cek tenggat",
    alertMore: (n) => `+${n} lagi`,
    alertDismiss: "Tutup untuk hari ini",
    alertOverdue: (t, d) => `“${t}” sudah terlambat (tenggatnya ${d}).`,
    alertToday: (t) => `“${t}” tenggatnya hari ini.`,
    alertTomorrow: (t) => `“${t}” tenggatnya besok.`,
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

/* ---------- sample data ---------- */
const SCHEDULE = [
  { start: "07:30", end: "08:00", subject: { en: "Homeroom and announcements", id: "Wali kelas dan pengumuman" }, teacher: { en: "Ms. Sari", id: "Bu Sari" }, room: { en: "Room 11B", id: "Ruang 11B" } },
  { start: "08:00", end: "09:30", subject: { en: "Mathematics", id: "Matematika" }, teacher: { en: "Mr. Andi", id: "Pak Andi" }, room: { en: "Room 11B", id: "Ruang 11B" } },
  { start: "09:30", end: "11:00", subject: { en: "English", id: "Bahasa Inggris" }, teacher: { en: "Ms. Dewi", id: "Bu Dewi" }, room: { en: "Room 11B", id: "Ruang 11B" } },
  { start: "11:00", end: "12:30", subject: { en: "Computing", id: "Informatika" }, teacher: { en: "Mr. Bimo", id: "Pak Bimo" }, room: { en: "Lab 2", id: "Lab 2" } },
  { start: "13:00", end: "14:30", subject: { en: "Science", id: "IPA" }, teacher: { en: "Ms. Rina", id: "Bu Rina" }, room: { en: "Lab 1", id: "Lab 1" } },
  { start: "14:30", end: "15:30", subject: { en: "Art and design", id: "Seni dan desain" }, teacher: { en: "Ms. Maya", id: "Bu Maya" }, room: { en: "Studio", id: "Studio" } },
];

const isoDay = (d) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
const inDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return isoDay(d); };

const SAMPLE_ASSIGNMENTS = [
  { id: "s1", title: "Maths worksheet 4.2, quadratic equations", subject: "Maths", due: inDays(1), done: false, sample: true },
  { id: "s2", title: "English essay draft: my neighbourhood", subject: "English", due: inDays(3), done: false, sample: true },
  { id: "s3", title: "Science lab report, plant growth", subject: "Science", due: inDays(5), done: true, sample: true },
];
const SAMPLE_TITLES_ID = {
  s1: "LKS Matematika 4.2, persamaan kuadrat",
  s2: "Draf esai Bahasa Inggris: lingkunganku",
  s3: "Laporan lab IPA, pertumbuhan tanaman",
};
const assignmentTitle = (a) => (a.sample && lang === "id" && SAMPLE_TITLES_ID[a.id]) ? SAMPLE_TITLES_ID[a.id] : a.title;

const SAMPLE_POSTS = [
  { id: "p1", cat: "lost", title: "Found: blue water bottle by the gym bench",
    body: "Left after PE on Tuesday. It is with the school office, describe the sticker on it to claim it.",
    name: "Sample post", when: "Sample", sample: true },
  { id: "p2", cat: "club", title: "Robotics club is recruiting two new members",
    body: "We meet Thursdays after school in Lab 2. No experience needed, we teach soldering and basic Python. Grade 10 and 11 welcome.",
    name: "Sample post", when: "Sample", sample: true },
  { id: "p3", cat: "help", title: "Stuck on quadratic equations? Study group Friday",
    body: "A few of us are working through worksheet 4.2 together in the library, Friday 15:30. Bring your questions, leave with answers.",
    name: "Sample post", when: "Sample", sample: true },
  { id: "p4", cat: "lost", title: "Lost: black umbrella, canteen table near the window",
    body: "Probably taken by mistake on a rainy afternoon. If you have it, drop it at the office, no questions asked.",
    name: "Sample post", when: "Sample", sample: true },
  { id: "p5", cat: "club", title: "Beach clean-up crew, Saturday morning",
    body: "Our environment club is cleaning the shore near the harbour, 07:00 to 09:00. Gloves and bags provided. Community members welcome too.",
    name: "Sample post", when: "Sample", sample: true },
  { id: "p6", cat: "help", title: "Need a proofreader for your English essay?",
    body: "I am happy to swap: I will read yours if you read mine. We can meet in the library or share drafts through school email.",
    name: "Sample post", when: "Sample", sample: true },
];
const SAMPLE_POSTS_ID = {
  p1: { title: "Ditemukan: botol minum biru di bangku gym", body: "Tertinggal setelah olahraga hari Selasa. Ada di kantor sekolah, sebutkan stikernya untuk mengambilnya." },
  p2: { title: "Ekskul robotik membuka dua anggota baru", body: "Kami bertemu Kamis sepulang sekolah di Lab 2. Tanpa pengalaman, kami ajarkan menyolder dan Python dasar. Kelas 10 dan 11 boleh ikut." },
  p3: { title: "Mentok di persamaan kuadrat? Kelompok belajar Jumat", body: "Beberapa dari kami mengerjakan LKS 4.2 bersama di perpustakaan, Jumat 15:30. Bawa pertanyaanmu, pulang dengan jawaban." },
  p4: { title: "Hilang: payung hitam, meja kantin dekat jendela", body: "Mungkin terbawa tanpa sengaja di sore hujan. Kalau ada padamu, titipkan ke kantor saja, tanpa ditanya-tanya." },
  p5: { title: "Tim bersih-bersih pantai, Sabtu pagi", body: "Ekskul lingkungan kami membersihkan pantai dekat pelabuhan, 07:00 sampai 09:00. Sarung tangan dan kantong disediakan. Warga sekitar juga boleh ikut." },
  p6: { title: "Butuh proofreader untuk esai Bahasa Inggrismu?", body: "Aku senang bertukar: kubaca punyamu kalau kamu baca punyaku. Kita bisa bertemu di perpustakaan atau berbagi draf lewat email sekolah." },
};

const EVENTS = [
  { id: "e1", dow: 4, time: "15:30", title: { en: "Robotics club session", id: "Sesi ekskul robotik" },
    body: { en: "Line-follower robots this week. Lab 2, bring your notebook.", id: "Robot line-follower minggu ini. Lab 2, bawa buku catatanmu." }, base: 12 },
  { id: "e2", dow: 5, time: "15:30", title: { en: "Maths study group", id: "Kelompok belajar Matematika" },
    body: { en: "Quadratic equations, worksheet 4.2, library corner table.", id: "Persamaan kuadrat, LKS 4.2, meja pojok perpustakaan." }, base: 7 },
  { id: "e3", dow: 6, time: "07:00", title: { en: "Community beach clean-up", id: "Bersih-bersih pantai komunitas" },
    body: { en: "Shore near the harbour. Gloves, bags and drinking water provided.", id: "Pantai dekat pelabuhan. Sarung tangan, kantong dan air minum disediakan." }, base: 23 },
];

function nextDate(dow) {
  const d = new Date();
  const delta = (dow - d.getDay() + 7) % 7;
  d.setDate(d.getDate() + delta);
  return d;
}

/* ---------- state ---------- */
let assignments = store.get("assignments", SAMPLE_ASSIGNMENTS);
let posts = store.get("posts", SAMPLE_POSTS);
let rsvps = store.get("rsvps", {});
let activeFilter = "all";

assignments.forEach((a) => {
  const sample = a.sample && SAMPLE_ASSIGNMENTS.find((x) => x.id === a.id);
  if (sample) a.due = sample.due;
});

/* ---------- motion ---------- */
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
function animate(el, frames, options = {}) {
  if (!el || typeof el.animate !== "function" || reducedMotion.matches) return;
  el.animate(frames, { duration: 260, easing: "cubic-bezier(.22,1,.36,1)", ...options });
}

/* ---------- toast ---------- */
let toastTimer;
let toastUndo = null;
let toastReturn = null;
function hideToast(force) {
  const el = $("#toast");
  if (!force && (el.matches(":hover") || el.contains(document.activeElement))) {
    toastTimer = setTimeout(() => hideToast(false), 2000);
    return;
  }
  el.classList.remove("show");
  toastUndo = null;
}
function toast(msg, undo) {
  const box = $("#toastMsg");
  box.textContent = "";
  clearTimeout(toastTimer);
  setTimeout(() => { box.textContent = msg; }, 60);
  toastUndo = undo || null;
  $("#toastAction").hidden = !undo;
  $("#toast").classList.add("show");
  toastTimer = setTimeout(() => hideToast(false), undo ? 7000 : 3200);
}
$("#toastAction").addEventListener("click", () => {
  const undo = toastUndo;
  toastUndo = null;
  hideToast(true);
  if (undo) undo();
});
$("#toast").addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  hideToast(true);
  if (toastReturn && toastReturn.isConnected) toastReturn.focus();
});

/* ---------- theme ---------- */
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  store.setRaw("theme", theme);
  const btn = $("#themeToggle");
  btn.setAttribute("aria-label", theme === "dark" ? t("themeToLight") : t("themeToDark"));
  const meta = $("#themeColor");
  if (meta) meta.setAttribute("content", theme === "dark" ? "#111c17" : "#f6f1e6");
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
    ? "Homeroom, kehidupan sekolah rapi dalam satu tempat"
    : "Homeroom, school life sorted in one place";
  $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  $("#assignmentTitle").placeholder = lang === "id" ? "cth. LKS Matematika 4.2" : "e.g. Maths worksheet 4.2";
  $("#boardSearch").placeholder = t("searchPlaceholder");
  $("#postTitle").placeholder = lang === "id" ? "cth. Ditemukan: botol minum biru" : "e.g. Found: blue water bottle, gym bench";
  $("#postBody").placeholder = lang === "id"
    ? "Di mana, kapan dan cara menghubungimu. Tanpa nomor HP, pakai email sekolah atau bertemu langsung."
    : "Where, when, and how to reach you. No phone numbers, use your school email or meet in person.";
  $("#postName").placeholder = lang === "id" ? "cth. Rizky" : "e.g. Rizky";
  $$("#assignmentSubject option").forEach((o) => { o.textContent = subjectName(o.value); });
  $$("#postCategory option").forEach((o) => {
    o.textContent = t(o.value === "lost" ? "catLost" : o.value === "club" ? "catClub" : "catHelp");
  });
  const sw = $("#langSwitch");
  sw.dataset.active = lang;
  $$("#langSwitch button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  applyTheme(document.documentElement.dataset.theme || "light");
  renderAll();
  placeIndicators();
}
$$("#langSwitch button").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));

/* ---------- sliding indicators ---------- */
function placeIndicator(group, activeSelector, { horizontal = true } = {}) {
  const indicator = group.querySelector(":scope > .tab-indicator");
  const item = group.querySelector(activeSelector);
  if (!indicator || !item || !item.offsetWidth) { if (indicator) indicator.style.opacity = "0"; return; }
  indicator.style.opacity = "1";
  if (horizontal) {
    indicator.style.width = item.offsetWidth + "px";
    indicator.style.transform = `translateX(${item.offsetLeft - 3}px)`;
  }
}
function placeIndicators() {
  placeIndicator($("#boardFilters"), ".tab[aria-pressed='true']");
  const bar = $("#tabbar");
  if (bar && getComputedStyle(bar).display !== "none") {
    const link = bar.querySelector("a[aria-current]");
    const ind = bar.querySelector(".tab-indicator");
    if (link && ind) { ind.style.transform = `translateX(${link.offsetLeft - 8}px)`; ind.style.opacity = "1"; }
    else if (ind) ind.style.opacity = "0";
  }
}

/* ---------- validation ---------- */
function filled(...fields) {
  return fields.every((f) => {
    f.setCustomValidity(f.value.trim() ? "" : t("blankField"));
    if (!f.validity.valid) { f.setAttribute("aria-invalid", "true"); f.reportValidity(); return false; }
    f.removeAttribute("aria-invalid");
    return true;
  });
}
document.addEventListener("input", (e) => {
  if (!e.target.setCustomValidity) return;
  e.target.setCustomValidity("");
  e.target.removeAttribute("aria-invalid");
});

/* ---------- schedule + glance ---------- */
function minutes(hm) { const [h, m] = hm.split(":").map(Number); return h * 60 + m; }

function renderSchedule() {
  const now = new Date();
  const mins = now.getHours() * 60 + now.getMinutes();
  const lastEnd = minutes(SCHEDULE[SCHEDULE.length - 1].end);
  const schoolOver = mins >= lastEnd;
  const liveIdx = schoolOver ? -1 : SCHEDULE.findIndex((s) => mins >= minutes(s.start) && mins < minutes(s.end));
  const nextIdx = schoolOver ? -1 : SCHEDULE.findIndex((s) => minutes(s.start) > mins);
  /* After the last bell, the first lesson of tomorrow is the useful thing to show. */
  const resumeIdx = nextIdx >= 0 ? nextIdx : 0;
  const resumeDay = nextIdx >= 0 ? t("today") : t("tomorrow");

  $("#todayDate").textContent = now.toLocaleDateString(t("locale"), { weekday: "short", day: "numeric", month: "short" });
  $("#todayDate").setAttribute("datetime", isoDay(now));
  $("#todayLong").textContent = now.toLocaleDateString(t("locale"), { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  $("#todayLong").setAttribute("datetime", isoDay(now));

  $("#scheduleList").innerHTML = SCHEDULE.map((s, i) => {
    const isLive = i === liveIdx;
    const isNext = i === nextIdx || (nextIdx === -1 && i === 0 && schoolOver);
    const isPast = liveIdx === -1
      ? (nextIdx === -1 ? true : i < nextIdx)
      : i < liveIdx;
    const state = isLive ? "is-now" : isNext ? "is-next" : isPast ? "is-past" : "";
    const tag = isLive ? `<span class="tl-tag">${esc(t("now"))}</span>`
      : isNext ? `<span class="tl-tag">${esc(nextIdx >= 0 ? t("next") : t("tomorrow"))}</span>` : "";
    return `<li class="${state}">
      <time datetime="${s.start}">${s.start}</time>
      <span><span class="tl-subject">${esc(s.subject[lang])}</span> ${tag}<span class="tl-teacher">${esc(s.teacher[lang])}</span></span>
      <span class="tl-room">${esc(s.room[lang])}</span>
    </li>`;
  }).join("");

  $("#nowChip").textContent = t("sampleChip");
  $("#nowChip").className = "chip chip-soft";

  const card = $("#glanceNow");
  card.classList.toggle("is-live", liveIdx >= 0);
  if (liveIdx >= 0) {
    const s = SCHEDULE[liveIdx];
    card.innerHTML = `<p class="glance-kicker"><span class="glance-dot" aria-hidden="true"></span>${esc(t("now"))}</p>
      <p class="glance-main">${esc(s.subject[lang])}</p>
      <p class="glance-sub">${esc(s.teacher[lang])}, ${esc(t("lessonAt", s.room[lang], s.end))}</p>`;
  } else {
    const s = SCHEDULE[resumeIdx];
    card.innerHTML = `<p class="glance-kicker">${esc(schoolOver ? t("schoolOut") : t("next"))}</p>
      <p class="glance-main">${esc(s.subject[lang])}</p>
      <p class="glance-sub">${esc(resumeDay)}, ${esc(s.start)} · ${esc(s.room[lang])}</p>`;
  }
}

/* ---------- assignments + alerts ---------- */
function daysUntil(due) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return Math.round((new Date(due + "T00:00:00") - today) / 86400000);
}
function niceDate(due) {
  return new Date(due + "T00:00:00").toLocaleDateString(t("locale"), { weekday: "short", day: "numeric", month: "short" });
}
function dueText(a) {
  if (a.done) return t("dueOn", niceDate(a.due));
  const diff = daysUntil(a.due);
  if (diff < 0) return t("overdueBy", -diff);
  if (diff === 0) return t("dueToday");
  if (diff === 1) return t("dueTomorrow");
  return t("dueIn", diff);
}
function taskState(a) {
  if (a.done) return "is-done";
  const diff = daysUntil(a.due);
  if (diff < 0) return "is-overdue";
  if (diff === 0) return "is-today";
  return "";
}

function renderGlanceDue() {
  const open = assignments.filter((a) => !a.done).sort((a, b) => a.due.localeCompare(b.due));
  const card = $("#glanceDue");
  if (!open.length) {
    card.innerHTML = `<p class="glance-kicker">${esc(t("glanceDueLabel"))}</p>
      <p class="glance-main">${esc(t("noneDue"))}</p>
      <p class="glance-sub">${esc(t("noneDueHint"))}</p>`;
    return;
  }
  const a = open[0];
  const diff = daysUntil(a.due);
  const urgency = diff <= 0 ? "color:var(--accent-ink)" : "";
  card.innerHTML = `<p class="glance-kicker">${esc(t("glanceDueLabel"))}</p>
    <p class="glance-main">${esc(assignmentTitle(a))}</p>
    <p class="glance-sub" style="${urgency}"><strong>${esc(dueText(a))}</strong>, ${esc(subjectName(a.subject))}</p>`;
}

function renderProgress() {
  const done = assignments.filter((a) => a.done).length;
  const total = assignments.length;
  const open = total - done;
  const pct = total ? Math.round((done / total) * 100) : 0;
  $("#progressText").textContent = t("xOfY", done, total);
  $("#progressFill").style.width = pct + "%";
  const bar = $("#progressBar");
  bar.setAttribute("aria-valuenow", pct);
  bar.className = "bar" + (total && done === total ? " bar--ok" : "");
  $("#progressSub").textContent = t("progressSub", open);
  $("#dueChip").textContent = open === 0 ? t("allClear") : t("stillOpen", open);
  $("#dueChip").className = open === 0 ? "chip chip-soft" : "chip";
}

function renderDeadlineAlerts() {
  const box = $("#deadlineAlerts");
  const urgent = assignments.filter((a) => !a.done && daysUntil(a.due) <= 1).sort((a, b) => a.due.localeCompare(b.due));
  const signature = inDays(0) + ":" + urgent.map((a) => a.id + "@" + a.due).join(",");
  if (!urgent.length || store.get("alertsDismissed", null) === signature) {
    box.hidden = true; box.innerHTML = ""; box.dataset.html = ""; return;
  }
  const lead = urgent[0];
  const diff = daysUntil(lead.due);
  const msg = diff < 0 ? t("alertOverdue", assignmentTitle(lead), niceDate(lead.due))
    : diff === 0 ? t("alertToday", assignmentTitle(lead)) : t("alertTomorrow", assignmentTitle(lead));
  const rest = urgent.length - 1;
  const html = `<p class="alert-text">
      <svg aria-hidden="true"><use href="#i-alert"/></svg>
      <span>${esc(msg)}${rest ? ` <span class="alert-more">${esc(t("alertMore", rest))}</span>` : ""}</span>
    </p>
    <button type="button" class="alert-dismiss" id="alertDismiss">${esc(t("alertDismiss"))}</button>`;
  if (box.dataset.html === html && !box.hidden) return;
  box.dataset.html = html;
  box.hidden = false;
  box.innerHTML = html;
  $("#alertDismiss").addEventListener("click", () => {
    store.set("alertsDismissed", signature);
    renderDeadlineAlerts();
    $("#assignmentTitle").focus({ preventScroll: true });
  });
}

function renderAssignments(focusId) {
  const sorted = [...assignments].sort((a, b) => (a.done - b.done) || a.due.localeCompare(b.due));
  $("#assignmentList").innerHTML = sorted.map((a) => `
    <li class="task ${taskState(a)}" data-id="${esc(a.id)}">
      <label class="task-check">
        <input type="checkbox" data-toggle="${esc(a.id)}" ${a.done ? "checked" : ""}
          aria-label="${esc(a.done ? t("markNotDone", assignmentTitle(a)) : t("markDone", assignmentTitle(a)))}">
        <span class="task-box" aria-hidden="true"><svg><use href="#i-check"/></svg></span>
      </label>
      <div class="task-main">
        <span class="task-title">${esc(assignmentTitle(a))}</span>
        <span class="task-meta">
          <span>${esc(subjectName(a.subject))}</span>
          <span class="task-due">${esc(dueText(a))}</span>
          ${a.sample ? `<span class="sample-flag">${esc(t("sample"))}</span>` : ""}
        </span>
      </div>
      <button type="button" class="task-del" data-delete="${esc(a.id)}" aria-label="${esc(t("deleteTask", assignmentTitle(a)))}">
        <svg aria-hidden="true"><use href="#i-trash"/></svg>
      </button>
    </li>`).join("");
  $("#assignmentsEmpty").hidden = assignments.length > 0;
  renderProgress();
  renderGlanceDue();
  store.set("assignments", assignments);
  renderDeadlineAlerts();
  if (focusId) {
    const box = $(`[data-toggle="${CSS.escape(focusId)}"]`);
    if (box) box.focus({ preventScroll: true });
  }
}

function reorderAssignments(focusId) {
  const before = new Map($$("#assignmentList .task").map((li) => [li.dataset.id, li.getBoundingClientRect().top]));
  renderAssignments(focusId);
  $$("#assignmentList .task").forEach((li) => {
    const old = before.get(li.dataset.id);
    if (old === undefined) return;
    const delta = old - li.getBoundingClientRect().top;
    if (delta) animate(li, [{ transform: `translateY(${delta}px)` }, { transform: "translateY(0)" }]);
  });
}

$("#assignmentList").addEventListener("change", (e) => {
  const id = e.target.dataset.toggle;
  const a = id && assignments.find((x) => x.id === id);
  if (!a) return;
  a.done = e.target.checked;
  reorderAssignments(id);
  toast(a.done ? t("toastDone") : t("toastUndone"));
});

$("#assignmentList").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-delete]");
  if (!btn) return;
  const id = btn.dataset.delete;
  const index = assignments.findIndex((x) => x.id === id);
  if (index < 0) return;
  const [removed] = assignments.splice(index, 1);
  const rows = $$("#assignmentList .task");
  const rowIdx = rows.findIndex((li) => li.dataset.id === id);
  reorderAssignments();
  const boxes = $$("[data-toggle]");
  toastReturn = boxes[Math.min(rowIdx, boxes.length - 1)] || $("#assignmentTitle");
  const rowFocus = $$("#assignmentList .task-del")[Math.min(rowIdx, $$("#assignmentList .task-del").length - 1)] || $("#assignmentTitle");
  if (e.detail !== 0 && rowFocus) rowFocus.focus({ preventScroll: true });
  toast(t("toastDeletedTask"), () => {
    assignments.splice(index, 0, removed);
    reorderAssignments(removed.id);
    const restored = $(`[data-toggle="${CSS.escape(removed.id)}"]`);
    if (restored) restored.focus({ preventScroll: true });
  });
  if (e.detail === 0) $("#toastAction").focus();
});

$("#assignmentForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!filled($("#assignmentTitle"), $("#assignmentDue"))) return;
  const item = {
    id: "a" + Date.now(),
    title: $("#assignmentTitle").value.trim(),
    subject: $("#assignmentSubject").value,
    due: $("#assignmentDue").value,
    done: false,
  };
  assignments.push(item);
  e.target.reset();
  $("#assignmentDue").min = inDays(0);
  reorderAssignments(item.id);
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
  store.set("posts", posts);
  store.set("rsvps", rsvps);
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
    const sample = isSamplePost(p);
    return `<article class="post">
      <span class="post-cat cat-${p.cat}">${esc(t(CAT_KEY[p.cat]))}</span>
      <h3>${esc(txt.title)}</h3>
      <p>${esc(txt.body)}</p>
      <div class="post-meta">
        <span>${sample ? `<span class="sample-flag">${esc(t("samplePost"))}</span>` : `${esc(p.name)}, ${esc(postedLabel(p))}`}</span>
        ${sample ? "" : `<button type="button" class="post-del" data-post-del="${esc(p.id)}" aria-label="${esc(t("deletePost", txt.title))}"><svg aria-hidden="true"><use href="#i-trash"/></svg></button>`}
      </div>
    </article>`;
  }).join("");
  $("#boardEmpty").hidden = visible.length > 0;
  const status = $("#boardStatus");
  if (status) status.textContent = t("boardStatus", visible.length);
  store.set("posts", posts);
}

function setFilter(filter, moveFocus) {
  activeFilter = filter;
  $$("#boardFilters .tab").forEach((b) => {
    const on = b.dataset.filter === filter;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-pressed", on);
  });
  placeIndicators();
  renderBoard();
  if (moveFocus) {
    const target = $(`#boardFilters .tab[data-filter="${filter}"]`);
    if (target) target.focus();
  }
}
$$("#boardFilters .tab").forEach((btn) => btn.addEventListener("click", () => setFilter(btn.dataset.filter, true)));
$("#boardReset").addEventListener("click", () => {
  $("#boardSearch").value = "";
  setFilter("all");
  $("#boardFilters .tab[data-filter='all']").focus();
});
$("#boardSearch").addEventListener("input", renderBoard);

$("#boardGrid").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-post-del]");
  if (!btn) return;
  const id = btn.dataset.postDel;
  const index = posts.findIndex((p) => p.id === id);
  if (index < 0) return;
  const [removed] = posts.splice(index, 1);
  renderBoard();
  toast(t("toastPostDeleted"), () => {
    posts.splice(index, 0, removed);
    renderBoard();
    placeIndicators();
  });
  $("#boardFilters .tab[aria-pressed='true']").focus();
});

$("#postForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!filled($("#postTitle"), $("#postName"), $("#postBody"))) return;
  const id = "p" + Date.now();
  posts.unshift({
    id,
    cat: $("#postCategory").value,
    title: $("#postTitle").value.trim(),
    body: $("#postBody").value.trim(),
    name: $("#postName").value.trim(),
    when: "Just now",
  });
  e.target.reset();
  $("#boardSearch").value = "";
  setFilter("all");
  const first = $("#boardGrid .post");
  animate(first, [{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "none" }], { duration: 380 });
  first.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "center" });
  toast(t("toastPinned"));
});

/* ---------- events ---------- */
const rsvpLabel = (joined) => joined
  ? `${esc(t("youreIn"))}<svg aria-hidden="true"><use href="#i-check"/></svg>`
  : esc(t("imIn"));
const goingLabel = (ev, joined) => t("going", ev.base + (joined ? 1 : 0));

function renderEvents() {
  $("#eventList").innerHTML = EVENTS.map((ev) => {
    const joined = !!rsvps[ev.id];
    const date = nextDate(ev.dow);
    const day = date.toLocaleDateString(t("locale"), { day: "numeric" });
    const month = date.toLocaleDateString(t("locale"), { month: "short" }).replace(".", "");
    const weekday = date.toLocaleDateString(t("locale"), { weekday: "short" });
    return `<article class="event">
      <p class="event-date" aria-hidden="true">
        <span class="event-weekday">${esc(weekday)}</span>
        <span class="event-day">${esc(day)}</span>
        <span class="event-month">${esc(month)}</span>
      </p>
      <div>
        <h3>${esc(ev.title[lang])}</h3>
        <p><span class="sr-only">${esc(weekday)}, ${esc(day)} ${esc(month)}. </span>${esc(ev.body[lang])}</p>
        <div class="event-foot">
          <span class="event-count"><span data-count="${ev.id}">${esc(goingLabel(ev, joined))}</span> <span class="sample-flag">${esc(t("sample"))}</span></span>
          <button type="button" class="btn btn-secondary rsvp" data-rsvp="${ev.id}" aria-pressed="${joined}">${rsvpLabel(joined)}</button>
        </div>
      </div>
    </article>`;
  }).join("");
  $("#eventsEmpty").hidden = EVENTS.length > 0;
  store.set("rsvps", rsvps);
  placeIndicators();
}
$("#eventList").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-rsvp]");
  if (!btn) return;
  const id = btn.dataset.rsvp;
  const joined = rsvps[id] = !rsvps[id];
  btn.setAttribute("aria-pressed", joined);
  btn.innerHTML = rsvpLabel(joined);
  const ev = EVENTS.find((x) => x.id === id);
  btn.setAttribute("aria-label", `${ev.title[lang]}, ${joined ? t("youreIn") : t("imIn")}`);
  $(`[data-count="${id}"]`).textContent = goingLabel(ev, joined);
  store.set("rsvps", rsvps);
  if (joined) animate(btn, [{ transform: "scale(.94)" }, { transform: "scale(1)" }], { duration: 220 });
  toast(joined ? t("toastIn") : t("toastOut"));
});

/* ---------- current section ---------- */
const SECTION_IDS = ["today", "board", "events", "about"];
function markSection() {
  let current = "today";
  SECTION_IDS.forEach((id) => {
    const el = $("#" + id);
    if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = id;
  });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = "about";
  $$("#tabbar a, .topnav a").forEach((link) => {
    if (link.hash === "#" + current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  placeIndicators();
}
window.addEventListener("scroll", markSection, { passive: true });

/* ---------- boot ---------- */
function runBoot() {
  const root = document.documentElement;
  if (!root.classList.contains("booting")) { const b = $("#boot"); if (b) b.hidden = true; return; }
  const bar = $("#bootBar");
  const pct = $("#bootPct");
  const start = performance.now();
  const duration = 2000;
  function step(now) {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 2);
    const value = Math.round(eased * 100);
    bar.style.width = value + "%";
    pct.textContent = value + "%";
    if (p < 1) requestAnimationFrame(step);
    else {
      root.classList.remove("booting");
      $("#boot").classList.add("is-done");
      try { sessionStorage.setItem("homeroom:booted", "1"); } catch (e) {}
      setTimeout(() => { const b = $("#boot"); if (b) b.hidden = true; }, 340);
    }
  }
  requestAnimationFrame(step);
}

/* ---------- init ---------- */
function renderAll() {
  renderSchedule();
  renderAssignments();
  renderBoard();
  renderEvents();
  placeIndicators();
}

function checkStorage() {
  try {
    const k = "homeroom:probe";
    localStorage.setItem(k, "1");
    localStorage.removeItem(k);
  } catch (e) { showStorageWarning(); }
}

$("#assignmentDue").min = inDays(0);
checkStorage();
applyTheme(document.documentElement.dataset.theme || "light");
applyLang(lang);
markSection();
runBoot();
window.addEventListener("resize", placeIndicators);
if (document.fonts) document.fonts.ready.then(placeIndicators);

let shownDay = inDays(0);
setInterval(() => {
  renderSchedule();
  if (shownDay !== inDays(0)) {
    shownDay = inDays(0);
    $("#assignmentDue").min = inDays(0);
    renderAssignments();
  } else {
    renderDeadlineAlerts();
  }
}, 60000);

/* PWA: register the offline shell (https or localhost only). */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
