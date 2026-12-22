/* ==========================================================
   Media Pembelajaran Bahasa Indonesia - PAUD
   Isi: data huruf, suku kata, kata, dan kuis bersuara.
   ========================================================== */

/* ---------- Data huruf A - Z ---------- */
const HURUF = [
  { h: "A", kata: "Apel", emoji: "🍎" },
  { h: "B", kata: "Bola", emoji: "⚽" },
  { h: "C", kata: "Cabai", emoji: "🌶️" },
  { h: "D", kata: "Domba", emoji: "🐑" },
  { h: "E", kata: "Es Krim", emoji: "🍦" },
  { h: "F", kata: "Foto", emoji: "📷" },
  { h: "G", kata: "Gajah", emoji: "🐘" },
  { h: "H", kata: "Harimau", emoji: "🐯" },
  { h: "I", kata: "Ikan", emoji: "🐟" },
  { h: "J", kata: "Jeruk", emoji: "🍊" },
  { h: "K", kata: "Kucing", emoji: "🐱" },
  { h: "L", kata: "Lampu", emoji: "💡" },
  { h: "M", kata: "Matahari", emoji: "☀️" },
  { h: "N", kata: "Nanas", emoji: "🍍" },
  { h: "O", kata: "Obat", emoji: "💊" },
  { h: "P", kata: "Pisang", emoji: "🍌" },
  { h: "Q", kata: "Quran", emoji: "📖" },
  { h: "R", kata: "Roti", emoji: "🍞" },
  { h: "S", kata: "Sapi", emoji: "🐄" },
  { h: "T", kata: "Topi", emoji: "👒" },
  { h: "U", kata: "Ular", emoji: "🐍" },
  { h: "V", kata: "Vas Bunga", emoji: "🏺" },
  { h: "W", kata: "Wortel", emoji: "🥕" },
  { h: "X", kata: "Xilofon", emoji: "🎼" },
  { h: "Y", kata: "Yoyo", emoji: "🪀" },
  { h: "Z", kata: "Zebra", emoji: "🦓" }
];

/* ---------- Data suku kata ---------- */
const KONSONAN = ["b", "c", "d", "g", "h", "j", "k", "l", "m", "n", "p", "r", "s", "t"];
const VOKAL = ["a", "i", "u", "e", "o"];

/* ---------- Data kata dua suku kata ---------- */
const KATA = [
  { kata: "baca", suku: ["ba", "ca"], emoji: "📖" },
  { kata: "bola", suku: ["bo", "la"], emoji: "⚽" },
  { kata: "buku", suku: ["bu", "ku"], emoji: "📚" },
  { kata: "sapi", suku: ["sa", "pi"], emoji: "🐄" },
  { kata: "kuda", suku: ["ku", "da"], emoji: "🐴" },
  { kata: "mata", suku: ["ma", "ta"], emoji: "👁️" },
  { kata: "kaki", suku: ["ka", "ki"], emoji: "🦶" },
  { kata: "roti", suku: ["ro", "ti"], emoji: "🍞" },
  { kata: "meja", suku: ["me", "ja"], emoji: "🪑" },
  { kata: "topi", suku: ["to", "pi"], emoji: "👒" },
  { kata: "nasi", suku: ["na", "si"], emoji: "🍚" },
  { kata: "gigi", suku: ["gi", "gi"], emoji: "🦷" }
];

/* ---------- Data untuk kuis (audio lalu pilih gambar) ---------- */
const KUIS_BANK = KATA.concat([
  { kata: "gajah", suku: ["ga", "jah"], emoji: "🐘" },
  { kata: "ikan", suku: ["i", "kan"], emoji: "🐟" },
  { kata: "pisang", suku: ["pi", "sang"], emoji: "🍌" },
  { kata: "kucing", suku: ["ku", "cing"], emoji: "🐱" }
]);

