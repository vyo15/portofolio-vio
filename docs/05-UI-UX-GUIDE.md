# UI/UX Guide

Dokumen ini menjaga tampilan Portfolio Vio tetap konsisten, profesional, dan user friendly.

## Tujuan UI

Website harus terlihat:

- Profesional.
- Clean.
- Modern.
- Mudah dibaca.
- Responsif di mobile, tablet, dan desktop.
- Tidak terlalu ramai.

## Tujuan UX

User harus mudah:

- Mengenali siapa pemilik portfolio.
- Melihat skill dan education.
- Melihat project yang pernah dibuat.
- Membuka link demo/detail project.
- Menghubungi pemilik portfolio.
- Mengakses resume.

## Urutan Section Saat Ini

```text
Navbar
Hero
SkillEducation
SkillTools
Portofolio
Contact
Footer
```

Urutan ini sudah masuk akal untuk portfolio pribadi.

## Prinsip Konsistensi

### Warna

- Gunakan warna utama yang konsisten.
- Saat ini project banyak memakai warna biru/skiy/slate.
- Hindari menambah terlalu banyak warna baru.

### Spacing

- Gunakan spacing section yang konsisten.
- Hindari section terlalu rapat atau terlalu kosong.
- Gunakan padding responsive untuk mobile dan desktop.

### Typography

- Heading harus jelas.
- Body text harus mudah dibaca.
- Jangan terlalu banyak variasi ukuran font.
- Pastikan kontras teks cukup.

### Card

Card project sebaiknya konsisten:

- Gambar.
- Judul.
- Deskripsi.
- Link detail/demo.
- Radius dan shadow seragam.

### Button / Link

- CTA utama harus terlihat jelas.
- Link eksternal wajib memakai `target="_blank"` dan `rel="noreferrer"`.
- Label link harus jelas, bukan hanya “klik di sini”.

## Aturan Animasi

Project memakai Framer Motion.

Aturan:

- Animasi harus halus dan tidak mengganggu.
- Jangan membuat animasi terlalu banyak dalam satu section.
- Gunakan `useReducedMotion()` untuk menghormati preferensi user.
- Animasi tidak boleh membuat layout lompat.

Catatan:

- Beberapa komponen sudah memakai `useReducedMotion`, ini bagus dan perlu dipertahankan.

## Checklist Responsive

Setiap perubahan UI wajib dicek di:

- Mobile kecil.
- Mobile besar.
- Tablet.
- Desktop.

Area yang wajib dicek:

- Navbar mobile.
- Hamburger open/close.
- Hero image dan text.
- Skill/Tools slider.
- Portfolio card grid.
- Contact section.
- Footer social links.

## Checklist User Friendly

Sebelum final:

- Teks mudah dibaca.
- Tidak ada section yang terlalu penuh.
- Link portfolio/demo aktif.
- Resume bisa dibuka.
- Contact mudah ditemukan.
- Navbar anchor menuju section yang benar.
- Tidak ada horizontal scroll di mobile.
- Tidak ada gambar pecah atau terlalu berat.

## Aturan Saat Menambah Project Baru

Setiap project sebaiknya memiliki:

- Judul singkat.
- Deskripsi masalah/tujuan.
- Teknologi yang digunakan.
- Link demo atau detail.
- Gambar yang sudah dioptimasi.

Format deskripsi ideal:

```text
Project ini dibuat untuk [masalah/tujuan]. Menggunakan [teknologi]. Fitur utama meliputi [fitur].
```

## Hindari

- Redesign total tanpa alasan kuat.
- Animasi terlalu ramai.
- Text terlalu panjang dalam card.
- Gambar sangat besar tanpa optimasi.
- Mengubah style global untuk masalah kecil di satu komponen.
