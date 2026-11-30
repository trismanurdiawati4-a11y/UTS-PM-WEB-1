const dataPerusahaan = [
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

function validasiLogin(event) {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const alertBox = document.getElementById("loginAlert");

  if (username === "admin" && password === "12345") {
    alertBox.className = "alert alert-success";
    alertBox.textContent = "Login berhasil! Mengalihkan ke Halaman Menu Utama...";
    alertBox.classList.remove("d-none");

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("activeUser", username);

    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 800);
  } else if (username === "" || password === "") {
    alertBox.className = "alert alert-warning";
    alertBox.textContent = "Username dan Password tidak boleh kosong!";
    alertBox.classList.remove("d-none");
  } else {
    alertBox.className = "alert alert-danger";
    alertBox.textContent = "Username atau Password salah! (Gunakan: admin / 12345)";
    alertBox.classList.remove("d-none");
  }
}