/* ---------- Bank kata tambahan untuk kuis sulit ---------- */
const KUIS_SULIT_BANK = KUIS_BANK.concat([
  { kata: "kelinci", suku: ["ke", "lin", "ci"], emoji: "🐰" },
  { kata: "bebek", suku: ["be", "bek"], emoji: "🦆" },
  { kata: "jerapah", suku: ["je", "ra", "pah"], emoji: "🦒" },
  { kata: "semut", suku: ["se", "mut"], emoji: "🐜" },
  { kata: "kupu-kupu", suku: ["ku", "pu", "ku", "pu"], emoji: "🦋" },
  { kata: "sepatu", suku: ["se", "pa", "tu"], emoji: "👟" },
  { kata: "payung", suku: ["pa", "yung"], emoji: "☂️" },
  { kata: "bintang", suku: ["bin", "tang"], emoji: "⭐" },
  { kata: "sepeda", suku: ["se", "pe", "da"], emoji: "🚲" },
  { kata: "harimau", suku: ["ha", "ri", "mau"], emoji: "🐯" },
  { kata: "bendera", suku: ["ben", "de", "ra"], emoji: "🚩" },
  { kata: "pelangi", suku: ["pe", "la", "ngi"], emoji: "🌈" }
]);

/* ==========================================================
   Penyimpanan sederhana (suara, huruf yang sudah dibuka, rekor)
   ========================================================== */
const simpanan = {
  baca(kunci, cadangan) {
    try {
      const isi = localStorage.getItem(kunci);
      return isi === null ? cadangan : JSON.parse(isi);
    } catch (e) {
      return cadangan;
    }
  },
  tulis(kunci, nilai) {
    try {
      localStorage.setItem(kunci, JSON.stringify(nilai));
    } catch (e) {
      /* penyimpanan tidak tersedia, abaikan */
    }
  }
};

/* ==========================================================
   Suara (Text to Speech Bahasa Indonesia)
   ========================================================== */
let suaraNyala = simpanan.baca("paud_suara", true) !== false;
let voiceIndo = null;

function pilihSuara() {
  if (!("speechSynthesis" in window)) return;
  const daftar = window.speechSynthesis.getVoices();
  voiceIndo =
    daftar.find((v) => v.lang && v.lang.toLowerCase().startsWith("id")) ||
    daftar.find((v) => /indones/i.test(v.name)) ||
    null;
}

if ("speechSynthesis" in window) {
  pilihSuara();
  window.speechSynthesis.onvoiceschanged = pilihSuara;
}

function ucapkan(teks, lambat = false) {
  if (!suaraNyala || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();

  const u = new SpeechSynthesisUtterance(teks);
  u.lang = "id-ID";
  if (voiceIndo) u.voice = voiceIndo;
  u.rate = lambat ? 0.7 : 0.9;
  u.pitch = 1.1;
  window.speechSynthesis.speak(u);
}

/* ==========================================================
   Perpindahan layar
   ========================================================== */
function pindahLayar(nama) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  const tujuan = document.getElementById(nama);
  if (tujuan) tujuan.classList.add("active");
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });

  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  if (nama === "kuis") mulaiKuis();
  if (nama === "cerita") bukaDaftarCerita();
}

document.querySelectorAll("[data-go]").forEach((btn) => {
  btn.addEventListener("click", () => pindahLayar(btn.dataset.go));
});

/* Tombol suara */
const tombolSuara = document.getElementById("soundToggle");

function gambarTombolSuara() {
  tombolSuara.setAttribute("aria-pressed", String(suaraNyala));
  tombolSuara.textContent = suaraNyala ? "🔊 Suara: Nyala" : "🔇 Suara: Mati";
}
gambarTombolSuara();

tombolSuara.addEventListener("click", () => {
  suaraNyala = !suaraNyala;
  simpanan.tulis("paud_suara", suaraNyala);
  gambarTombolSuara();
  if (!suaraNyala && "speechSynthesis" in window) window.speechSynthesis.cancel();
});

/* ==========================================================
   Layar Huruf
   ========================================================== */
const letterGrid = document.getElementById("letterGrid");
const letterCard = document.getElementById("letterCard");
const letterBig = document.getElementById("letterBig");
const letterEmoji = document.getElementById("letterEmoji");
const letterWord = document.getElementById("letterWord");
const btnSpeakLetter = document.getElementById("btnSpeakLetter");

let hurufAktif = HURUF[0];
const tombolHuruf = new Map();
let hurufDibuka = simpanan.baca("paud_huruf", []);
if (!Array.isArray(hurufDibuka)) hurufDibuka = [];
const letterProgress = document.getElementById("letterProgress");

