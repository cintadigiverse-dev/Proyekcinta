/* ==========================================================
   Petualangan Kebiasaan Baik
   Aplikasi edukasi & gamifikasi kebiasaan baik anak 4-8 tahun.
   ========================================================== */

const KUNCI = "petualangan_kebiasaan_v1";
const BINTANG_MISI = 10;
const BINTANG_PER_LEVEL = 50;
const ENERGI_MAKS = 100;

/* ---------- Data bawaan ---------- */
const MISI_BAWAAN = [
  { id: "m1", judul: "Bangun & merapikan tempat tidur", emoji: "🛏️", kategori: "pagi" },
  { id: "m2", judul: "Sikat gigi pagi", emoji: "🪥", kategori: "pagi" },
  { id: "m3", judul: "Sarapan habis", emoji: "🍳", kategori: "pagi" },
  { id: "m4", judul: "Merapikan mainan", emoji: "🧸", kategori: "siang" },
  { id: "m5", judul: "Cuci tangan sebelum makan", emoji: "🧼", kategori: "siang" },
  { id: "m6", judul: "Belajar / membaca 15 menit", emoji: "📚", kategori: "siang" },
  { id: "m7", judul: "Sikat gigi malam", emoji: "🌙", kategori: "malam" },
  { id: "m8", judul: "Berdoa sebelum tidur", emoji: "🙏", kategori: "malam" },
  { id: "m9", judul: "Tidur tepat waktu", emoji: "😴", kategori: "malam" }
];

const KATEGORI = [
  { id: "pagi", nama: "Pagi Hari", ikon: "🌅" },
  { id: "siang", nama: "Siang & Sore", ikon: "☀️" },
  { id: "malam", nama: "Malam Hari", ikon: "🌙" }
];

const HEWAN = [
  { id: "kucing", nama: "Kucing Ceria", emoji: "🐱" },
  { id: "naga", nama: "Naga Kecil", emoji: "🐲" },
  { id: "kelinci", nama: "Kelinci Manis", emoji: "🐰" },
  { id: "panda", nama: "Panda Lucu", emoji: "🐼" }
];

/* ---------- Pilihan tampilan anak (avatar SVG) ---------- */
const BENTUK_ANAK = [
  { id: "perempuan", nama: "Anak Perempuan" },
  { id: "laki", nama: "Anak Laki-laki" }
];

const GAYA_RAMBUT = [
  { id: "pendek", nama: "Pendek" },
  { id: "poni", nama: "Poni" },
  { id: "kuncir", nama: "Kuncir" },
  { id: "ikal", nama: "Ikal" },
  { id: "belah", nama: "Belah" },
  { id: "kepang", nama: "Kepang" },
  { id: "sanggul", nama: "Sanggul" },
  { id: "gondrong", nama: "Gondrong" },
  { id: "jambul", nama: "Jambul" },
  { id: "afro", nama: "Afro" },
  { id: "kribo", nama: "Kribo" },
  { id: "ekor-kuda", nama: "Ekor Kuda" }
];

const WARNA_KULIT = [
  { id: "#ffe3c8", nama: "Kulit cerah" },
  { id: "#f7c9a3", nama: "Kulit langsat" },
  { id: "#e8b07b", nama: "Kulit sawo" },
  { id: "#c98a55", nama: "Kulit cokelat" },
  { id: "#9a6239", nama: "Kulit cokelat tua" }
];

const WARNA_RAMBUT = [
  { id: "#2b231d", nama: "Rambut hitam" },
  { id: "#5b3a20", nama: "Rambut cokelat" },
  { id: "#d9a441", nama: "Rambut pirang" },
  { id: "#e8742c", nama: "Rambut oranye" },
  { id: "#8e5bd6", nama: "Rambut ungu" },
  { id: "#ff7fa8", nama: "Rambut pink" }
];

const WARNA_MATA = [
  { id: "#4a2c16", nama: "Mata cokelat" },
  { id: "#1b1b1b", nama: "Mata hitam" },
  { id: "#2f7fd6", nama: "Mata biru" },
  { id: "#2e9e5b", nama: "Mata hijau" },
  { id: "#8a4fd8", nama: "Mata ungu" },
  { id: "#d64b7a", nama: "Mata pink" }
];

const WARNA_BAJU = [
  { id: "#ff8fa3", nama: "Baju pink" },
  { id: "#ffd166", nama: "Baju kuning" },
  { id: "#7bdcb5", nama: "Baju hijau" },
  { id: "#8ecbff", nama: "Baju biru" },
  { id: "#c5b3ff", nama: "Baju ungu" },
  { id: "#ff9f68", nama: "Baju oranye" }
];

function avatarBawaan() {
  return {
    bentuk: "perempuan",
    rambut: "kuncir",
    kulit: "#f7c9a3",
    rambutWarna: "#2b231d",
    mata: "#4a2c16",
    baju: "#ff8fa3"
  };
}

/* Gambar anak dari potongan SVG supaya warna bisa diubah */
function svgAvatar(pilihan) {
  const a = { ...avatarBawaan(), ...(pilihan || {}) };
  const perempuan = a.bentuk !== "laki";

  let rambut = "";

  /* Bagian rambut yang digambar di bawah kepala */
  if (a.rambut === "kuncir") {
    rambut +=
      `<circle cx="19" cy="58" r="8" fill="${a.rambutWarna}"/>` +
      `<circle cx="81" cy="58" r="8" fill="${a.rambutWarna}"/>` +
      `<circle cx="19" cy="49" r="3.2" fill="#ff7fa8"/>` +
      `<circle cx="81" cy="49" r="3.2" fill="#ff7fa8"/>`;
  } else if (a.rambut === "ekor-kuda") {
    rambut +=
      `<path d="M69 30 Q86 44 84 66 Q83 76 75 78 Q81 62 72 40 Z" fill="${a.rambutWarna}"/>` +
      `<circle cx="76" cy="36" r="3.4" fill="#ff7fa8"/>`;
  } else if (a.rambut === "kepang") {
    rambut +=
      `<g fill="${a.rambutWarna}">` +
      `<circle cx="21" cy="60" r="5.4"/><circle cx="19" cy="68" r="5"/><circle cx="18" cy="76" r="4.6"/>` +
      `<circle cx="79" cy="60" r="5.4"/><circle cx="81" cy="68" r="5"/><circle cx="82" cy="76" r="4.6"/></g>` +
      `<circle cx="18" cy="82" r="2.2" fill="#ff7fa8"/><circle cx="82" cy="82" r="2.2" fill="#ff7fa8"/>`;
  } else if (a.rambut === "sanggul") {
    rambut +=
      `<circle cx="50" cy="13" r="9.5" fill="${a.rambutWarna}"/>` +
      `<circle cx="50" cy="13" r="4" fill="${a.rambutWarna}" opacity="0.55"/>`;
  } else if (a.rambut === "gondrong") {
    rambut +=
      `<g fill="${a.rambutWarna}">` +
      `<path d="M25 34 Q14 66 18 92 Q25 95 33 92 Q25 66 29 44 Z"/>` +
      `<path d="M75 34 Q86 66 82 92 Q75 95 67 92 Q75 66 71 44 Z"/></g>`;
  } else if (a.rambut === "ikal") {
    rambut +=
      `<g fill="${a.rambutWarna}">` +
      `<circle cx="33" cy="24" r="9"/><circle cx="50" cy="18" r="10"/><circle cx="67" cy="24" r="9"/>` +
      `<circle cx="25" cy="37" r="7.5"/><circle cx="75" cy="37" r="7.5"/></g>`;
  } else if (a.rambut === "afro") {
    rambut +=
      `<g fill="${a.rambutWarna}">` +
      `<circle cx="50" cy="28" r="20"/>` +
      `<circle cx="28" cy="36" r="14"/><circle cx="72" cy="36" r="14"/>` +
      `<circle cx="21" cy="52" r="9"/><circle cx="79" cy="52" r="9"/></g>`;
  } else if (a.rambut === "kribo") {
    rambut +=
      `<g fill="${a.rambutWarna}">` +
      `<circle cx="26" cy="30" r="8"/><circle cx="36" cy="22" r="8"/><circle cx="50" cy="20" r="8"/>` +
      `<circle cx="64" cy="22" r="8"/><circle cx="74" cy="30" r="8"/>` +
      `<circle cx="20" cy="42" r="7"/><circle cx="80" cy="42" r="7"/></g>`;
  }

  rambut += `<path d="M25 47 Q25 14 50 14 Q75 14 75 47 Q70 32 58 28.5 Q48 26 36 30.5 Q28 34 25 47 Z" fill="${a.rambutWarna}"/>`;

  /* Bagian rambut yang digambar di atas kepala */
  if (a.rambut === "poni") {
    rambut += `<path d="M27 41 Q50 24 73 41 L73 33 Q50 17 27 33 Z" fill="${a.rambutWarna}"/>`;
  } else if (a.rambut === "belah") {
    rambut +=
      `<path d="M26 46 Q26 19 50 14 Q72 15 75 32 Q64 21 50 26 Q38 30 30 42 Z" fill="${a.rambutWarna}"/>` +
      `<path d="M27 40 Q18 52 21 66 Q25 62 27 50 Q29 44 31 42 Z" fill="${a.rambutWarna}"/>`;
  } else if (a.rambut === "jambul") {
    rambut +=
      `<path d="M29 26 L33 7 L40 20 L48 3 L56 20 L63 7 L67 24 Z" fill="${a.rambutWarna}"/>`;
  }

  const buluMata = perempuan
    ? `<path d="M36 42.5 L33.5 40.5 M45 41.5 L45 38.5 M64 42.5 L66.5 40.5 M55 41.5 L55 38.5" stroke="${a.rambutWarna}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`
    : "";

  return (
    `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tampilan anak">` +
    `<circle cx="50" cy="50" r="50" fill="#fff3cf"/>` +
    `<path d="M18 100 Q22 76 50 74 Q78 76 82 100 Z" fill="${a.baju}"/>` +
    `<rect x="44" y="62" width="12" height="16" rx="5" fill="${a.kulit}"/>` +
    `<circle cx="27" cy="50" r="4.5" fill="${a.kulit}"/>` +
    `<circle cx="73" cy="50" r="4.5" fill="${a.kulit}"/>` +
    `<ellipse cx="50" cy="45" rx="22.5" ry="23" fill="${a.kulit}"/>` +
    `<circle cx="34" cy="56" r="3.4" fill="#ff9fb2" opacity="0.45"/>` +
    `<circle cx="66" cy="56" r="3.4" fill="#ff9fb2" opacity="0.45"/>` +
    `<ellipse cx="40.5" cy="48" rx="5" ry="5.4" fill="#ffffff"/>` +
    `<ellipse cx="59.5" cy="48" rx="5" ry="5.4" fill="#ffffff"/>` +
    `<circle cx="40.8" cy="48.4" r="3" fill="${a.mata}"/>` +
    `<circle cx="59.2" cy="48.4" r="3" fill="${a.mata}"/>` +
    `<circle cx="39.8" cy="47.2" r="1.1" fill="#ffffff"/>` +
    `<circle cx="58.2" cy="47.2" r="1.1" fill="#ffffff"/>` +
    `<path d="M35 40.5 Q40.5 37.5 46 39.5" stroke="${a.rambutWarna}" stroke-width="1.7" fill="none" stroke-linecap="round"/>` +
    `<path d="M54 39.5 Q59.5 37.5 65 40.5" stroke="${a.rambutWarna}" stroke-width="1.7" fill="none" stroke-linecap="round"/>` +
    buluMata +
    `<path d="M44.5 58.5 Q50 63.5 55.5 58.5" stroke="#b3453f" stroke-width="2.2" fill="none" stroke-linecap="round"/>` +
    rambut +
    `</svg>`
  );
}

