# Cleanup Plan

Dokumen ini digunakan untuk membersihkan overcode, unused code, duplikasi, dan logic lama secara bertahap.

## Tujuan Cleanup

- Mengurangi kode berlebihan.
- Menghapus file/kode yang benar-benar tidak dipakai.
- Menandai logic lama yang masih perlu review.
- Mengurangi duplikasi antar komponen.
- Membuat project lebih mudah dimaintain.

## Aturan Cleanup Wajib

1. Jangan hapus kode tanpa bukti.
2. Jangan cleanup banyak area sekaligus.
3. Pisahkan audit dan eksekusi.
4. Tandai kode yang belum pasti sebagai `NEED_REVIEW`.
5. Jangan mengubah behavior saat cleanup kecuali memang perlu.
6. Setiap cleanup harus bisa dites.
7. Jangan refactor besar saat sedang bugfix.

## Status Cleanup

| Status | Arti |
| --- | --- |
| `ACTIVE` | Masih dipakai. |
| `REVIEW_UNUSED` | Terlihat tidak dipakai tapi perlu validasi manual. |
| `LEGACY` | Logic lama, masih berjalan sementara. |
| `TODO_CLEANUP` | Perlu dirapikan nanti. |
| `NEED_REVIEW` | Belum cukup bukti. |

## Format Audit Cleanup

```md
## Nama

Lokasi:

Status:
ACTIVE / REVIEW_UNUSED / LEGACY / TODO_CLEANUP / NEED_REVIEW

Bukti:
- ...

Risiko jika dihapus/diubah:
- ...

Rekomendasi:
- ...
```

## Kandidat Cleanup Berdasarkan Project Saat Ini

### 1. `src/App.css`

Status awal: `REVIEW_UNUSED`

Bukti awal:

- Tidak terlihat di-import oleh `src/main.jsx`.
- Tidak terlihat di-import oleh `src/App.jsx`.
- Isinya kemungkinan sisa template Vite.

Risiko:

- Rendah, tetapi tetap perlu cek grep/import sebelum dihapus.

Rekomendasi:

- Audit ulang.
- Jika tidak dipakai, hapus pada fase cleanup risiko rendah.

### 2. `README.md`

Status awal: `TODO_CLEANUP`

Bukti awal:

- Masih berisi README default React + Vite.

Risiko:

- Tidak memengaruhi aplikasi.

Rekomendasi:

- Ganti dengan README project portfolio yang sesuai.

### 3. Data portfolio hardcoded

Lokasi:

- `src/components/portofolio/Portofolio.jsx`

Status awal: `TODO_CLEANUP`

Rekomendasi:

- Pindahkan ke `src/data/portfolio.js`.
- Jangan ubah tampilan saat fase ini.

### 4. Data sertifikat panjang hardcoded

Lokasi:

- `src/components/skill/SkillLeft.jsx`

Status awal: `TODO_CLEANUP`

Rekomendasi:

- Pindahkan ke `src/data/certificates.js` setelah struktur data disepakati.

### 5. `SkillSlider.jsx` dan `ToolSlider.jsx`

Status awal: `TODO_CLEANUP`

Bukti awal:

- Keduanya menggunakan Swiper.
- Keduanya menampilkan item berbasis icon dan label.
- Pola UI kemungkinan mirip.

Risiko:

- Medium, karena perubahan bisa memengaruhi slider skill/tools.

Rekomendasi:

- Jangan langsung gabungkan.
- Pisahkan data dulu.
- Setelah itu evaluasi reusable component.

### 6. Asset gambar besar

Lokasi:

- `src/assets/Proses deteksi.png`

Status awal: `TODO_CLEANUP`

Bukti awal:

- Ukuran sekitar 9 MB.

Risiko:

- Berpengaruh ke performa loading.

Rekomendasi:

- Compress/convert ke WebP.
- Pastikan visual tetap cukup jelas.
- Update import hanya pada file yang menggunakan asset tersebut.

### 7. Duplikasi import Swiper CSS

Lokasi yang perlu dicek:

- `src/main.jsx`
- `src/components/skill/SkillSlider.jsx`
- `src/components/skill/ToolSlider.jsx`

Status awal: `NEED_REVIEW`

Bukti awal:

- Ada import `swiper/css` di `main.jsx` dan komponen slider.

Risiko:

- Rendah-medium. Menghapus import duplikat biasanya aman, tapi harus dicek visual slider.

Rekomendasi:

- Validasi sebelum menghapus.

## Fase Cleanup yang Disarankan

### Fase 1 — Risiko Rendah

Tujuan:

- Bersihkan file template dan dokumentasi dasar.

Kandidat:

- `src/App.css` jika benar-benar tidak dipakai.
- `README.md` default.
- `.gitignore` jika perlu dirapikan.

Testing:

- `npm run lint`
- `npm run build`
- Cek visual cepat.

### Fase 2 — Rapikan CSS Global

Tujuan:

- Kurangi warning dan rapikan style global.

Kandidat:

- `src/index.css`

Catatan:

- `@import` Google Fonts sebaiknya ditempatkan sebelum Tailwind directives.

Testing:

- Build.
- Cek font dan navbar.

### Fase 3 — Pisahkan Data dari UI

Tujuan:

- Membuat komponen lebih bersih.

Urutan aman:

1. Portfolio data.
2. Skills data.
3. Tools data.
4. Certificates data.
5. Social/contact data.

### Fase 4 — Refactor Duplikasi

Tujuan:

- Kurangi komponen/logic mirip.

Kandidat:

- `SkillSlider.jsx` dan `ToolSlider.jsx`.
- Reusable card/list jika ada pola berulang.

### Fase 5 — Performance dan UX

Tujuan:

- Optimasi gambar.
- Audit responsive.
- Audit link dan accessibility.

### Fase 6 — Final QA

Checklist:

- `npm run lint`
- `npm run build`
- Mobile.
- Desktop.
- Navbar anchor.
- Slider.
- Portfolio links.
- Contact links.