HURUF.forEach((item) => {
  const b = document.createElement("button");
  b.className = "letter-btn";
  b.type = "button";
  b.textContent = item.h;
  b.setAttribute("aria-label", `Huruf ${item.h}, contoh ${item.kata}`);
  b.addEventListener("click", () => tampilkanHuruf(item, b));
  letterGrid.appendChild(b);
  tombolHuruf.set(item.h, b);
});

function perbaruiHuruf() {
  tombolHuruf.forEach((tombol, huruf) => {
    tombol.classList.toggle("done", hurufDibuka.includes(huruf));
  });
  if (letterProgress) {
    letterProgress.textContent = `${hurufDibuka.length} / ${HURUF.length}`;
  }
}

perbaruiHuruf();

function tampilkanHuruf(item, tombol) {
  hurufAktif = item;
  document.querySelectorAll(".letter-btn").forEach((b) => b.classList.remove("chosen"));
  if (tombol) tombol.classList.add("chosen");

  if (!hurufDibuka.includes(item.h)) {
    hurufDibuka.push(item.h);
    simpanan.tulis("paud_huruf", hurufDibuka);
    perbaruiHuruf();
  }

  letterBig.textContent = item.h;
  letterEmoji.textContent = item.emoji;
  letterWord.textContent = item.kata;
  letterCard.hidden = false;
  letterCard.scrollIntoView({ behavior: "smooth", block: "nearest" });

  ucapkan(`${item.h}, ${item.kata}`);
}

btnSpeakLetter.addEventListener("click", () => {
  ucapkan(`${hurufAktif.h}, ${hurufAktif.kata}`, true);
});

/* ==========================================================
   Layar Suku Kata
   ========================================================== */
const syllableTable = document.getElementById("syllableTable");
const wordGrid = document.getElementById("wordGrid");

/* Baris pertama: huruf vokal */
const barisVokal = document.createElement("div");
barisVokal.className = "syllable-row";
VOKAL.forEach((v) => {
  const tombol = document.createElement("button");
  tombol.className = "syllable-btn";
  tombol.type = "button";
  tombol.textContent = v;
  tombol.setAttribute("aria-label", `Suku kata ${v}`);
  tombol.addEventListener("click", () => ucapkan(v));
  barisVokal.appendChild(tombol);
});
syllableTable.appendChild(barisVokal);

/* Baris konsonan + vokal */
KONSONAN.forEach((k) => {
  const baris = document.createElement("div");
  baris.className = "syllable-row";

  VOKAL.forEach((v) => {
    const suku = k + v;
    const tombol = document.createElement("button");
    tombol.className = "syllable-btn";
    tombol.type = "button";
    tombol.textContent = suku;
    tombol.setAttribute("aria-label", `Suku kata ${suku}`);
    tombol.addEventListener("click", () => ucapkan(suku, true));
    baris.appendChild(tombol);
  });

  syllableTable.appendChild(baris);
});

/* Kartu kata */
KATA.forEach((item) => {
  const b = document.createElement("button");
  b.className = "word-btn";
  b.type = "button";
  b.setAttribute("aria-label", `Baca kata ${item.kata}`);
  b.innerHTML = `
    <span class="word-emoji" aria-hidden="true">${item.emoji}</span>
    <span class="word-text">${item.kata}</span>
    <span class="word-split">${item.suku.join(" - ")}</span>
  `;
  b.addEventListener("click", () => ucapkan(item.kata, true));
  wordGrid.appendChild(b);
});

/* ==========================================================
   Layar Kuis
   ========================================================== */
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
const quizResult = document.getElementById("quizResult");
const resultText = document.getElementById("resultText");
const scoreEl = document.getElementById("score");
const btnReplay = document.getElementById("btnReplay");
const btnAgain = document.getElementById("btnAgain");
const quizInstruction = document.getElementById("quizInstruction");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const resultStars = document.getElementById("resultStars");
const soalKata = document.getElementById("soalKata");
const levelSwitch = document.getElementById("levelSwitch");

/* Bintang kecil yang terbang dari tombol jawaban */
function hujanBintang(tombol) {
  const kotak = tombol.getBoundingClientRect();
  for (let i = 0; i < 6; i++) {
    const bintang = document.createElement("span");
    bintang.className = "bintang-terbang";
    bintang.textContent = "⭐";
    bintang.style.left = `${kotak.left + kotak.width / 2 - 16 + (Math.random() - 0.5) * 60}px`;
    bintang.style.top = `${kotak.top + kotak.height / 2 - 16}px`;
    bintang.style.animationDelay = `${i * 0.06}s`;
    document.body.appendChild(bintang);
    setTimeout(() => bintang.remove(), 1400);
  }
}