const MAKANAN = [
  { id: "apel", nama: "Apel", emoji: "🍎", harga: 20, energi: 10 },
  { id: "ikan", nama: "Ikan", emoji: "🐟", harga: 30, energi: 15 },
  { id: "kue", nama: "Kue", emoji: "🧁", harga: 40, energi: 25 }
];

/* Aksesori: slot = bagian tubuh hewan (kepala, mata, leher) */
const AKSESORI = [
  { id: "topi", nama: "Topi Pesulap", emoji: "🎩", harga: 50, slot: "kepala" },
  { id: "topi-olahraga", nama: "Topi Olahraga", emoji: "🧢", harga: 40, slot: "kepala" },
  { id: "mahkota", nama: "Mahkota Emas", emoji: "👑", harga: 80, slot: "kepala" },
  { id: "kacamata", nama: "Kacamata Keren", emoji: "🕶️", harga: 60, slot: "mata" },
  { id: "pita", nama: "Pita Manis", emoji: "🎀", harga: 40, slot: "leher" },
  { id: "syal", nama: "Syal Hangat", emoji: "🧣", harga: 55, slot: "leher" },
  { id: "kalung", nama: "Kalung Mutiara", emoji: "📿", harga: 65, slot: "leher" }
];

const SLOT_AKSESORI = ["kepala", "mata", "leher"];

