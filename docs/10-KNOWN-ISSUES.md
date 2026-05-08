# Known Issues & Technical Notes

Dokumen ini mencatat masalah, warning, dan kandidat improvement yang terlihat dari project saat ini.

Status di dokumen ini bukan berarti semua harus langsung diperbaiki. Gunakan sebagai backlog dan konteks saat membuat task.

## 1. `src/App.css` Kemungkinan File Template Lama

Status: `REVIEW_UNUSED`

Indikasi:

- Tidak terlihat di-import oleh `src/main.jsx`.
- Tidak terlihat di-import oleh `src/App.jsx`.
- Kemungkinan sisa template Vite.

Risiko jika dihapus:

- Rendah, tetapi tetap harus dicek ulang dengan search/import sebelum dihapus.

Rekomendasi:

- Masukkan ke Fase Cleanup 1.

## 2. `README.md` Masih Default Vite

Status: `TODO_CLEANUP`

Indikasi:

- Isi README masih menjelaskan template React + Vite, bukan portfolio Vio.

Risiko:

- Tidak memengaruhi aplikasi, tetapi kurang profesional untuk repository portfolio.

Rekomendasi:

- Buat README project yang menjelaskan fitur, stack, cara install, cara run, dan deployment.

## 3. `@import` Google Font di `src/index.css`

Status: `TODO_CLEANUP`

Indikasi:

- `@import` Google Fonts berada setelah Tailwind directives.
- Di CSS, `@import` idealnya ditempatkan sebelum rules/directives lain agar tidak memicu warning.

Risiko:

- Rendah.
- Perlu cek apakah font tetap tampil setelah dipindah.

Rekomendasi:

- Pindahkan `@import` ke bagian paling atas `src/index.css`.

## 4. Asset Gambar Besar

Status: `TODO_CLEANUP`

File:

```text
src/assets/Proses deteksi.png
```

Indikasi:

- Ukuran sekitar 9 MB.

Dampak:

- Bisa memperlambat loading portfolio.
- Kurang ideal untuk website yang ditampilkan ke recruiter/client.

Rekomendasi:

- Convert/compress ke WebP atau PNG yang lebih kecil.
- Pastikan kualitas visual tetap cukup.
- Update import hanya pada file yang menggunakan gambar tersebut.

## 5. Data Portfolio Masih Hardcoded di Komponen

Status: `TODO_CLEANUP`

File:

```text
src/components/portofolio/Portofolio.jsx
```

Dampak:

- Komponen bercampur antara UI dan data.
- Jika project bertambah banyak, file akan makin panjang.

Rekomendasi:

- Pindahkan ke `src/data/portfolio.js`.

## 6. Data Skill/Tools Masih Berpotensi Bisa Dipisah

Status: `TODO_CLEANUP`

File:

```text
src/components/skill/SkillSlider.jsx
src/components/skill/ToolSlider.jsx
```

Dampak:

- Data dan UI slider bercampur.
- Sulit reuse jika ingin menambah kategori lain.

Rekomendasi:

- Pisahkan data ke `src/data/skills.js` dan `src/data/tools.js`.
- Setelah itu baru evaluasi reusable slider.

## 7. Data Sertifikat Panjang di `SkillLeft.jsx`

Status: `TODO_CLEANUP`

File:

```text
src/components/skill/SkillLeft.jsx
```

Dampak:

- File menjadi panjang dan sulit dibaca.
- Menambah/menghapus sertifikat rawan mengganggu JSX layout.

Rekomendasi:

- Pindahkan data sertifikat ke `src/data/certificates.js`.

## 8. Swiper CSS Di-import di Beberapa Tempat

Status: `NEED_REVIEW`

File yang perlu dicek:

```text
src/main.jsx
src/components/skill/SkillSlider.jsx
src/components/skill/ToolSlider.jsx
```

Indikasi:

- `swiper/css` terlihat di-import lebih dari satu tempat.

Risiko:

- Kemungkinan duplikasi import CSS.
- Namun jangan langsung hapus sebelum cek tampilan slider.

Rekomendasi:

- Tentukan satu lokasi import global untuk Swiper CSS jika memungkinkan.
- Test slider setelah perubahan.

## 9. Nama Folder/File `portofolio`

Status: `NEED_REVIEW`

Catatan:

- Folder dan komponen memakai ejaan `portofolio`.
- Dalam bahasa Indonesia sering dipakai “portofolio”, sedangkan bahasa Inggris “portfolio”.

Rekomendasi:

- Jangan rename folder/file dulu karena bisa menyentuh banyak import.
- Jika ingin konsisten bahasa Inggris, lakukan sebagai task refactor terpisah.

## 10. `.gitignore` Berisi Catatan Personal

Status: `TODO_CLEANUP`

Isi terdeteksi:

```text
kalo lupa cara git push.txt
```

Catatan:

- Tidak salah jika memang file itu lokal, tetapi untuk repo profesional sebaiknya `.gitignore` rapi.

Rekomendasi:

- Rapikan `.gitignore` pada fase cleanup risiko rendah.

## Prioritas Perbaikan yang Disarankan

1. README project.
2. `src/index.css` posisi `@import`.
3. Audit dan hapus `src/App.css` jika benar-benar tidak dipakai.
4. Optimasi `Proses deteksi.png`.
5. Pisahkan data portfolio.
6. Pisahkan data skill/tools/certificates.
7. Evaluasi reusable slider.