const JUMLAH_SOAL = 6;
const JUMLAH_SOAL_SULIT = 8;
let levelKuis = "mudah";
let soal = [];
let nomorSoal = 0;
let nilai = 0;
let terkunci = false;
let kataSekarang = null;

function acak(arr) {
  return arr
    .map((v) => ({ v, r: Math.random() }))
    .sort((a, b) => a.r - b.r)
    .map((o) => o.v);
}

/* Susun soal sesuai tingkat: mudah (6 soal) atau sulit (8 soal campuran) */
function buatSoalKuis() {
  if (levelKuis === "sulit") {
    const bank = acak(KUIS_SULIT_BANK);
    const dengar = bank.slice(0, 3).map((k) => ({ tipe: "dengar", kata: k.kata, suku: k.suku, emoji: k.emoji }));
    const baca = bank.slice(3, 6).map((k) => ({ tipe: "baca", kata: k.kata, suku: k.suku, emoji: k.emoji }));
    const huruf = acak(HURUF.filter((h) => h.kata.length >= 4))
      .slice(0, 2)
      .map((h) => ({ tipe: "huruf", huruf: h.h, kata: h.kata, emoji: h.emoji }));
    return acak(dengar.concat(baca, huruf));
  }
  return acak(KUIS_BANK)
    .slice(0, JUMLAH_SOAL)
    .map((k) => ({ tipe: "dengar", kata: k.kata, suku: k.suku, emoji: k.emoji }));
}

function mulaiKuis() {
  soal = buatSoalKuis();
  nomorSoal = 0;
  nilai = 0;
  terkunci = false;
  scoreEl.textContent = "⭐ 0";
  if (progressFill) progressFill.style.width = "0%";
  quizResult.hidden = true;
  quizOptions.hidden = false;
  quizInstruction.hidden = false;
  btnReplay.hidden = false;
  if (soalKata) {
    soalKata.hidden = true;
    soalKata.innerHTML = "";
  }
  tampilkanSoal();
}

function tampilkanSoal() {
  if (nomorSoal >= soal.length) {
    selesaiKuis();
    return;
  }

  kataSekarang = soal[nomorSoal];
  quizFeedback.textContent = "";
  quizFeedback.classList.remove("bad");
  terkunci = false;

  if (progressText) progressText.textContent = `Soal ${nomorSoal + 1} dari ${soal.length}`;
  if (progressFill) progressFill.style.width = `${(nomorSoal / soal.length) * 100}%`;

  const tipe = kataSekarang.tipe;

  /* Petunjuk dan kata yang ditampilkan */
  if (tipe === "baca") {
    quizInstruction.textContent = "Baca kata ini, lalu pilih gambarnya.";
    if (soalKata) {
      soalKata.hidden = false;
      soalKata.className = "soal-kata";
      soalKata.textContent = kataSekarang.kata;
    }
  } else if (tipe === "huruf") {
    quizInstruction.textContent = "Pilih huruf pertama kata ini.";
    if (soalKata) {
      soalKata.hidden = false;
      soalKata.className = "soal-kata soal-huruf";
      soalKata.innerHTML = `<span class="soal-emoji" aria-hidden="true">${kataSekarang.emoji}</span>
        <span class="soal-blank" aria-label="huruf pertama">?</span>
        <span class="soal-sisa">${kataSekarang.kata.slice(1).toLowerCase()}</span>`;
    }
  } else {
    quizInstruction.textContent =
      levelKuis === "sulit" ? "Dengarkan baik-baik, lalu pilih gambarnya." : "Dengarkan kata, lalu pilih gambarnya.";
    if (soalKata) {
      soalKata.hidden = true;
      soalKata.innerHTML = "";
    }
  }

  /* Tombol dengar lagi hanya untuk soal dengar */
  btnReplay.hidden = tipe !== "dengar";

  /* Pilihan jawaban */
  let pilihan = [];
  if (tipe === "huruf") {
    const salah = acak(HURUF.filter((h) => h.h !== kataSekarang.huruf)).slice(0, 2);
    pilihan = acak([
      { teks: kataSekarang.huruf, aria: kataSekarang.huruf, benar: true, huruf: true },
      ...salah.map((h) => ({ teks: h.h, aria: h.h, benar: false, huruf: true }))
    ]);
    quizOptions.className = "quiz-options opsi-huruf";
  } else {
    /* Mudah: 1 benar + 2 pengecoh. Sulit: 1 benar + 3 pengecoh */
    const bank = levelKuis === "sulit" ? KUIS_SULIT_BANK : KUIS_BANK;
    const jumlahPengecoh = levelKuis === "sulit" ? 3 : 2;
    const pengecoh = acak(bank.filter((k) => k.emoji !== kataSekarang.emoji && k.kata !== kataSekarang.kata)).slice(
      0,
      jumlahPengecoh
    );
    pilihan = acak([
      { teks: kataSekarang.emoji, aria: kataSekarang.kata, benar: true, huruf: false },
      ...pengecoh.map((k) => ({ teks: k.emoji, aria: k.kata, benar: false, huruf: false }))
    ]);
    quizOptions.className = levelKuis === "sulit" ? "quiz-options opsi-4" : "quiz-options";
  }

  quizOptions.innerHTML = "";
  pilihan.forEach((item) => {
    const b = document.createElement("button");
    b.className = item.huruf ? "option-btn option-huruf" : "option-btn";
    b.type = "button";
    b.textContent = item.teks;
    b.setAttribute("aria-label", item.aria);
    b.addEventListener("click", () => jawab(b, item));
    quizOptions.appendChild(b);
  });

  /* Suara sesuai jenis soal */
  if (tipe === "dengar") setTimeout(() => ucapkan(kataSekarang.kata, true), 350);
  else if (tipe === "baca") setTimeout(() => ucapkan("Baca kata ini", true), 350);
  else setTimeout(() => ucapkan("Pilih huruf pertama", true), 350);
}