/* ---------- Bantuan ---------- */
function tanggalKunci(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const h = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${h}`;
}

function hariIni() {
  return tanggalKunci(new Date());
}

/* ---------- Struktur data (siap dipindah ke database saat ada login) ---------- */
function buatPetaAksesori(nilai) {
  const peta = {};
  AKSESORI.forEach((a) => {
    peta[a.id] = nilai;
  });
  return peta;
}

function dataBaru() {
  return {
    versi: 1,
    nama: "Adik",
    avatar: avatarBawaan(),
    hewan: "kucing",
    bintang: 0,
    energi: 60,
    misi: MISI_BAWAAN.map((m) => ({ ...m })),
    hari: hariIni(),
    selesai: {},          // { "2026-12-22": ["m1", "m2"] }
    riwayat: {},          // { "2026-12-22": 3 } jumlah misi selesai per hari
    makanan: { apel: 0, ikan: 0, kue: 0 }, // tas makanan
    aksesori: buatPetaAksesori(false), // sudah dimiliki
    dipakai: buatPetaAksesori(false),  // sedang dipakai
    main: { hari: hariIni(), bintang: 0 } // bintang dari game hari ini
  };
}

let state = muatState();

function muatState() {
  try {
    const mentah = localStorage.getItem(KUNCI);
    if (!mentah) return dataBaru();
    const data = JSON.parse(mentah);
    const dasar = dataBaru();
    const gabung = { ...dasar, ...data };
    gabung.makanan = { ...dasar.makanan, ...(data.makanan || {}) };
    gabung.aksesori = { ...dasar.aksesori, ...(data.aksesori || {}) };
    gabung.dipakai = { ...dasar.dipakai, ...(data.dipakai || {}) };
    gabung.main = { ...dasar.main, ...(data.main || {}) };
    if (!Array.isArray(gabung.misi)) gabung.misi = dasar.misi;
    if (!gabung.selesai || typeof gabung.selesai !== "object") gabung.selesai = {};
    if (!gabung.riwayat || typeof gabung.riwayat !== "object") gabung.riwayat = {};
    /* Data lama memakai emoji. Ganti dengan avatar SVG bawaan. */
    if (typeof gabung.avatar === "string") gabung.avatar = avatarBawaan();
    gabung.avatar = { ...avatarBawaan(), ...gabung.avatar };
    return gabung;
  } catch (e) {
    return dataBaru();
  }
}

function simpanState() {
  try {
    localStorage.setItem(KUNCI, JSON.stringify(state));
  } catch (e) {
    /* penyimpanan tidak tersedia, abaikan */
  }
}

/* Ganti hari: misi harian otomatis kosong lagi */
function cekHariBaru() {
  const hari = hariIni();
  if (state.hari !== hari) {
    state.hari = hari;
    state.selesai[hari] = state.selesai[hari] || [];
    simpanState();
  }
  if (!Array.isArray(state.selesai[hari])) state.selesai[hari] = [];
  return hari;
}

function selesaiHariIni() {
  const hari = cekHariBaru();
  const ada = new Set(state.misi.map((m) => m.id));
  return state.selesai[hari].filter((id) => ada.has(id));
}

/* ==========================================================
   Efek suara (Web Audio API, tanpa file audio)
   ========================================================== */
let konteksAudio = null;

function dapatkanAudio() {
  if (!konteksAudio) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      konteksAudio = new AC();
    } catch (e) {
      return null;
    }
  }
  if (konteksAudio.state === "suspended") konteksAudio.resume();
  return konteksAudio;
}

function nada(audio, frekuensi, mulai, durasi, jenis = "triangle", volume = 0.18) {
  const osilator = audio.createOscillator();
  const pengatur = audio.createGain();
  osilator.type = jenis;
  osilator.frequency.setValueAtTime(frekuensi, audio.currentTime + mulai);
  pengatur.gain.setValueAtTime(0.0001, audio.currentTime + mulai);
  pengatur.gain.exponentialRampToValueAtTime(volume, audio.currentTime + mulai + 0.02);
  pengatur.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + mulai + durasi);
  osilator.connect(pengatur);
  pengatur.connect(audio.destination);
  osilator.start(audio.currentTime + mulai);
  osilator.stop(audio.currentTime + mulai + durasi + 0.05);
}

function bunyiCeria() {
  const audio = dapatkanAudio();
  if (!audio) return;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => nada(audio, f, i * 0.11, 0.24));
}

function bunyiKlik() {
  const audio = dapatkanAudio();
  if (!audio) return;
  nada(audio, 880, 0, 0.12, "sine", 0.12);
}

function bunyiBelanja() {
  const audio = dapatkanAudio();
  if (!audio) return;
  nada(audio, 660, 0, 0.12, "square", 0.08);
  nada(audio, 990, 0.1, 0.18, "triangle", 0.15);
}

function bunyiSalah() {
  const audio = dapatkanAudio();
  if (!audio) return;
  nada(audio, 220, 0, 0.18, "sawtooth", 0.08);
  nada(audio, 180, 0.14, 0.2, "sawtooth", 0.08);
}

/* ==========================================================
   Konfeti dan pesan singkat
   ========================================================== */
const konfetiLayar = document.getElementById("konfetiLayar");
const toastEl = document.getElementById("toast");
let toastTimer = null;

function terbangkanKonfeti() {
  const simbol = ["⭐", "🌟", "✨", "🎉", "💛", "🎈", "🌈"];
  for (let i = 0; i < 26; i++) {
    const k = document.createElement("span");
    k.className = "konfeti";
    k.textContent = simbol[Math.floor(Math.random() * simbol.length)];
    k.style.left = Math.random() * 100 + "vw";
    k.style.fontSize = 1 + Math.random() * 1.4 + "rem";
    const durasi = 1.6 + Math.random() * 1.4;
    k.style.animationDuration = durasi + "s";
    k.style.animationDelay = Math.random() * 0.3 + "s";
    konfetiLayar.appendChild(k);
    setTimeout(() => k.remove(), (durasi + 0.6) * 1000);
  }
}

function pesan(teks) {
  toastEl.textContent = teks;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2200);
}

/* ==========================================================
   Pindah layar
   ========================================================== */
function pindahLayar(nama) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  const tujuan = document.getElementById(nama);
  if (tujuan) tujuan.classList.add("active");

  document.querySelectorAll(".nav-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.go === nama);
  });

  if (nama === "dashboard") gambarBeranda();
  if (nama === "misi") gambarMisi();
  if (nama === "toko") gambarToko();
  if (nama === "orangtua") gambarAreaOrtu();
  if (nama === "bermain") siapkanBermain();
  if (nama !== "bermain") hentikanTangkap();

  window.scrollTo({ top: 0, behavior: "auto" });
}

/* ==========================================================
   Beranda
   ========================================================== */
const avatarAnak = document.getElementById("avatarAnak");
const namaAnak = document.getElementById("namaAnak");
const jumlahBintang = document.getElementById("jumlahBintang");
const levelAnak = document.getElementById("levelAnak");
const levelFill = document.getElementById("levelFill");
const levelInfo = document.getElementById("levelInfo");
const petStage = document.getElementById("petStage");
const petEmoji = document.getElementById("petEmoji");
const petNama = document.getElementById("petNama");
const accKepala = document.getElementById("accKepala");
const accMata = document.getElementById("accMata");
const accLeher = document.getElementById("accLeher");
const wadahSlot = { kepala: accKepala, mata: accMata, leher: accLeher };
const energiFill = document.getElementById("energiFill");
const energiAngka = document.getElementById("energiAngka");
const ringkasHari = document.getElementById("ringkasHari");
const btnBeriMakan = document.getElementById("btnBeriMakan");

function infoHewan(id) {
  return HEWAN.find((h) => h.id === id) || HEWAN[0];
}

function gambarBeranda() {
  cekHariBaru();

  avatarAnak.innerHTML = svgAvatar(state.avatar);
  namaAnak.textContent = state.nama;

  const total = state.bintang;
  const level = Math.floor(total / BINTANG_PER_LEVEL) + 1;
  const sisa = total % BINTANG_PER_LEVEL;

  jumlahBintang.textContent = total;
  levelAnak.textContent = level;
  levelFill.style.width = (sisa / BINTANG_PER_LEVEL) * 100 + "%";
  levelFill.parentElement.setAttribute("aria-valuenow", sisa);
  levelFill.parentElement.setAttribute("aria-valuemax", BINTANG_PER_LEVEL);
  levelInfo.textContent =
    sisa === 0
      ? `Level ${level}! Kumpulkan ${BINTANG_PER_LEVEL} bintang untuk naik level`
      : `${BINTANG_PER_LEVEL - sisa} bintang lagi untuk naik ke level ${level + 1}`;

  const hewan = infoHewan(state.hewan);
  petEmoji.textContent = hewan.emoji;
  petNama.textContent = hewan.nama;

  SLOT_AKSESORI.forEach((slot) => {
    const el = wadahSlot[slot];
    if (!el) return;
    const item = AKSESORI.find((a) => a.slot === slot && state.dipakai[a.id]);
    el.hidden = !item;
    el.textContent = item ? item.emoji : "";
  });

  const energi = Math.max(0, Math.min(ENERGI_MAKS, state.energi));
  energiFill.style.width = energi + "%";
  energiAngka.textContent = energi + "%";

  const selesai = selesaiHariIni().length;
  const totalMisi = state.misi.length;
  ringkasHari.textContent = `Hari ini: ${selesai} dari ${totalMisi} misi selesai`;

  const adaMakanan = MAKANAN.some((m) => (state.makanan[m.id] || 0) > 0);
  btnBeriMakan.textContent = adaMakanan ? "🍽️ Beri Makan" : "🍎 Cari Makanan di Toko";
}

function lompatHewan(teksHati = "💖") {
  const hati = document.getElementById("hatiTerbang");
  petStage.classList.remove("melompat");
  void petStage.offsetWidth;
  petStage.classList.add("melompat");
  hati.textContent = teksHati;
  hati.classList.remove("terbang");
  void hati.offsetWidth;
  hati.classList.add("terbang");
  setTimeout(() => petStage.classList.remove("melompat"), 700);
}

function mainDenganHewan() {
  lompatHewan("💖");
  bunyiKlik();
}

petStage.addEventListener("click", mainDenganHewan);
petStage.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    mainDenganHewan();
  }
});

function beriMakan() {
  const stok = MAKANAN.find((m) => (state.makanan[m.id] || 0) > 0);
  if (!stok) {
    pesan("Belum ada makanan. Yuk beli di Toko!");
    bunyiSalah();
    return;
  }
  state.makanan[stok.id] -= 1;
  state.energi = Math.min(ENERGI_MAKS, state.energi + stok.energi);
  simpanState();
  gambarBeranda();
  lompatHewan(stok.emoji);
  bunyiCeria();
  pesan(`${infoHewan(state.hewan).nama} makan ${stok.nama}! +${stok.energi}% kebahagiaan`);
}

btnBeriMakan.addEventListener("click", beriMakan);

/* ==========================================================
   Misi Harian
   ========================================================== */
const daftarMisiEl = document.getElementById("daftarMisi");
const bintangMisiEl = document.getElementById("bintangMisi");

function gambarMisi() {
  const hari = cekHariBaru();
  const selesai = new Set(selesaiHariIni());
  bintangMisiEl.textContent = state.bintang;

  daftarMisiEl.innerHTML = "";

  if (!state.misi.length) {
    const kosong = document.createElement("p");
    kosong.className = "hint";
    kosong.textContent = "Belum ada misi. Orang tua bisa menambah misi di Area Orang Tua.";
    daftarMisiEl.appendChild(kosong);
    return;
  }

  KATEGORI.forEach((kat) => {
    const misiKat = state.misi.filter((m) => m.kategori === kat.id);
    if (!misiKat.length) return;

    const kotak = document.createElement("div");
    kotak.className = "kelompok-misi";

    const judul = document.createElement("h3");
    judul.className = "kelompok-judul";
    judul.innerHTML = `<span class="ikon" aria-hidden="true">${kat.ikon}</span>${kat.nama}`;
    kotak.appendChild(judul);

    misiKat.forEach((m) => {
      const sudah = selesai.has(m.id);
      const baris = document.createElement("div");
      baris.className = "misi-item" + (sudah ? " done" : "");

      const emoji = document.createElement("span");
      emoji.className = "misi-emoji";
      emoji.setAttribute("aria-hidden", "true");
      emoji.textContent = m.emoji || "⭐";

      const teks = document.createElement("span");
      teks.className = "misi-teks";
      teks.textContent = m.judul;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-selesai";
      btn.textContent = sudah ? "Selesai ✓" : "Selesai";
      btn.setAttribute("aria-label", (sudah ? "Batalkan misi " : "Tandai selesai: ") + m.judul);
      btn.addEventListener("click", () => ubahStatusMisi(m.id, hari));

      baris.appendChild(emoji);
      baris.appendChild(teks);
      baris.appendChild(btn);
      kotak.appendChild(baris);
    });

    daftarMisiEl.appendChild(kotak);
  });
}

function ubahStatusMisi(idMisi, hari) {
  const daftar = state.selesai[hari] || (state.selesai[hari] = []);
  const indeks = daftar.indexOf(idMisi);

  if (indeks === -1) {
    daftar.push(idMisi);
    state.bintang += BINTANG_MISI;
    state.energi = Math.min(ENERGI_MAKS, state.energi + BINTANG_MISI);
    state.riwayat[hari] = daftar.length;

    terbangkanKonfeti();
    bunyiCeria();
    const misi = state.misi.find((m) => m.id === idMisi);
    pesan(`Hebat! +${BINTANG_MISI} bintang ⭐`);
    simpanState();
    gambarMisi();
    if (misi) lompatHewan("💖");
  } else {
    daftar.splice(indeks, 1);
    state.bintang = Math.max(0, state.bintang - BINTANG_MISI);
    state.energi = Math.max(0, state.energi - BINTANG_MISI);
    state.riwayat[hari] = daftar.length;
    bunyiKlik();
    simpanState();
    gambarMisi();
  }
}

document.getElementById("btnResetHarian").addEventListener("click", () => {
  const hari = cekHariBaru();
  state.selesai[hari] = [];
  state.riwayat[hari] = 0;
  simpanState();
  bunyiKlik();
  gambarMisi();
  pesan("Misi harian sudah direset. Semangat hari baru!");
});

/* ==========================================================
   Toko Hadiah
   ========================================================== */
const tokoMakananEl = document.getElementById("tokoMakanan");
const tokoAksesoriEl = document.getElementById("tokoAksesori");
const tasMakananEl = document.getElementById("tasMakanan");
const bintangTokoEl = document.getElementById("bintangToko");

function gambarToko() {
  bintangTokoEl.textContent = state.bintang;

  /* Makanan */
  tokoMakananEl.innerHTML = "";
  MAKANAN.forEach((item) => {
    const kartu = document.createElement("div");
    kartu.className = "toko-kartu" + (state.bintang < item.harga ? " kurang" : "");
    kartu.innerHTML = `
      <span class="toko-emoji" aria-hidden="true">${item.emoji}</span>
      <span class="toko-nama">${item.nama}</span>
      <span class="toko-harga">⭐ ${item.harga}</span>
    `;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-main";
    btn.textContent = "Beli";
    btn.setAttribute("aria-label", `Beli ${item.nama} dengan ${item.harga} bintang`);
    btn.addEventListener("click", () => beliMakanan(item));
    kartu.appendChild(btn);
    tokoMakananEl.appendChild(kartu);
  });

  /* Aksesori */
  tokoAksesoriEl.innerHTML = "";
  AKSESORI.forEach((item) => {
    const dimiliki = state.aksesori[item.id];
    const dipakai = state.dipakai[item.id];
    const kartu = document.createElement("div");
    kartu.className = "toko-kartu" + (!dimiliki && state.bintang < item.harga ? " kurang" : "");
    kartu.innerHTML = `
      <span class="toko-emoji" aria-hidden="true">${item.emoji}</span>
      <span class="toko-nama">${item.nama}</span>
      <span class="toko-harga">${dimiliki ? "Sudah dimiliki" : "⭐ " + item.harga}</span>
    `;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-main" + (dimiliki ? (dipakai ? " btn-dipakai" : " btn-pakai") : "");
    btn.textContent = dimiliki ? (dipakai ? "Dipakai ✓" : "Pakai") : "Beli";
    btn.setAttribute("aria-label", dimiliki ? (dipakai ? `Lepas ${item.nama}` : `Pakai ${item.nama}`) : `Beli ${item.nama} dengan ${item.harga} bintang`);
    btn.addEventListener("click", () => {
      if (dimiliki) pakaiAksesori(item);
      else beliAksesori(item);
    });
    kartu.appendChild(btn);
    tokoAksesoriEl.appendChild(kartu);
  });

  /* Tas makanan */
  tasMakananEl.innerHTML = "";
  const isi = MAKANAN.filter((m) => (state.makanan[m.id] || 0) > 0);
  if (!isi.length) {
    const kosong = document.createElement("span");
    kosong.className = "tas-kosong";
    kosong.textContent = "Tas makanan masih kosong.";
    tasMakananEl.appendChild(kosong);
  } else {
    isi.forEach((m) => {
      const span = document.createElement("span");
      span.className = "tas-item";
      span.textContent = `${m.emoji} ${m.nama} × ${state.makanan[m.id]}`;
      tasMakananEl.appendChild(span);
    });
  }
}

function beliMakanan(item) {
  if (state.bintang < item.harga) {
    bunyiSalah();
    pesan(`Bintang belum cukup. Butuh ${item.harga} bintang.`);
    return;
  }
  state.bintang -= item.harga;
  state.makanan[item.id] = (state.makanan[item.id] || 0) + 1;
  simpanState();
  bunyiBelanja();
  gambarToko();
  pesan(`${item.emoji} ${item.nama} masuk tas!`);
}

function beliAksesori(item) {
  if (state.aksesori[item.id]) return;
  if (state.bintang < item.harga) {
    bunyiSalah();
    pesan(`Bintang belum cukup. Butuh ${item.harga} bintang.`);
    return;
  }
  state.bintang -= item.harga;
  state.aksesori[item.id] = true;
  /* Satu slot hanya boleh memakai satu aksesori */
  AKSESORI.forEach((a) => {
    if (a.slot === item.slot) state.dipakai[a.id] = false;
  });
  state.dipakai[item.id] = true;
  simpanState();
  bunyiBelanja();
  gambarToko();
  pesan(`${item.emoji} ${item.nama} langsung dipakai!`);
}

function pakaiAksesori(item) {
  const akanDipakai = !state.dipakai[item.id];
  /* Lepas aksesori lain di slot yang sama */
  if (akanDipakai) {
    AKSESORI.forEach((a) => {
      if (a.slot === item.slot) state.dipakai[a.id] = false;
    });
  }
  state.dipakai[item.id] = akanDipakai;
  simpanState();
  bunyiKlik();
  gambarToko();
  pesan(state.dipakai[item.id] ? `${item.emoji} ${item.nama} dipakai!` : `${item.nama} dilepas.`);
}

/* ==========================================================
   Gerbang orang tua (soal matematika)
   ========================================================== */
const modalGate = document.getElementById("modalGate");
const soalGate = document.getElementById("soalGate");
const jawabGate = document.getElementById("jawabGate");
const gateSalah = document.getElementById("gateSalah");
let jawabanBenarGate = 0;

function bukaGate() {
  const a = 5 + Math.floor(Math.random() * 9);   // 5-13
  const b = 3 + Math.floor(Math.random() * 9);   // 3-11
  jawabanBenarGate = a + b;
  soalGate.textContent = `${a} + ${b} = ?`;
  jawabGate.value = "";
  gateSalah.hidden = true;
  modalGate.hidden = false;
  setTimeout(() => jawabGate.focus(), 50);
}

function tutupGate() {
  modalGate.hidden = true;
}

function cekGate() {
  const nilai = Number(jawabGate.value);
  if (jawabGate.value.trim() !== "" && nilai === jawabanBenarGate) {
    bunyiCeria();
    tutupGate();
    pindahLayar("orangtua");
  } else {
    gateSalah.hidden = false;
    const kotak = modalGate.querySelector(".modal-kotak");
    kotak.classList.remove("salah");
    void kotak.offsetWidth;
    kotak.classList.add("salah");
    jawabGate.value = "";
    jawabGate.focus();
    bunyiSalah();
  }
}

document.getElementById("btnParentGate").addEventListener("click", bukaGate);
document.getElementById("btnBatalGate").addEventListener("click", tutupGate);
document.getElementById("btnCekGate").addEventListener("click", cekGate);
jawabGate.addEventListener("keydown", (e) => {
  if (e.key === "Enter") cekGate();
});
modalGate.addEventListener("click", (e) => {
  if (e.target === modalGate) tutupGate();
});
document.getElementById("btnTutupOrtu").addEventListener("click", () => pindahLayar("dashboard"));

/* ==========================================================
   Area Orang Tua
   ========================================================== */
const inputNama = document.getElementById("inputNama");
const avatarPreview = document.getElementById("avatarPreview");
const pilihBentukEl = document.getElementById("pilihBentuk");
const pilihRambutEl = document.getElementById("pilihRambut");
const pilihKulitEl = document.getElementById("pilihKulit");
const pilihWarnaRambutEl = document.getElementById("pilihWarnaRambut");
const pilihMataEl = document.getElementById("pilihMata");
const pilihBajuEl = document.getElementById("pilihBaju");
const pilihHewanEl = document.getElementById("pilihHewan");
const grafikEl = document.getElementById("grafik");
const grafikInfo = document.getElementById("grafikInfo");
const inputMisi = document.getElementById("inputMisi");
const inputEmoji = document.getElementById("inputEmoji");
const inputKategori = document.getElementById("inputKategori");
const kelolaMisiEl = document.getElementById("kelolaMisi");
const infoProgres = document.getElementById("infoProgres");
let idMisiDiedit = null;

/* ---------- Pilihan tampilan anak ---------- */
function isiPilihan(wadah, daftar, kunci, pakaiWarna) {
  if (!wadah) return;
  wadah.innerHTML = "";
  daftar.forEach((item) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = (pakaiWarna ? "warna-btn" : "pilih-btn teks") + (state.avatar[kunci] === item.id ? " active" : "");
    b.title = item.nama;
    b.setAttribute("aria-label", item.nama);
    if (pakaiWarna) b.style.background = item.id;
    else b.textContent = item.nama;
    b.addEventListener("click", () => {
      state.avatar[kunci] = item.id;
      simpanState();
      bunyiKlik();
      gambarPilihanAvatar();
    });
    wadah.appendChild(b);
  });
}

function gambarPilihanAvatar() {
  if (avatarPreview) avatarPreview.innerHTML = svgAvatar(state.avatar);
  isiPilihan(pilihBentukEl, BENTUK_ANAK, "bentuk", false);
  isiPilihan(pilihRambutEl, GAYA_RAMBUT, "rambut", false);
  isiPilihan(pilihKulitEl, WARNA_KULIT, "kulit", true);
  isiPilihan(pilihWarnaRambutEl, WARNA_RAMBUT, "rambutWarna", true);
  isiPilihan(pilihMataEl, WARNA_MATA, "mata", true);
  isiPilihan(pilihBajuEl, WARNA_BAJU, "baju", true);
}

function gambarAreaOrtu() {
  inputNama.value = state.nama;

  /* Tampilan anak */
  gambarPilihanAvatar();

  /* Hewan */
  pilihHewanEl.innerHTML = "";
  HEWAN.forEach((h) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pilih-btn" + (state.hewan === h.id ? " active" : "");
    b.textContent = h.emoji;
    b.title = h.nama;
    b.setAttribute("aria-label", `Pilih hewan ${h.nama}`);
    b.addEventListener("click", () => {
      state.hewan = h.id;
      simpanState();
      lompatHewan("💖");
      bunyiKlik();
      gambarAreaOrtu();
      pesan(`Hewan peliharaan sekarang ${h.nama}!`);
    });
    pilihHewanEl.appendChild(b);
  });

  gambarGrafik();
  gambarKelolaMisi();

  const totalSelesai = Object.values(state.riwayat).reduce((a, b) => a + Number(b || 0), 0);
  infoProgres.textContent = `Total ${state.bintang} bintang, level ${Math.floor(state.bintang / BINTANG_PER_LEVEL) + 1}, dan ${totalSelesai} misi selesai sepanjang waktu.`;
}

document.getElementById("btnSimpanNama").addEventListener("click", () => {
  const nama = inputNama.value.trim();
  if (!nama) {
    pesan("Nama belum diisi.");
    return;
  }
  state.nama = nama.slice(0, 16);
  simpanState();
  bunyiKlik();
  pesan("Nama sudah disimpan.");
});

/* ---------- Grafik batang 7 hari ---------- */
const NAMA_HARI = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

function gambarGrafik() {
  grafikEl.innerHTML = "";
  const hariArr = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    hariArr.push({ kunci: tanggalKunci(d), label: NAMA_HARI[d.getDay()] });
  }

  const jumlahMisi = Math.max(1, state.misi.length);
  let total = 0;
  const batang = hariArr.map((h) => {
    const jumlah = Number(state.riwayat[h.kunci] || 0);
    total += jumlah;
    return { ...h, jumlah };
  });
  const puncak = Math.max(jumlahMisi, ...batang.map((b) => b.jumlah), 1);

  batang.forEach((b) => {
    const kolom = document.createElement("div");
    kolom.className = "grafik-kolom";

    const angka = document.createElement("span");
    angka.className = "grafik-angka";
    angka.textContent = b.jumlah;

    const isi = document.createElement("div");
    isi.className = "grafik-batang";
    isi.style.height = Math.max(6, (b.jumlah / puncak) * 100) + "%";
    isi.title = `${b.kunci}: ${b.jumlah} misi`;

    const label = document.createElement("span");
    label.className = "grafik-hari";
    label.textContent = b.label;

    kolom.appendChild(angka);
    kolom.appendChild(isi);
    kolom.appendChild(label);
    grafikEl.appendChild(kolom);
  });

  grafikInfo.textContent = `Dalam 7 hari terakhir anak menyelesaikan ${total} misi.`;
}

/* ---------- Kelola misi ---------- */
const NAMA_KATEGORI = { pagi: "Pagi", siang: "Siang & Sore", malam: "Malam" };

function gambarKelolaMisi() {
  kelolaMisiEl.innerHTML = "";
  if (!state.misi.length) {
    const p = document.createElement("p");
    p.className = "hint";
    p.textContent = "Belum ada misi. Tambahkan lewat form di atas.";
    kelolaMisiEl.appendChild(p);
    return;
  }

  state.misi.forEach((m) => {
    const baris = document.createElement("div");
    baris.className = "kelola-item";

    const emoji = document.createElement("span");
    emoji.className = "misi-emoji";
    emoji.setAttribute("aria-hidden", "true");
    emoji.textContent = m.emoji || "⭐";

    const teks = document.createElement("span");
    teks.className = "kelola-teks";
    teks.textContent = m.judul;

    const kat = document.createElement("span");
    kat.className = "kelola-kat";
    kat.textContent = NAMA_KATEGORI[m.kategori] || "Pagi";

    const btnEdit = document.createElement("button");
    btnEdit.type = "button";
    btnEdit.className = "btn-mini";
    btnEdit.textContent = "✏️ Edit";
    btnEdit.setAttribute("aria-label", `Edit misi ${m.judul}`);
    btnEdit.addEventListener("click", () => mulaiEditMisi(m.id));

    const btnHapus = document.createElement("button");
    btnHapus.type = "button";
    btnHapus.className = "btn-mini hapus";
    btnHapus.textContent = "🗑️ Hapus";
    btnHapus.setAttribute("aria-label", `Hapus misi ${m.judul}`);
    btnHapus.addEventListener("click", () => hapusMisi(m.id));

    baris.appendChild(emoji);
    baris.appendChild(teks);
    baris.appendChild(kat);
    baris.appendChild(btnEdit);
    baris.appendChild(btnHapus);
    kelolaMisiEl.appendChild(baris);
  });

  const btnTambah = document.getElementById("btnTambahMisi");
  btnTambah.textContent = idMisiDiedit ? "💾 Simpan Perubahan" : "➕ Tambah Misi";
}

function mulaiEditMisi(id) {
  const m = state.misi.find((x) => x.id === id);
  if (!m) return;
  idMisiDiedit = id;
  inputMisi.value = m.judul;
  inputEmoji.value = m.emoji || "";
  inputKategori.value = m.kategori;
  gambarKelolaMisi();
  inputMisi.focus();
  inputMisi.scrollIntoView({ behavior: "smooth", block: "center" });
}

function hapusMisi(id) {
  state.misi = state.misi.filter((m) => m.id !== id);
  /* Bersihkan dari daftar selesai hari ini (bintang tidak dikembalikan) */
  Object.keys(state.selesai).forEach((tgl) => {
    state.selesai[tgl] = state.selesai[tgl].filter((x) => x !== id);
  });
  const hari = hariIni();
  if (Array.isArray(state.selesai[hari])) state.riwayat[hari] = state.selesai[hari].length;
  if (idMisiDiedit === id) {
    idMisiDiedit = null;
    inputMisi.value = "";
    inputEmoji.value = "";
  }
  simpanState();
  bunyiKlik();
  gambarKelolaMisi();
  pesan("Misi dihapus.");
}

document.getElementById("btnTambahMisi").addEventListener("click", () => {
  const judul = inputMisi.value.trim();
  if (!judul) {
    pesan("Tulis nama misinya dulu, ya.");
    inputMisi.focus();
    return;
  }
  const emoji = inputEmoji.value.trim() || "⭐";
  const kategori = inputKategori.value || "pagi";

  if (idMisiDiedit) {
    const m = state.misi.find((x) => x.id === idMisiDiedit);
    if (m) {
      m.judul = judul.slice(0, 60);
      m.emoji = emoji;
      m.kategori = kategori;
    }
    idMisiDiedit = null;
    pesan("Misi sudah diperbarui.");
  } else {
    state.misi.push({
      id: "m" + Date.now().toString(36) + Math.floor(Math.random() * 1000),
      judul: judul.slice(0, 60),
      emoji,
      kategori
    });
    pesan("Misi baru ditambahkan.");
  }

  inputMisi.value = "";
  inputEmoji.value = "";
  simpanState();
  bunyiCeria();
  gambarKelolaMisi();
});

/* ---------- Mulai ulang semua progres ---------- */
document.getElementById("btnResetSemua").addEventListener("click", () => {
  const yakin = window.confirm("Mulai ulang semua progres? Bintang, misi, dan hewan peliharaan akan kembali ke awal.");
  if (!yakin) return;
  state = dataBaru();
  state.hari = hariIni();
  simpanState();
  bunyiKlik();
  gambarAreaOrtu();
  pesan("Semua progres sudah dimulai ulang.");
});

/* ==========================================================
   Arena Bermain
   Tangkap Bintang dan Ingat Kartu
   ========================================================== */
const BATAS_BINTANG_GAME = 20;
const papanTangkap = document.getElementById("papanTangkap");
const keranjangEl = document.getElementById("keranjang");
const skorTangkapEl = document.getElementById("skorTangkap");
const waktuTangkapEl = document.getElementById("waktuTangkap");
const btnMulaiTangkap = document.getElementById("btnMulaiTangkap");
const bintangMainEl = document.getElementById("bintangMain");
const papanKartuEl = document.getElementById("papanKartu");
const infoKartuEl = document.getElementById("infoKartu");

const LAMA_TANGKAP = 30;
let posisiKeranjang = 50;
let bintangJatuh = [];
let mainTangkapAktif = false;
let skorTangkap = 0;
let sisaWaktu = LAMA_TANGKAP;
let timerWaktu = null;
let pembuatBintang = null;
let animasiTangkap = null;
let waktuTerakhir = 0;

function cekMainBaru() {
  const hari = hariIni();
  if (!state.main || state.main.hari !== hari) {
    state.main = { hari, bintang: 0 };
    simpanState();
  }
}

/* Bintang dari game dibatasi per hari supaya toko tetap seimbang */
function beriBintangGame(jumlah) {
  cekMainBaru();
  const sisa = Math.max(0, BATAS_BINTANG_GAME - state.main.bintang);
  const dapat = Math.max(0, Math.min(jumlah, sisa));
  if (dapat > 0) {
    state.bintang += dapat;
    state.main.bintang += dapat;
    simpanState();
  }
  if (bintangMainEl) bintangMainEl.textContent = state.bintang;
  return dapat;
}

function pesanHadiahGame(namaGame, dapat, kalahTeks) {
  if (dapat > 0) {
    terbangkanKonfeti();
    bunyiCeria();
    pesan(`${namaGame} Hebat! Kamu dapat ${dapat} bintang.`);
  } else if (kalahTeks) {
    pesan(kalahTeks);
  } else {
    pesan(`Batas ${BATAS_BINTANG_GAME} bintang game hari ini sudah penuh. Main lagi besok, ya!`);
  }
}

/* ---------- Tangkap Bintang ---------- */
function aturKeranjang(persen) {
  posisiKeranjang = Math.max(6, Math.min(94, persen));
  keranjangEl.style.left = posisiKeranjang + "%";
}

function buatBintangJatuh() {
  if (!mainTangkapAktif) return;
  const el = document.createElement("span");
  el.className = "bintang-jatuh";
  el.textContent = ["⭐", "🌟", "✨"][Math.floor(Math.random() * 3)];
  const x = 8 + Math.random() * 84;
  el.style.left = x + "%";
  papanTangkap.appendChild(el);
  bintangJatuh.push({ el, x, y: -24, v: 75 + Math.random() * 75 });
}

function langkahTangkap(waktu) {
  if (!mainTangkapAktif) return;
  const delta = Math.min(0.05, (waktu - waktuTerakhir) / 1000) || 0.016;
  waktuTerakhir = waktu;
  const tinggi = papanTangkap.clientHeight || 300;
  const dasar = tinggi - 40;

  bintangJatuh.forEach((b) => {
    b.y += b.v * delta;
    b.el.style.top = b.y + "px";
  });

  bintangJatuh = bintangJatuh.filter((b) => {
    const dekat = Math.abs(b.x - posisiKeranjang) < 11;
    if (dekat && b.y > dasar - 20) {
      skorTangkap += 1;
      skorTangkapEl.textContent = "Skor: " + skorTangkap;
      b.el.classList.add("tertangkap");
      const el = b.el;
      setTimeout(() => el.remove(), 320);
      bunyiKlik();
      return false;
    }
    if (b.y > tinggi + 30) {
      b.el.remove();
      return false;
    }
    return true;
  });

  animasiTangkap = requestAnimationFrame(langkahTangkap);
}

function mulaiTangkap() {
  hentikanTangkap();
  cekMainBaru();
  mainTangkapAktif = true;
  skorTangkap = 0;
  sisaWaktu = LAMA_TANGKAP;
  skorTangkapEl.textContent = "Skor: 0";
  waktuTangkapEl.textContent = "Waktu: " + sisaWaktu;
  btnMulaiTangkap.textContent = "⏸ Stop";
  aturKeranjang(50);
  bunyiKlik();

  pembuatBintang = setInterval(buatBintangJatuh, 620);
  timerWaktu = setInterval(() => {
    sisaWaktu -= 1;
    waktuTangkapEl.textContent = "Waktu: " + Math.max(0, sisaWaktu);
    if (sisaWaktu <= 0) selesaiTangkap();
  }, 1000);
  waktuTerakhir = performance.now();
  animasiTangkap = requestAnimationFrame(langkahTangkap);
}

function bersihkanPapanTangkap() {
  mainTangkapAktif = false;
  clearInterval(timerWaktu);
  clearInterval(pembuatBintang);
  cancelAnimationFrame(animasiTangkap);
  timerWaktu = null;
  pembuatBintang = null;
  animasiTangkap = null;
  bintangJatuh.forEach((b) => b.el.remove());
  bintangJatuh = [];
}

/* Berhenti tanpa hadiah (misalnya pindah layar) */
function hentikanTangkap() {
  if (!mainTangkapAktif && !pembuatBintang && !timerWaktu) return;
  bersihkanPapanTangkap();
  btnMulaiTangkap.textContent = "▶️ Mulai";
  waktuTangkapEl.textContent = "Waktu: " + LAMA_TANGKAP;
}

function selesaiTangkap() {
  bersihkanPapanTangkap();
  btnMulaiTangkap.textContent = "▶️ Main Lagi";
  waktuTangkapEl.textContent = "Waktu: 0";
  const hadiah = Math.min(10, Math.floor(skorTangkap / 2));
  const dapat = beriBintangGame(hadiah);
  if (hadiah > 0) pesanHadiahGame(`Kamu menangkap ${skorTangkap} bintang.`, dapat, "");
  else pesan("Belum ada bintang tertangkap. Coba lagi, ya!");
}

btnMulaiTangkap.addEventListener("click", () => {
  if (mainTangkapAktif) {
    bersihkanPapanTangkap();
    btnMulaiTangkap.textContent = "▶️ Mulai";
    pesan("Permainan dihentikan.");
  } else {
    mulaiTangkap();
  }
});

document.getElementById("btnKiri").addEventListener("click", () => {
  aturKeranjang(posisiKeranjang - 12);
  bunyiKlik();
});
document.getElementById("btnKanan").addEventListener("click", () => {
  aturKeranjang(posisiKeranjang + 12);
  bunyiKlik();
});

papanTangkap.addEventListener("click", (e) => {
  const kotak = papanTangkap.getBoundingClientRect();
  if (!kotak.width) return;
  aturKeranjang(((e.clientX - kotak.left) / kotak.width) * 100);
});

document.addEventListener("keydown", (e) => {
  if (!document.getElementById("bermain").classList.contains("active")) return;
  if (e.key === "ArrowLeft") aturKeranjang(posisiKeranjang - 8);
  if (e.key === "ArrowRight") aturKeranjang(posisiKeranjang + 8);
});

/* ---------- Gambar asli (SVG) untuk semua game ---------- */
const GAMBAR = {
  apel: {
    nama: "Apel",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="60" r="30" fill="#e63946"/><path d="M50 34 q2 -12 12 -16" stroke="#6b4423" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="63" cy="20" rx="12" ry="6" fill="#3aa981" transform="rotate(-22 63 20)"/><ellipse cx="38" cy="48" rx="7" ry="11" fill="#ff7b86" opacity="0.55"/></svg>`
  },
  pisang: {
    nama: "Pisang",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M24 30 Q36 66 70 72 Q84 74 84 62 Q84 54 72 54 Q48 52 36 26 Q32 18 27 21 Q21 24 24 30 Z" fill="#ffd84d" stroke="#e0a800" stroke-width="3" stroke-linejoin="round"/><path d="M30 24 q3 -6 7 -7" stroke="#8a6a1a" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`
  },
  katak: {
    nama: "Katak",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="60" r="26" fill="#5fc47f"/><circle cx="34" cy="36" r="12" fill="#5fc47f"/><circle cx="66" cy="36" r="12" fill="#5fc47f"/><circle cx="34" cy="36" r="6.5" fill="#ffffff"/><circle cx="66" cy="36" r="6.5" fill="#ffffff"/><circle cx="34" cy="36" r="3" fill="#26323f"/><circle cx="66" cy="36" r="3" fill="#26323f"/><path d="M38 64 q12 12 24 0" stroke="#2b7a4b" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`
  },
  balon: {
    nama: "Balon",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="42" rx="24" ry="28" fill="#4f9be8"/><path d="M50 70 l-7 9 h14 z" fill="#3d8ad6"/><path d="M50 79 q8 10 0 19" stroke="#9aa8bd" stroke-width="3" fill="none"/><ellipse cx="40" cy="32" rx="6" ry="9" fill="#ffffff" opacity="0.45" transform="rotate(-20 40 32)"/></svg>`
  },
  anggur: {
    nama: "Anggur",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="#8a4fd8"><circle cx="42" cy="50" r="11"/><circle cx="58" cy="50" r="11"/><circle cx="50" cy="63" r="11"/><circle cx="36" cy="65" r="10"/><circle cx="64" cy="65" r="10"/></g><path d="M50 40 q0 -14 10 -20" stroke="#6b4423" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="68" cy="18" rx="11" ry="6" fill="#3aa981" transform="rotate(-25 68 18)"/></svg>`
  },
  wortel: {
    nama: "Wortel",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 88 L32 34 Q30 24 42 24 L58 24 Q70 24 68 34 Z" fill="#ff8c33"/><path d="M44 42 L40 68 M56 42 L60 68" stroke="#e06f1e" stroke-width="3" stroke-linecap="round"/><path d="M40 24 q-5 -13 3 -20 M50 22 q0 -14 8 -18 M58 24 q6 -12 14 -14" stroke="#3aa981" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`
  },
  bola: {
    nama: "Bola",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="52" r="30" fill="#ffffff" stroke="#b8c2d4" stroke-width="3"/><path d="M50 34 l13 9 -5 16 h-16 l-5 -16 z" fill="#2b3550"/><circle cx="26" cy="46" r="7" fill="#2b3550"/><circle cx="74" cy="46" r="7" fill="#2b3550"/><circle cx="38" cy="76" r="7" fill="#2b3550"/><circle cx="62" cy="76" r="7" fill="#2b3550"/></svg>`
  },
  bunga: {
    nama: "Bunga",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="#ff8fb1"><circle cx="50" cy="30" r="13"/><circle cx="30" cy="46" r="13"/><circle cx="70" cy="46" r="13"/><circle cx="38" cy="66" r="13"/><circle cx="62" cy="66" r="13"/></g><circle cx="50" cy="49" r="10" fill="#ffd166"/><path d="M50 75 q3 12 -2 18" stroke="#3aa981" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`
  },
  kue: {
    nama: "Kue",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M28 52 h44 l-6 34 q-1 6 -7 6 h-18 q-6 0 -7 -6 z" fill="#ffd166"/><path d="M29 52 q0 -18 14 -18 q4 -10 13 -10 q10 0 12 10 q12 2 10 18 z" fill="#ff9fb2"/><circle cx="50" cy="26" r="4.5" fill="#e63946"/></svg>`
  },
  mobil: {
    nama: "Mobil",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M32 58 q4 -16 18 -16 h10 q12 0 16 16 z" fill="#c9342f"/><path d="M38 56 q3 -10 13 -10 h5 q8 0 11 10 z" fill="#c5e7ff"/><path d="M14 66 q0 -10 10 -10 h52 q10 0 10 10 v8 h-72 z" fill="#e63946"/><circle cx="30" cy="76" r="9" fill="#2b3550"/><circle cx="70" cy="76" r="9" fill="#2b3550"/><circle cx="30" cy="76" r="3.5" fill="#c9d2e0"/><circle cx="70" cy="76" r="3.5" fill="#c9d2e0"/></svg>`
  },
  bintang: {
    nama: "Bintang",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 12 l12 25 27 3 -20 19 5 27 -24 -13 -24 13 5 -27 -20 -19 27 -3 z" fill="#ffd166" stroke="#e0a800" stroke-width="3" stroke-linejoin="round"/></svg>`
  },
  ikan: {
    nama: "Ikan",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="46" cy="54" rx="30" ry="19" fill="#4aa8e0"/><path d="M74 54 l20 -16 v32 z" fill="#2f86bd"/><circle cx="32" cy="50" r="5" fill="#ffffff"/><circle cx="32" cy="50" r="2.4" fill="#26323f"/><path d="M42 40 q10 -12 20 -4" stroke="#2f86bd" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M52 62 q8 6 16 0" stroke="#2f86bd" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`
  },
  rumah: {
    nama: "Rumah",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M18 50 L50 20 L82 50 z" fill="#e63946"/><rect x="28" y="50" width="44" height="34" rx="3" fill="#ffe3c8"/><rect x="42" y="62" width="16" height="22" rx="2" fill="#8a5a2b"/><rect x="32" y="56" width="9" height="9" rx="2" fill="#bfe6ff"/><rect x="60" y="56" width="9" height="9" rx="2" fill="#bfe6ff"/></svg>`
  },
  semangka: {
    nama: "Semangka",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 84 a34 34 0 0 1 -34 -34 h68 a34 34 0 0 1 -34 34 z" fill="#e63946"/><path d="M50 84 a34 34 0 0 1 -34 -34 h68 a34 34 0 0 1 -34 34 z" fill="none" stroke="#3aa981" stroke-width="7" stroke-linejoin="round"/><g fill="#2b231d"><ellipse cx="40" cy="60" rx="3" ry="2"/><ellipse cx="58" cy="58" rx="3" ry="2"/><ellipse cx="49" cy="70" rx="3" ry="2"/></g></svg>`
  },
  kupu: {
    nama: "Kupu-kupu",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="34" cy="40" rx="17" ry="14" fill="#c5b3ff"/><ellipse cx="66" cy="40" rx="17" ry="14" fill="#c5b3ff"/><ellipse cx="37" cy="67" rx="14" ry="12" fill="#ff9fb2"/><ellipse cx="63" cy="67" rx="14" ry="12" fill="#ff9fb2"/><rect x="47" y="32" width="6" height="42" rx="3" fill="#5b4a3a"/><path d="M50 32 q-6 -10 -12 -12 M50 32 q6 -10 12 -12" stroke="#5b4a3a" stroke-width="2" fill="none"/></svg>`
  },
  matahari: {
    nama: "Matahari",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#ffb300" stroke-width="5" stroke-linecap="round"><path d="M50 20 v-12"/><path d="M50 96 v-12"/><path d="M18 56 h-12"/><path d="M94 56 h-12"/><path d="M26 30 l-9 -9"/><path d="M74 30 l9 -9"/><path d="M26 82 l-9 9"/><path d="M74 82 l9 9"/></g><circle cx="50" cy="56" r="21" fill="#ffcf3f"/></svg>`
  },
  kucing: {
    nama: "Kucing",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M28 34 l-3 -19 20 9 z" fill="#ffab5e"/><path d="M72 34 l3 -19 -20 9 z" fill="#ffab5e"/><circle cx="50" cy="54" r="27" fill="#ffab5e"/><circle cx="40" cy="50" r="4.2" fill="#2b3550"/><circle cx="60" cy="50" r="4.2" fill="#2b3550"/><path d="M50 58 l-4 5 h8 z" fill="#ff7fa8"/><path d="M44 68 q6 5 12 0" stroke="#b06a2a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M24 56 h-10 M76 56 h10" stroke="#b06a2a" stroke-width="2.5" stroke-linecap="round"/></svg>`
  },
  gajah: {
    nama: "Gajah",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="26" cy="44" r="15" fill="#9aa8bd"/><circle cx="74" cy="44" r="15" fill="#9aa8bd"/><circle cx="50" cy="48" r="26" fill="#a9b6c9"/><path d="M50 58 q7 12 3 22 q-3 8 -11 5 q-7 -3 -4 -10" fill="#a9b6c9" stroke="#8f9db3" stroke-width="2"/><circle cx="40" cy="44" r="3.8" fill="#26323f"/><circle cx="60" cy="44" r="3.8" fill="#26323f"/></svg>`
  }
};

function gambar(id, kelas = "sedang") {
  const g = GAMBAR[id];
  if (!g) return "";
  return `<span class="gambar ${kelas}" role="img" aria-label="${g.nama}">${g.svg}</span>`;
}

/* ---------- Ingat Kartu ---------- */
const IKON_KARTU = Object.keys(GAMBAR);
/* Hadiah bintang mengikuti jumlah pasangan */
const HADIAH_KARTU = { 6: 5, 8: 7, 12: 10 };
let jumlahPasangan = 6;
let kartuTerbuka = [];
let jumlahCocok = 0;
let kunciKartu = false;

function kocok(daftar) {
  const hasil = daftar.slice();
  for (let i = hasil.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [hasil[i], hasil[j]] = [hasil[j], hasil[i]];
  }
  return hasil;
}

function gambarInfoKartu() {
  infoKartuEl.textContent = `Pasangan: ${jumlahCocok} dari ${jumlahPasangan}`;
}

function kartuBaru() {
  if (!papanKartuEl) return;
  papanKartuEl.innerHTML = "";
  kartuTerbuka = [];
  jumlahCocok = 0;
  kunciKartu = false;
  gambarInfoKartu();

  const pilihan = kocok(IKON_KARTU).slice(0, jumlahPasangan);
  kocok([...pilihan, ...pilihan]).forEach((ikon) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "kartu";
    b.textContent = "❓";
    b.dataset.ikon = ikon;
    b.dataset.gambar = gambar(ikon, "sedang");
    b.setAttribute("aria-label", "Kartu tertutup");
    b.addEventListener("click", () => bukaKartu(b));
    papanKartuEl.appendChild(b);
  });
}

function bukaKartu(kartu) {
  if (kunciKartu || kartu.classList.contains("buka") || kartu.classList.contains("cocok")) return;
  kartu.classList.add("buka");
  kartu.innerHTML = kartu.dataset.gambar;
  kartu.setAttribute("aria-label", `Kartu terbuka: ${GAMBAR[kartu.dataset.ikon]?.nama || "gambar"}`);
  bunyiKlik();
  kartuTerbuka.push(kartu);

  if (kartuTerbuka.length < 2) return;
  const [satu, dua] = kartuTerbuka;

  if (satu.dataset.ikon === dua.dataset.ikon) {
    satu.classList.add("cocok");
    dua.classList.add("cocok");
    kartuTerbuka = [];
    jumlahCocok += 1;
    gambarInfoKartu();
    if (jumlahCocok === jumlahPasangan) selesaiKartu();
    return;
  }

  kunciKartu = true;
  setTimeout(() => {
    satu.classList.remove("buka");
    dua.classList.remove("buka");
    satu.textContent = "❓";
    dua.textContent = "❓";
    satu.setAttribute("aria-label", "Kartu tertutup");
    dua.setAttribute("aria-label", "Kartu tertutup");
    kartuTerbuka = [];
    kunciKartu = false;
  }, 850);
}

function selesaiKartu() {
  const hadiah = HADIAH_KARTU[jumlahPasangan] || 5;
  const dapat = beriBintangGame(hadiah);
  pesanHadiahGame("Semua kartu cocok!", dapat, "");
}

document.querySelectorAll("#pilihTingkat [data-pasangan]").forEach((btn) => {
  btn.addEventListener("click", () => {
    jumlahPasangan = Number(btn.dataset.pasangan) || 6;
    document.querySelectorAll("#pilihTingkat [data-pasangan]").forEach((b) => {
      b.classList.toggle("aktif", b === btn);
    });
    kartuBaru();
    bunyiKlik();
    pesan(`Kartu ${jumlahPasangan} pasang siap!`);
  });
});

document.getElementById("btnUlangKartu").addEventListener("click", () => {
  kartuBaru();
  bunyiKlik();
  pesan("Kartu baru siap!");
});

/* ---------- Mesin kuis (dipakai Hitung Cepat, Tebak Huruf, Cari Warna) ---------- */
const TOTAL_SOAL = 8;

function buatKuis({ idSoal, idPilihan, idInfo, idTombol, idTingkat, buatSoal, teksAwal }) {
  const wadahSoal = document.getElementById(idSoal);
  const wadahPilihan = document.getElementById(idPilihan);
  const infoEl = document.getElementById(idInfo);
  const tombol = document.getElementById(idTombol);
  const tombolTingkat = idTingkat ? [...document.querySelectorAll(`#${idTingkat} [data-tingkat]`)] : [];
  let tingkat = "mudah";
  let nomor = 0;
  let benar = 0;
  let jalan = false;
  let kunci = false;
  let jeda = null;

  function tampilAwal() {
    wadahSoal.innerHTML = `<span class="kuis-kosong">${teksAwal}</span>`;
    wadahPilihan.innerHTML = "";
    infoEl.textContent = tingkat === "sulit" ? `Benar: 0 dari ${TOTAL_SOAL} · 2 bintang per soal` : `Benar: 0 dari ${TOTAL_SOAL}`;
  }

  function akhiri(tanpaHadiah) {
    jalan = false;
    kunci = false;
    clearTimeout(jeda);
    jeda = null;
    tombol.textContent = "▶️ Main Lagi";
    if (tanpaHadiah) {
      pesan("Permainan dihentikan.");
      return;
    }
    const dapat = beriBintangGame(benar * (tingkat === "sulit" ? 2 : 1));
    if (benar > 0) pesanHadiahGame(`Kamu benar ${benar} soal.`, dapat, "");
    else pesan("Belum ada jawaban benar. Coba lagi, ya!");
  }

  function soalBerikut() {
    if (!jalan) return;
    if (nomor >= TOTAL_SOAL) {
      akhiri(false);
      return;
    }
    nomor += 1;
    kunci = false;
    const s = buatSoal(tingkat);
    wadahSoal.innerHTML = s.soal;
    wadahPilihan.innerHTML = "";
    s.pilihan.forEach((p) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "kuis-pil";
      b.innerHTML = p.tampil;
      b.dataset.benar = p.benar ? "1" : "0";
      b.setAttribute("aria-label", p.label || String(p.tampil));
      b.addEventListener("click", () => jawab(b));
      wadahPilihan.appendChild(b);
    });
  }

  function jawab(pil) {
    if (!jalan || kunci) return;
    kunci = true;
    const tepat = pil.dataset.benar === "1";
    if (tepat) {
      benar += 1;
      pil.classList.add("benar");
      bunyiCeria();
    } else {
      pil.classList.add("salah");
      bunyiSalah();
    }
    [...wadahPilihan.children].forEach((b) => {
      b.disabled = true;
      if (b.dataset.benar === "1") b.classList.add("benar");
    });
    infoEl.textContent = `Benar: ${benar} dari ${TOTAL_SOAL}`;
    jeda = setTimeout(soalBerikut, tepat ? 750 : 1300);
  }

  tombolTingkat.forEach((b) => {
    b.addEventListener("click", () => {
      if (jalan) {
        pesan("Tekan Stop dulu, lalu ganti tingkat.");
        return;
      }
      tingkat = b.dataset.tingkat === "sulit" ? "sulit" : "mudah";
      tombolTingkat.forEach((x) => x.classList.toggle("aktif", x === b));
      bunyiKlik();
      tampilAwal();
    });
  });

  tombol.addEventListener("click", () => {
    if (jalan) {
      akhiri(true);
      tampilAwal();
      return;
    }
    jalan = true;
    nomor = 0;
    benar = 0;
    kunci = false;
    tombol.textContent = "⏸ Stop";
    infoEl.textContent = tingkat === "sulit" ? `Benar: 0 dari ${TOTAL_SOAL} · 2 bintang per soal` : `Benar: 0 dari ${TOTAL_SOAL}`;
    soalBerikut();
  });

  tampilAwal();
}

