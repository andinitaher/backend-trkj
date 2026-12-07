const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const profil = {
  nama: "Teknologi Rekayasa Komputer dan Jaringan (TRKJ)",
  deskripsi: "Prodi yang mempelajari pemrograman, jaringan, dan sistem komputer.",
  akreditasi: "Baik Sekali",
};

const dosen = [
  { nama: "Budi Santoso, M.Kom", bidang: "Jaringan Komputer", email: "budi@kampus.ac.id" },
  { nama: "Sari Dewi, M.T", bidang: "Pemrograman Web", email: "sari@kampus.ac.id" },
];

const berita = [
  { judul: "Workshop Node.js", tanggal: "2026-11-20", isi: "Prodi TRKJ mengadakan workshop Node.js." },
  { judul: "Kunjungan Industri", tanggal: "2026-12-01", isi: "Mahasiswa mengunjungi perusahaan telekomunikasi." },
];

const karir = [
  { posisi: "Network Engineer", perusahaan: "PT Jaringan Nusantara", lokasi: "Jayapura", batas_waktu: "2026-12-31" },
  { posisi: "Web Developer", perusahaan: "PT Digital Papua", lokasi: "Manokwari", batas_waktu: "2027-01-15" },
];

const pedoman = [
  { judul: "Pedoman Tugas Akhir TRKJ", isi: "Panduan penulisan dan ketentuan tugas akhir.", link_unduh: "https://contoh.com/pedoman.pdf" },
];

const yudisium = {
  tanggal: "2027-02-10",
  tempat: "Aula Kampus",
  syarat: ["Lulus semua mata kuliah", "Laporan TA disetujui", "Bebas administrasi"],
};

app.get("/api/profil", (req, res) => res.json(profil));
app.get("/api/dosen", (req, res) => res.json(dosen));
app.get("/api/berita", (req, res) => res.json(berita));
app.get("/api/karir", (req, res) => res.json(karir));
app.get("/api/pedoman", (req, res) => res.json(pedoman));
app.get("/api/yudisium", (req, res) => res.json(yudisium));

const PORT = 3000;
app.listen(PORT, () => console.log(`Server jalan di http://localhost:${PORT}`));