function jawab(tombol, item) {
  if (terkunci) return;

  if (item.benar) {
    terkunci = true;
    tombol.classList.add("correct");
    hujanBintang(tombol);
    nilai += 1;
    scoreEl.textContent = `⭐ ${nilai}`;
    quizFeedback.classList.remove("bad");
    quizFeedback.textContent = "Hebat! Benar 🎉";
    ucapkan("Hebat! Benar");
    setTimeout(() => {
      nomorSoal += 1;
      tampilkanSoal();
    }, 1400);
  } else {
    tombol.classList.add("wrong");
    quizFeedback.classList.add("bad");
    quizFeedback.textContent = "Belum tepat. Coba lagi, ya!";
    ucapkan("Coba lagi", true);
    setTimeout(() => {
      tombol.classList.remove("wrong");
      quizFeedback.textContent = "";
      if (kataSekarang.tipe === "dengar") ucapkan(kataSekarang.kata, true);
    }, 900);
  }
}

function selesaiKuis() {
  quizOptions.hidden = true;
  quizInstruction.hidden = true;
  btnReplay.hidden = true;
  if (soalKata) {
    soalKata.hidden = true;
    soalKata.innerHTML = "";
  }
  quizFeedback.textContent = "";
  quizResult.hidden = false;

  if (progressFill) progressFill.style.width = "100%";
  if (progressText) progressText.textContent = "Selesai";

  /* Simpan rekor tiap tingkat bila nilai lebih tinggi */
  const kunciRekor = levelKuis === "sulit" ? "paud_rekor_sulit" : "paud_rekor";
  const rekorLama = Number(simpanan.baca(kunciRekor, 0)) || 0;
  if (nilai > rekorLama) simpanan.tulis(kunciRekor, nilai);
  tampilkanRekor();

  /* Jumlah bintang sesuai jumlah jawaban benar */
  if (resultStars) {
    const jumlahBintang = soal.length ? Math.max(1, Math.round((nilai / soal.length) * 5)) : 0;
    resultStars.textContent = "⭐".repeat(jumlahBintang) + "☆".repeat(5 - jumlahBintang);
  }

  if (nilai === soal.length) {
    resultText.textContent = `Kamu benar semua, ${nilai} dari ${soal.length}. Bintang lima untukmu!`;
    ucapkan("Hebat sekali! Kamu benar semua.", true);
  } else {
    resultText.textContent = `Kamu benar ${nilai} dari ${soal.length}. Ayo coba lagi!`;
    ucapkan(`Kamu benar ${nilai} dari ${soal.length}. Ayo coba lagi.`, true);
  }
}