/* Hitung Cepat: hitung jumlah gambar lalu pilih angkanya */
const ID_HITUNG = ["apel", "pisang", "bola", "bunga", "kue", "mobil", "bintang", "ikan", "katak", "balon"];

function soalHitung(tingkat) {
  const sulit = tingkat === "sulit";
  const id = ID_HITUNG[Math.floor(Math.random() * ID_HITUNG.length)];
  const nama = GAMBAR[id].nama;
  const jumlah = sulit ? 8 + Math.floor(Math.random() * 13) : 1 + Math.floor(Math.random() * 10);
  const maks = sulit ? 20 : 10;

  const lain = [];
  for (let n = 1; n <= maks; n++) if (n !== jumlah) lain.push(n);
  lain.sort((a, b) => Math.abs(a - jumlah) - Math.abs(b - jumlah) || a - b);
  const angka = kocok([jumlah, ...(sulit ? lain.slice(0, 5) : kocok(lain).slice(0, 3))]);

  const deret = Array.from({ length: jumlah }, () => gambar(id, "kecil")).join("");
  return {
    soal:
      `<span class="kuis-tanya">Ada berapa ${nama.toLowerCase()}?</span>` +
      `<span class="kuis-deret">${deret}</span>`,
    pilihan: angka.map((n) => ({ tampil: String(n), benar: n === jumlah, label: `Jawaban ${n}` }))
  };
}

