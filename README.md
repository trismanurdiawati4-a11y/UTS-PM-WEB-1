# UTS Pemrograman Web 1 - Portal Informasi Perusahaan & CRUD API

- **Nama:** Trisma Nurdiawati
- **NPM:** 242011023
- **Kelas:** TIF RP 24 F
- **Dosen Pengampu:** Nova Agustina, S.T., M.Kom.

---

## Project 1: Website Profil & Informasi Perusahaan (Frontend)

Dibangun menggunakan **HTML5, Bootstrap 5, dan JavaScript**.

### Fitur Utama:
1. **Halaman Utama (`index.html`):** Menampilkan kumpulan informasi perusahaan.
2. **Halaman Detail Informasi (`detail.html`):** Menampilkan detail lengkap saat salah satu informasi dipilih.
3. **Halaman Login (`login.html`):** Validasi akun menggunakan percabangan `if` JavaScript (`admin` / `12345`).
4. **Halaman Registrasi (`register.html`):** Form pendaftaran akun baru.
5. **Halaman Menu Utama (`dashboard.html`):** Halaman dashboard setelah berhasil login.

### Screenshot Project 1
- **Halaman Utama:**
  ![Halaman Utama](screenshots/halaman-utama.png)
- **Halaman Detail Informasi:**
  ![Halaman Detail](screenshots/halaman-detail.png)
- **Halaman Login:**
  ![Halaman Login](screenshots/halaman-login.png)
- **Halaman Registrasi:**
  ![Halaman Registrasi](screenshots/halaman-registrasi.png)
- **Halaman Menu Utama:**
  ![Halaman Menu Utama](screenshots/halaman-dashboard.png)

---

## Project 2: CRUD API Informasi Perusahaan (Backend)

Dibangun menggunakan **Node.js & Express** dengan struktur data dummy yang selaras dengan Project 1.

### Daftar Endpoint:
| Method | Endpoint | Keterangan |
| :--- | :--- | :--- |
| `GET` | `/api/informasi` | Mengambil semua data informasi |
| `GET` | `/api/informasi/:id` | Mengambil detail informasi berdasarkan ID |
| `POST` | `/api/informasi` | Menambahkan informasi baru |
| `PUT` | `/api/informasi/:id` | Memperbarui informasi berdasarkan ID |
| `DELETE` | `/api/informasi/:id` | Menghapus informasi berdasarkan ID |

### Screenshot Pengujian API (Bruno / Postman)
- **GET All Informasi:**
  ![GET All](screenshots/api-get-all.png)
- **GET Detail Informasi:**
  ![GET Detail](screenshots/api-get-id.png)
- **POST Tambah Informasi:**
  ![POST Data](screenshots/api-post.png)
- **PUT Update Informasi:**
  ![PUT Data](screenshots/api-put.png)
- **DELETE Hapus Informasi:**
  ![DELETE Data](screenshots/api-delete.png)