btnReplay.addEventListener("click", () => {
  if (kataSekarang) ucapkan(kataSekarang.kata, true);
});

btnAgain.addEventListener("click", mulaiKuis);

/* Tombol pilih tingkat Mudah / Sulit */
if (levelSwitch) {
  levelSwitch.querySelectorAll(".level-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      levelKuis = btn.dataset.level === "sulit" ? "sulit" : "mudah";
      levelSwitch.querySelectorAll(".level-btn").forEach((b) => {
        const aktif = b === btn;
        b.classList.toggle("active", aktif);
        b.setAttribute("aria-pressed", String(aktif));
      });
      mulaiKuis();
    });
  });
}

/* ==========================================================
   Buku cerita dongeng Indonesia
   ========================================================== */
const CERITA = [
  {
    judul: "Kancil dan Buaya",
    emoji: "🐊",
    halaman: [
      { e: "🦌", t: "Kancil ingin menyeberang sungai. Di sungai banyak buaya." },
      { e: "🐊", t: "Kancil memanggil buaya. Ayo berbaris, aku mau menghitung kalian." },
      { e: "🐊🦌", t: "Buaya berbaris panjang. Kancil melompat dari punggung ke punggung." },
      { e: "🏞️", t: "Kancil sampai di seberang. Terima kasih, Buaya!" },
      { e: "😊", t: "Kancil pintar dan berani. Selesai." }
    ]
  },
  {
    judul: "Timun Mas",
    emoji: "🥒",
    halaman: [
      { e: "👵", t: "Ibu ingin punya anak. Ia menanam biji timun di kebun." },
      { e: "🥒", t: "Dari buah timun keluarlah bayi perempuan. Namanya Timun Mas." },
      { e: "👹", t: "Raksasa ingin membawa Timun Mas. Ibu memberi bekal untuknya." },
      { e: "🧂", t: "Timun Mas menabur garam dan cabai. Tiba-tiba ada hutan dan lautan." },
      { e: "🏡", t: "Raksasa kalah. Timun Mas hidup bahagia dengan ibunya." }
    ]
  },
  {
    judul: "Bawang Merah dan Bawang Putih",
    emoji: "🧅",
    halaman: [
      { e: "🧅", t: "Bawang Putih rajin. Bawang Merah suka marah." },
      { e: "🧺", t: "Bawang Putih mencuci baju di sungai setiap hari." },
      { e: "🐟", t: "Ikan kecil membantu Bawang Putih. Ia menemukan hadiah." },
      { e: "👵", t: "Bawang Merah iri. Ia meniru, tetapi tidak sabar." },
      { e: "💛", t: "Bawang Putih sabar dan baik hati. Ia hidup bahagia." }
    ]
  },
  {
    judul: "Malin Kundang",
    emoji: "⛵",
    halaman: [
      { e: "👦", t: "Malin Kundang tinggal dengan ibunya. Mereka hidup sederhana." },
      { e: "⛵", t: "Malin pergi ke negeri jauh. Ia bekerja dan menjadi kaya." },
      { e: "👩", t: "Malin pulang. Ia tidak mau mengakui ibunya." },
      { e: "🌩️", t: "Ibu sedih dan berdoa. Badai besar datang." },
      { e: "🪨", t: "Malin berubah menjadi batu. Anak harus sayang pada ibu." }
    ]
  },
  {
    judul: "Keong Mas",
    emoji: "🐚",
    halaman: [
      { e: "🐚", t: "Seorang nenek menemukan keong emas di sungai. Keong itu ajaib." },
      { e: "👸", t: "Ternyata keong itu seorang putri yang baik hati. Namanya Candra Kirana." },
      { e: "🧵", t: "Putri memasak dan menjahit untuk sang nenek. Nenek sangat senang." },
      { e: "🐟", t: "Raksasa jahat ingin menangkapnya. Ikan ajaib datang menolong." },
      { e: "👑", t: "Putri kembali ke istana. Ia hidup bahagia selamanya." }
    ]
  },
  {
    judul: "Danau Toba",
    emoji: "🐟",
    halaman: [
      { e: "🎣", t: "Ikan besar tertangkap oleh seorang petani. Ikan itu bisa berbicara." },
      { e: "🙏", t: "Ikan itu minta dilepas. Petani melepasnya dengan ikhlas." },
      { e: "🐟", t: "Ikan memberi hadiah. Petani menjadi kaya." },
      { e: "😠", t: "Anak petani makan ikan itu. Petani lupa janjinya." },
      { e: "🌊", t: "Hujan turun sangat lebat. Terbentuklah Danau Toba. Anak harus menepati janji." }
    ]
  },
  {
    judul: "Sangkuriang",
    emoji: "🌋",
    halaman: [
      { e: "🏹", t: "Sangkuriang suka berburu di hutan bersama anjingnya." },
      { e: "👩", t: "Ia bertemu seorang ibu yang cantik. Ibu itu ibunya sendiri." },
      { e: "⛵", t: "Ibunya minta dibuatkan danau dan perahu dalam satu malam." },
      { e: "🌅", t: "Sangkuriang belum selesai. Fajar sudah datang." },
      { e: "🌋", t: "Ia sangat sedih dan menendang perahu. Perahu itu menjadi Gunung Tangkuban Perahu." }
    ]
  },
  {
    judul: "Kancil dan Kura-kura",
    emoji: "🐢",
    halaman: [
      { e: "🐢", t: "Kura-kura berjalan pelan. Kancil menertawakan kura-kura." },
      { e: "🏁", t: "Mereka berlomba lari. Kancil lari sangat cepat." },
      { e: "😴", t: "Kancil yakin menang. Ia tidur di bawah pohon." },
      { e: "🚶", t: "Kura-kura terus melangkah. Ia tidak pernah berhenti." },
      { e: "🏆", t: "Kura-kura menang. Jangan sombong, ya." }
    ]
  },
  {
    judul: "Roro Jonggrang",
    emoji: "🛕",
    halaman: [
      { e: "👸", t: "Roro Jonggrang cantik dan baik. Banyak raja ingin menikahinya." },
      { e: "🏰", t: "Bandung Bondowoso minta Roro Jonggrang jadi istrinya." },
      { e: "🛕", t: "Roro Jonggrang minta dibuatkan seribu candi dalam satu malam." },
      { e: "🐓", t: "Warga membangunkan ayam. Ayam berkokok, fajar pun datang." },
      { e: "🙏", t: "Roro Jonggrang berubah menjadi patung. Cerita ini dari Jawa Tengah." }
    ]
  },
  {
    judul: "Lutung Kasarung",
    emoji: "🐒",
    halaman: [
      { e: "👸", t: "Purbasari dicintai rakyat. Kakaknya iri dan mengusirnya ke hutan." },
      { e: "🐒", t: "Di hutan Purbasari berteman dengan lutung yang baik." },
      { e: "🌸", t: "Lutung membuat taman bunga indah untuk Purbasari." },
      { e: "✨", t: "Lutung berubah menjadi pemuda tampan. Ia seorang dewa." },
      { e: "👑", t: "Purbasari kembali ke istana. Ia menjadi ratu yang adil." }
    ]
  }
];