/* Tebak Huruf: huruf pertama dari nama gambar */
const HURUF_ITEM = [
  { id: "apel", huruf: "A" },
  { id: "anggur", huruf: "A" },
  { id: "balon", huruf: "B" },
  { id: "bola", huruf: "B" },
  { id: "bunga", huruf: "B" },
  { id: "bintang", huruf: "B" },
  { id: "gajah", huruf: "G" },
  { id: "ikan", huruf: "I" },
  { id: "katak", huruf: "K" },
  { id: "kue", huruf: "K" },
  { id: "kucing", huruf: "K" },
  { id: "kupu", huruf: "K" },
  { id: "mobil", huruf: "M" },
  { id: "matahari", huruf: "M" },
  { id: "pisang", huruf: "P" },
  { id: "rumah", huruf: "R" },
  { id: "semangka", huruf: "S" },
  { id: "wortel", huruf: "W" }
];
const SEMUA_HURUF = "ABCDEFGHIJKLMNOPRSTUWY".split("");

function soalHuruf(tingkat) {
  const sulit = tingkat === "sulit";
  const item = HURUF_ITEM[Math.floor(Math.random() * HURUF_ITEM.length)];
  const nama = GAMBAR[item.id].nama;
  const pilihan = [item.huruf];
  const cadangan = kocok(SEMUA_HURUF.filter((h) => h !== item.huruf));
  const butuh = sulit ? 5 : 3;
  for (let i = 0; i < butuh; i++) pilihan.push(cadangan[i]);
  return {
    soal:
      `<span class="kuis-tanya">Huruf pertama dari gambar ini?</span>` +
      `<span class="kuis-gambar">${gambar(item.id, "besar")}</span>` +
      (sulit ? "" : `<span class="kuis-tanya">${nama}</span>`),
    pilihan: kocok(pilihan).map((h) => ({ tampil: h, benar: h === item.huruf, label: `Huruf ${h}` }))
  };
}

