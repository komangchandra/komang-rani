const tile = (h, p) =>
  `<article class="tile"><h2>${h}</h2><p>${p}</p></article>`;
const tiles = (...a) => `<div class="tiles">${a.join("")}</div>`;
const stat = (n, t) => tile(`<span class="num">${n}</span>`, t);
const note = (t) => `<div class="callout">${t}</div>`;
const list = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join("")}</ul>`;
const slides = [
  [
    "Seminar proposal",
    "Tingkat Adopsi Petani terhadap Program Pertanian Modern Advanced Agricultural System (PM-AAS)",
    '<p>Desa Marga Agung, Kecamatan Jati Agung,<br>Kabupaten Lampung Selatan</p><p class="name">Ni Komang Rani Triyani · 2214211023</p><p>Jurusan Agribisnis · Fakultas Pertanian · Universitas Lampung · 2026</p>',
    "",
    "cover",
  ],
  [
    "01 / Pendahuluan",
    "Potensi produksi padi dan ketahanan pangan",
    tiles(
      stat("34,71", "Juta ton produksi beras nasional 2025"),
      stat("31,19", "Juta ton konsumsi nasional"),
      stat("3,52", "Juta ton surplus"),
    ) +
      '<div class="mt-3">' +
      tiles(
        tile(
          "Provinsi Lampung",
          "3.252.627 ton GKG · 596.017 ha<br>Produktivitas 5,457 ton/ha",
        ),
        tile(
          "Lampung Selatan",
          "460.853 ton GKG · 76.006 ha<br>Produktivitas 6,063 ton/ha",
        ),
      ) +
      "</div>",
    "Bapanas (2026); BPS (2026), dikutip dalam proposal.",
  ],
  [
    "01 / Pendahuluan",
    "Mengapa penelitian ini diperlukan?",
    tiles(
      tile(
        "Kondisi awal",
        "PM-AAS telah diperkenalkan melalui sosialisasi penyuluh kepada petani Desa Marga Agung.",
      ),
      tile(
        "Kesenjangan",
        "Penerapan sebagai sistem terpadu belum berjalan luas; praktik tertentu mungkin sudah dikenal.",
      ),
      tile(
        "Fokus penelitian",
        "Mengukur tahap penerimaan setiap prinsip dan faktor yang berhubungan dengan tingkat adopsi.",
      ),
    ),
    "Proposal Bab I · hasil prasurvei.",
  ],
  [
    "01 / Pendahuluan",
    "Rumusan masalah dan tujuan",
    tiles(
      tile(
        "Rumusan masalah",
        "1. Bagaimana tahap adopsi petani terhadap PM-AAS?<br><br>2. Faktor apa saja yang berhubungan dengan tahap adopsi?",
      ),
      tile(
        "Tujuan penelitian",
        "1. Mengetahui tahap adopsi petani terhadap PM-AAS.<br><br>2. Mengetahui faktor yang berhubungan dengan tahap adopsi.",
      ),
    ),
    "Proposal Bab I, hlm. 8.",
  ],
  [
    "01 / Pendahuluan",
    "Manfaat penelitian",
    tiles(
      tile(
        "Akademis",
        "Referensi penelitian tentang penerimaan inovasi pertanian.",
      ),
      tile("Praktis", "Bahan pertimbangan penyuluhan dan pengembangan PM-AAS."),
      tile(
        "Peneliti & pembaca",
        "Menambah wawasan tentang tingkat adopsi dan faktor terkait.",
      ),
    ),
    "Proposal Bab I, hlm. 7–8; istilah diselaraskan dengan fokus adopsi.",
  ],
  [
    "02 / Tinjauan pustaka",
    "Enam prinsip PM-AAS",
    tiles(
      ...[
        ["Tanam rapat dalam baris", "Optimalisasi populasi tanaman"],
        ["Efisiensi sumber daya", "Penggunaan air dan sarana produksi"],
        ["Mekanisasi pertanian", "Pemanfaatan alat dan mesin"],
        ["Korporasi / skala luas", "Kerja sama terintegrasi"],
        ["Intensifikasi produksi", "Optimalisasi teknik budidaya"],
        ["Teknologi adaptif", "Sesuai kondisi lokasi"],
      ].map((x, i) => tile(`${i + 1}. ${x[0]}`, x[1])),
    ),
    "Sulaiman et al. (2026), dikutip dalam proposal.",
  ],
  [
    "02 / Tinjauan pustaka",
    "Lima tahapan adopsi inovasi",
    tiles(
      ...[
        ["Kesadaran", "Awareness · Mengenal inovasi"],
        ["Minat", "Interest · Mencari informasi"],
        ["Penilaian", "Evaluation · Menilai kesesuaian"],
        ["Percobaan", "Trial · Mempertimbangkan / mencoba"],
        ["Penerimaan", "Adoption · Menerima dan menerapkan"],
      ].map((x, i) => tile(`${i + 1}. ${x[0]}`, x[1])),
    ),
    "Rogers dalam Prihtanti (2022).",
  ],
  [
    "02 / Tinjauan pustaka",
    "Penelitian terdahulu",
    `<div class="table-responsive"><table class="table align-middle"><thead><tr><th>Peneliti</th><th>Objek</th><th>Temuan</th></tr></thead><tbody>${[
      [
        "Sari et al. (2024)",
        "Combine harvester",
        "Umur dan pengetahuan berhubungan nyata; lama usahatani dan pendidikan tidak.",
      ],
      [
        "Putri et al. (2024)",
        "Padi Ciherang",
        "Umur, pendidikan dan pengalaman berhubungan signifikan.",
      ],
      ["Cesnowaty et al. (2024)", "PTT padi", "Adopsi 42,29% (rendah)."],
      [
        "Salli et al. (2024)",
        "Kacang hijau",
        "Modal dan peran penyuluh berpengaruh.",
      ],
      [
        "Amaliah et al. (2025)",
        "Pertanian organik",
        "Interaksi sosial mendorong minat adopsi.",
      ],
    ]
      .map((r) => "<tr>" + r.map((c) => `<td>${c}</td>`).join("") + "</tr>")
      .join("")}</tbody></table></div>`,
    "Proposal Tabel 4, hlm. 19–22.",
  ],
  [
    "02 / Tinjauan pustaka",
    "Kerangka pemikiran penelitian",
    `<div class="row g-3 align-items-center"><div class="col-md-5"><div class="tile"><h2>Variabel X · Faktor terkait</h2>${list(["X1 Umur", "X2 Lama berusahatani", "X3 Pengetahuan", "X4 Pendidikan formal", "X5 Ketersediaan modal", "X6 Interaksi sosial", "X7 Peran penyuluh"])}</div></div><div class="col-md-2 text-center"><i class="bi bi-arrow-left-right display-4 text-success"></i><small class="d-block">Hubungan</small></div><div class="col-md-5"><div class="tile"><h2>Variabel Y · Tingkat adopsi</h2><p>Enam prinsip PM-AAS diukur melalui lima tahapan:</p><p>Kesadaran → Minat → Penilaian → Percobaan → Penerimaan</p></div></div></div>`,
    "Proposal Gambar 1, hlm. 26.",
  ],
  [
    "02 / Tinjauan pustaka",
    "Hipotesis penelitian",
    "<p>Diduga terdapat hubungan yang nyata antara masing-masing faktor berikut dengan tingkat adopsi PM-AAS.</p>" +
      tiles(
        ...[
          "Umur petani",
          "Lama berusahatani",
          "Pengetahuan",
          "Pendidikan formal",
          "Ketersediaan modal",
          "Interaksi sosial",
          "Peran penyuluh",
        ].map((x, i) => tile("H" + (i + 1), x)),
      ),
    "Proposal Bab II, hlm. 26–27.",
  ],
  [
    "03 / Metode penelitian",
    "Desain dan lokasi penelitian",
    tiles(
      tile("Pendekatan", "Kuantitatif deskriptif dan statistik nonparametrik."),
      tile(
        "Lokasi",
        "Desa Marga Agung, Kecamatan Jati Agung, Kabupaten Lampung Selatan. Pemilihan purposive.",
      ),
      tile(
        "Waktu",
        "Januari 2027: persiapan, pengumpulan, pengolahan dan analisis data.",
      ),
    ),
    "Proposal Bab III, hlm. 38–41.",
  ],
  [
    "03 / Metode penelitian",
    "Populasi dan sampel",
    tiles(
      stat("25", "Kelompok tani"),
      stat("50", "Peserta sosialisasi"),
      stat("50", "Responden · sensus"),
    ) +
      note(
        "Kriteria: petani peserta sosialisasi PM-AAS yang tercatat dalam data PPL Desa Marga Agung. Seluruh populasi menjadi responden.",
      ),
    "Proposal Bab III, hlm. 37–38.",
  ],
  [
    "03 / Metode penelitian",
    "Operasionalisasi variabel",
    tiles(
      tile(
        "Variabel X",
        "Umur dan lama berusahatani: tahun<br>Pengetahuan: skor<br>Pendidikan: pendidikan terakhir<br>Modal: skor<br>Interaksi sosial: frekuensi<br>Peran penyuluh: skor",
      ),
      tile(
        "Variabel Y",
        '<span class="num">30</span><br>Indikator: 6 prinsip × 5 tahapan adopsi.<br>Skala Likert dan interval kelas.',
      ),
    ),
    "Proposal Tabel 5–6, hlm. 30–36.",
  ],
  [
    "03 / Metode penelitian",
    "Pengumpulan data",
    tiles(
      tile(
        "Wawancara",
        "Wawancara langsung dengan kuesioner kepada peserta sosialisasi.",
      ),
      tile(
        "Observasi",
        "Pengamatan wilayah, usahatani padi dan kelompok tani.",
      ),
      tile(
        "Dokumentasi",
        "Profil desa, kelompok tani, peserta sosialisasi, serta data BPS dan BPP.",
      ),
    ),
    "Proposal Bab III, hlm. 38–39.",
  ],
  [
    "03 / Metode penelitian",
    "Teknik analisis data",
    tiles(
      tile(
        "Tujuan 1 · Deskriptif",
        'Tabulasi skor dan klasifikasi interval kelas.<br><span class="formula">I = (NT − NR) / K</span><br>NT: nilai tertinggi; NR: terendah; K: jumlah kategori.',
      ),
      tile(
        "Tujuan 2 · Rank Spearman",
        "Uji hubungan masing-masing X dengan Y.<br>α = 0,05<br>Sig. ≤ 0,05: hubungan nyata.<br>Sig. > 0,05: tidak terdapat bukti hubungan nyata.",
      ),
    ),
    "Proposal Bab III, hlm. 40–41.",
  ],
  [
    "03 / Metode penelitian",
    "Uji kualitas instrumen",
    tiles(
      tile(
        "Validitas",
        "Korelasi Bivariate Pearson antara skor butir dan skor total.<br>Valid jika r hitung > r tabel (α = 0,05).",
      ),
      tile(
        "Reliabilitas",
        "Cronbach’s Alpha dengan bantuan SPSS.<br>Reliabel jika α ≥ 0,60, sesuai kriteria proposal.",
      ),
    ),
    "Proposal Bab III, hlm. 42–43.",
  ],
  [
    "Diskusi dan tanya jawab",
    "Terima kasih",
    '<p class="name">Ni Komang Rani Triyani · 2214211023</p><p>Jurusan Agribisnis · Universitas Lampung</p>',
    "",
    "cover",
  ],
];
const $ = (id) => document.getElementById(id);
let current = 0;
const drawer = bootstrap.Offcanvas.getOrCreateInstance($("outline"));
function show(i) {
  current = Math.max(0, Math.min(slides.length - 1, i));
  const [section, title, body, source, kind] = slides[current];
  $("stage").innerHTML =
    `<section class="slide ${kind || ""}">${kind === "cover" ? '<img src="assets/logo.webp" alt="Logo Unila">' : ""}<div class="eyebrow">${section}</div><h1>${title}</h1>${body}${source ? `<div class="source">Sumber: ${source}</div>` : ""}</section>`;
  $("counter").textContent = `${current + 1} / ${slides.length}`;
  $("progress").style.width = `${((current + 1) / slides.length) * 100}%`;
  $("prev").disabled = current === 0;
  $("next").disabled = current === slides.length - 1;
  document
    .querySelectorAll(".outline-link")
    .forEach((b, j) => b.classList.toggle("active", j === current));
  window.scrollTo(0, 0);
}
slides.forEach((s, i) => {
  const b = document.createElement("button");
  b.className = "btn btn-outline-success outline-link";
  b.textContent = `${String(i + 1).padStart(2, "0")} · ${s[1]}`;
  b.onclick = () => {
    show(i);
    drawer.hide();
  };
  $("links").append(b);
});
$("prev").onclick = () => show(current - 1);
$("next").onclick = () => show(current + 1);
$("menu").onclick = () => drawer.show();
async function fullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch (e) {
    alert("Fullscreen tidak tersedia pada browser ini. Gunakan F11.");
  }
}
$("full").onclick = fullscreen;
document.addEventListener("keydown", (e) => {
  if (
    document.querySelector(".offcanvas.show") ||
    (/INPUT|TEXTAREA|BUTTON/.test(e.target.tagName) && e.key === " ")
  )
    return;
  if (["ArrowRight", "PageDown", " "].includes(e.key)) {
    e.preventDefault();
    show(current + 1);
  } else if (["ArrowLeft", "PageUp"].includes(e.key)) {
    e.preventDefault();
    show(current - 1);
  } else if (e.key === "Home") {
    e.preventDefault();
    show(0);
  } else if (e.key === "End") {
    e.preventDefault();
    show(slides.length - 1);
  } else if (e.key.toLowerCase() === "f") fullscreen();
});
let start = null;
$("stage").addEventListener(
  "touchstart",
  (e) => {
    start = e.changedTouches[0].clientX;
  },
  { passive: true },
);
$("stage").addEventListener(
  "touchend",
  (e) => {
    if (start === null) return;
    let dx = e.changedTouches[0].clientX - start;
    if (Math.abs(dx) > 75) show(current + (dx < 0 ? 1 : -1));
    start = null;
  },
  { passive: true },
);
show(0);