const storyList = document.getElementById("storyList");
const storyHint = document.getElementById("storyHint");
const storyReader = document.getElementById("storyReader");
const storyName = document.getElementById("storyName");
const storyEmoji = document.getElementById("storyEmoji");
const storyTextEl = document.getElementById("storyText");
const storyPage = document.getElementById("storyPage");
const btnStorySpeak = document.getElementById("btnStorySpeak");
const btnStoryNext = document.getElementById("btnStoryNext");
const btnStoryClose = document.getElementById("btnStoryClose");

let ceritaAktif = null;
let halamanAktif = 0;
let ceritaDibaca = simpanan.baca("paud_cerita", []);
if (!Array.isArray(ceritaDibaca)) ceritaDibaca = [];

function gambarDaftarCerita() {
  storyList.innerHTML = "";
  CERITA.forEach((cerita, i) => {
    const b = document.createElement("button");
    b.className = "story-btn";
    b.type = "button";
    if (ceritaDibaca.includes(cerita.judul)) b.classList.add("done");
    b.setAttribute("aria-label", `Baca cerita ${cerita.judul}`);
    b.innerHTML = `
      <span class="story-card-emoji" aria-hidden="true">${cerita.emoji}</span>
      <span>
        <span class="story-card-title">${cerita.judul}</span>
        <span class="story-card-sub">${cerita.halaman.length} halaman</span>
      </span>
    `;
    b.addEventListener("click", () => mulaiCerita(i));
    storyList.appendChild(b);
  });
  const storyCount = document.getElementById("storyCount");
  if (storyCount) storyCount.textContent = `${ceritaDibaca.length} / ${CERITA.length}`;
}

