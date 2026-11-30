const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let dataPerusahaan = [
  {
    id: 1,
    judul: "Inovasi Cloud Computing Nusantara",
    kategori: "Layanan Teknologi",
    tanggal: "10 November 2026",
    gambar: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    ringkasan: "Solusi infrastruktur cloud lokal dengan keamanan tingkat tinggi untuk perusahaan di Indonesia.",
    deskripsi: "PT Teknologi Nusantara menghadirkan layanan Cloud Computing berbasis data center lokal dengan latensi rendah, sertifikasi keamanan ISO 27001, serta dukungan teknis 24/7 untuk membantu transformasi digital bisnis skala menengah hingga enterprise."
  },
  {
    id: 2,
    judul: "Pengembangan Sistem ERP Terintegrasi",
    kategori: "Produk Perangkat Lunak",
    tanggal: "15 November 2026",
    gambar: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    ringkasan: "Otomatisasi proses bisnis mulai dari keuangan, inventaris, hingga manajemen SDM dalam satu platform.",
    deskripsi: "Sistem ERP kami dirancang modular agar mudah disesuaikan dengan kebutuhan spesifik perusahaan manufaktur, ritel, maupun jasa. Dilengkapi analitik real-time untuk mendukung pengambilan keputusan manajemen secara cepat dan akurat."
  },
  {
    id: 3,
    judul: "Program Beasiswa Talenta Digital 2026",
    kategori: "CSR & Berita Perusahaan",
    tanggal: "22 November 2026",
    gambar: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    ringkasan: "Komitmen perusahaan dalam mencetak 1.000 developer muda siap kerja di bidang Web dan AI.",
    deskripsi: "Sebagai bentuk tanggung jawab sosial perusahaan, kami membuka pelatihan intensif selama 3 bulan secara gratis bagi mahasiswa tingkat akhir di seluruh Indonesia dengan kurikulum berbasis industri dan kesempatan magang langsung."
  }
];

app.get("/api/informasi", (req, res) => {
  res.status(200).json({ status: "success", total: dataPerusahaan.length, data: dataPerusahaan });
});

app.get("/api/informasi/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const item = dataPerusahaan.find((d) => d.id === id);
  if (!item) return res.status(404).json({ status: "error", message: `Informasi dengan ID ${id} tidak ditemukan` });
  res.status(200).json({ status: "success", data: item });
});

app.post("/api/informasi", (req, res) => {
  const { judul, kategori, tanggal, gambar, ringkasan, deskripsi } = req.body;
  if (!judul || !kategori || !ringkasan) {
    return res.status(400).json({ status: "error", message: "Field judul, kategori, dan ringkasan wajib diisi" });
  }
  const newId = dataPerusahaan.length > 0 ? Math.max(...dataPerusahaan.map((d) => d.id)) + 1 : 1;
  const newData = {
    id: newId,
    judul,
    kategori,
    tanggal: tanggal || "30 November 2026",
    gambar: gambar || "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    ringkasan,
    deskripsi: deskripsi || ringkasan
  };
  dataPerusahaan.push(newData);
  res.status(201).json({ status: "success", message: "Data informasi berhasil ditambahkan", data: newData });
});

app.put("/api/informasi/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = dataPerusahaan.findIndex((d) => d.id === id);
  if (index === -1) return res.status(404).json({ status: "error", message: `Informasi dengan ID ${id} tidak ditemukan` });
  dataPerusahaan[index] = { ...dataPerusahaan[index], ...req.body, id: id };
  res.status(200).json({ status: "success", message: "Data informasi berhasil diperbarui", data: dataPerusahaan[index] });
});

app.delete("/api/informasi/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = dataPerusahaan.findIndex((d) => d.id === id);
  if (index === -1) return res.status(404).json({ status: "error", message: `Informasi dengan ID ${id} tidak ditemukan` });
  const deletedData = dataPerusahaan.splice(index, 1);
  res.status(200).json({ status: "success", message: "Data informasi berhasil dihapus", data: deletedData[0] });
});

app.listen(PORT, () => {
  console.log(`Server CRUD API berjalan di http://localhost:${PORT}`);
});