/* Cari Warna: ketuk benda dengan warna yang diminta */
const WARNA_BENDA = [
  { warna: "merah", hex: "#e53935", benda: ["apel", "mobil"] },
  { warna: "kuning", hex: "#e0a800", benda: ["pisang", "bintang", "matahari"] },
  { warna: "hijau", hex: "#2e9e5b", benda: ["katak"] },
  { warna: "biru", hex: "#3d8ad6", benda: ["balon", "ikan"] },
  { warna: "ungu", hex: "#8a4fd8", benda: ["anggur", "kupu"] },
  { warna: "oranye", hex: "#ff9f30", benda: ["wortel", "kucing"] },
  { warna: "pink", hex: "#d64b7a", benda: ["bunga", "kue"] }
];

function soalWarna(tingkat) {
  const sulit = tingkat === "sulit";
  const dasar = ["merah", "kuning", "hijau", "biru", "ungu"];
  const daftar = sulit ? WARNA_BENDA : WARNA_BENDA.filter((w) => dasar.includes(w.warna));
  const acak = kocok(daftar);
  const target = acak[0];
  const lain = acak.slice(1);
  const pilihBenda = (w) => w.benda[Math.floor(Math.random() * w.benda.length)];

  const pilihan = [{ id: pilihBenda(target), benar: true }];
  lain.slice(0, sulit ? 5 : 3).forEach((w) => {
    pilihan.push({ id: pilihBenda(w), benar: false });
  });

  return {
    soal:
      `<span class="kuis-tanya">Ketuk benda berwarna ` +
      `<span style="color:${target.hex}">${target.warna}</span>!</span>`,
    pilihan: kocok(pilihan).map((p) => ({
      tampil: gambar(p.id, "sedang"),
      benar: p.benar,
      label: `${p.benar ? "Benar" : "Bukan"} ${GAMBAR[p.id].nama}`
    }))
  };
}