gambarDaftarCerita();

function tampilHalaman() {
  const halaman = ceritaAktif.halaman[halamanAktif];
  const terakhir = halamanAktif === ceritaAktif.halaman.length - 1;

  storyName.textContent = ceritaAktif.judul;
  storyEmoji.textContent = halaman.e;
  storyTextEl.textContent = halaman.t;
  storyPage.textContent = `Halaman ${halamanAktif + 1} dari ${ceritaAktif.halaman.length}`;
  btnStoryNext.textContent = terakhir ? "Selesai 🎉" : "Lanjut ▶";

  setTimeout(() => ucapkan(halaman.t, true), 300);
}

function mulaiCerita(index) {
  ceritaAktif = CERITA[index];
  halamanAktif = 0;
  storyHint.hidden = true;
  storyList.hidden = true;
  storyReader.hidden = false;
  tampilHalaman();
  storyReader.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function bukaDaftarCerita() {
  ceritaAktif = null;
  storyHint.hidden = false;
  storyReader.hidden = true;
  storyList.hidden = false;
  gambarDaftarCerita();
}

btnStoryNext.addEventListener("click", () => {
  if (!ceritaAktif) return;
  if (halamanAktif < ceritaAktif.halaman.length - 1) {
    halamanAktif += 1;
    tampilHalaman();
  } else {
    if (!ceritaDibaca.includes(ceritaAktif.judul)) {
      ceritaDibaca.push(ceritaAktif.judul);
      simpanan.tulis("paud_cerita", ceritaDibaca);
    }
    ucapkan("Cerita selesai. Terima kasih sudah membaca.", true);
    bukaDaftarCerita();
  }
});

btnStorySpeak.addEventListener("click", () => {
  if (ceritaAktif) ucapkan(ceritaAktif.halaman[halamanAktif].t, true);
});

btnStoryClose.addEventListener("click", bukaDaftarCerita);

/* ==========================================================
   Foto maskot (kucing dipakai bila foto tidak ada)
   ========================================================== */
const mascotPhoto = document.getElementById("mascotPhoto");
const mascotFallback = document.getElementById("mascotFallback");

function pakaiCadangan() {
  if (mascotPhoto) mascotPhoto.hidden = true;
  if (mascotFallback) mascotFallback.hidden = false;
}

if (mascotPhoto) {
  mascotPhoto.addEventListener("load", () => {
    mascotPhoto.hidden = false;
    if (mascotFallback) mascotFallback.hidden = true;
  });
  mascotPhoto.addEventListener("error", pakaiCadangan);

  /* Cek bila gambar sudah selesai dimuat sebelum skrip berjalan */
  if (mascotPhoto.complete) {
    if (mascotPhoto.naturalWidth > 0) {
      if (mascotFallback) mascotFallback.hidden = true;
    } else {
      pakaiCadangan();
    }
  }
}

/* ==========================================================
   Rekor kuis di halaman depan
   ========================================================== */
function tampilkanRekor() {
  const el = document.getElementById("rekor");
  if (!el) return;
  const rekorMudah = Number(simpanan.baca("paud_rekor", 0)) || 0;
  const rekorSulit = Number(simpanan.baca("paud_rekor_sulit", 0)) || 0;

  const baris = [];
  if (rekorMudah > 0) baris.push(`Rekor kuis: ${rekorMudah} dari ${JUMLAH_SOAL} ⭐`);
  if (rekorSulit > 0) baris.push(`Rekor kuis sulit: ${rekorSulit} dari ${JUMLAH_SOAL_SULIT} 🔥`);

  if (baris.length) {
    el.hidden = false;
    el.innerHTML = baris.map((b) => `<span>${b}</span>`).join("<br />");
  } else {
    el.hidden = true;
  }
}

/* ==========================================================
   Mulai: buka halaman utama
   ========================================================== */
tampilkanRekor();
pindahLayar("home");