buatKuis({
  idSoal: "soalHitung",
  idPilihan: "pilihHitung",
  idInfo: "infoHitung",
  idTombol: "tombolHitung",
  idTingkat: "tingkatHitung",
  buatSoal: soalHitung,
  teksAwal: "Ketuk ▶️ Mulai untuk berhitung"
});

buatKuis({
  idSoal: "soalHuruf",
  idPilihan: "pilihHuruf",
  idInfo: "infoHuruf",
  idTombol: "tombolHuruf",
  idTingkat: "tingkatHuruf",
  buatSoal: soalHuruf,
  teksAwal: "Ketuk ▶️ Mulai untuk menebak huruf"
});

buatKuis({
  idSoal: "soalWarna",
  idPilihan: "pilihWarna",
  idInfo: "infoWarna",
  idTombol: "tombolWarna",
  idTingkat: "tingkatWarna",
  buatSoal: soalWarna,
  teksAwal: "Ketuk ▶️ Mulai untuk mencari warna"
});

function siapkanBermain() {
  cekMainBaru();
  if (bintangMainEl) bintangMainEl.textContent = state.bintang;
  if (papanKartuEl && !papanKartuEl.children.length) kartuBaru();
  if (papanKartuEl) gambarInfoKartu();
}

/* ==========================================================
   Navigasi dan mulai
   ========================================================== */
document.querySelectorAll("[data-go]").forEach((btn) => {
  btn.addEventListener("click", () => {
    bunyiKlik();
    pindahLayar(btn.dataset.go);
  });
});

cekHariBaru();
gambarBeranda();
