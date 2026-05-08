# Component Guide

Dokumen ini berisi aturan pembuatan dan perapihan komponen agar project tetap konsisten.

## Prinsip Komponen

Setiap komponen harus:

- Punya tanggung jawab jelas.
- Mudah dibaca.
- Tidak terlalu panjang tanpa alasan.
- Tidak menyimpan data statis panjang jika data bisa dipindah ke `src/data/`.
- Tidak mengubah behavior section lain.
- Mudah dites secara manual.

## Naming Convention

Gunakan `PascalCase` untuk komponen React.

Contoh:

```text
Navbar.jsx
Hero.jsx
PortfolioCard.jsx
SkillSlider.jsx
ToolSlider.jsx
```

Gunakan `camelCase` untuk variable/function.

Contoh:

```js
const shouldReduceMotion = useReducedMotion();
const portfolioItems = [];
```

## Kapan Membuat Komponen Baru

Buat komponen baru jika:

- UI dipakai lebih dari satu tempat.
- File utama mulai terlalu panjang.
- Ada pola UI yang berulang.
- Komponen punya tanggung jawab yang jelas.
- Refactor membuat kode lebih mudah dites dan dibaca.

Jangan membuat komponen baru jika:

- Logic hanya dipakai sekali dan masih sederhana.
- Abstraksi membuat kode lebih sulit dipahami.
- Tujuannya hanya “kelihatan rapi” tapi tidak mengurangi kompleksitas.

## Kapan Memecah Data dari Komponen

Pindahkan data ke `src/data/` jika:

- Data berupa daftar project, skill, tools, sertifikat, social links, education.
- Data panjang dan membuat JSX sulit dibaca.
- Data kemungkinan sering diubah.
- Data dipakai oleh lebih dari satu komponen.

Contoh kandidat saat ini:

- Data portfolio di `src/components/portofolio/Portofolio.jsx`.
- Data education dan sertifikat di `src/components/skill/SkillLeft.jsx`.
- Data skill di `src/components/skill/SkillSlider.jsx`.
- Data tools di `src/components/skill/ToolSlider.jsx`.
- Link sosial/kontak di `Footer.jsx` dan `Contact.jsx` jika ada duplikasi.

## Aturan Komentar Kode

Komentar harus membantu maintainability, bukan memenuhi file dengan penjelasan berlebihan.

Gunakan komentar untuk:

- Komponen utama.
- Function penting.
- Hook/custom logic.
- Data config.
- Logic yang tidak obvious.
- Logic lama yang belum bisa dihapus.

Jangan komentar setiap baris.

Format komentar:

```js
/**
 * STATUS: ACTIVE
 * PURPOSE: Menjelaskan fungsi utama komponen/function/data.
 * USED_BY: File atau komponen yang memakai jika diketahui.
 * NOTES: Catatan penting jika ada.
 */
```

## Status Kode

| Status | Arti |
| --- | --- |
| `ACTIVE` | Masih dipakai dan penting. |
| `REVIEW_UNUSED` | Terlihat tidak dipakai, tapi belum aman dihapus. |
| `LEGACY` | Logic lama yang masih berjalan sementara. |
| `TODO_CLEANUP` | Perlu dirapikan di fase berikutnya. |
| `NEED_REVIEW` | Belum cukup bukti untuk diputuskan. |

## Aturan Refactor Komponen

Sebelum refactor:

1. Tunjukkan masalah maintainability.
2. Tunjukkan file yang terdampak.
3. Jelaskan risiko.
4. Buat rencana kecil.
5. Tunggu persetujuan.

Saat refactor:

- Jangan ubah tampilan kecuali diperlukan.
- Jangan mengubah behavior tanpa alasan.
- Jangan refactor file tidak relevan.
- Jangan gabungkan komponen hanya karena mirip sedikit.

## Catatan Komponen Saat Ini

### `Navbar.jsx`

Tanggung jawab:

- Logo.
- Menu desktop/mobile.
- Hamburger state.
- Fixed navbar saat scroll.

Risiko perubahan:

- Perubahan di sini bisa memengaruhi navigasi seluruh website.

### `Hero.jsx`

Tanggung jawab:

- Tampilan intro.
- Gambar profil.
- Typing effect nama.
- CTA ke WhatsApp dan portfolio.

Risiko perubahan:

- Typing effect memakai state/effect, perlu hati-hati agar tidak menyebabkan loop atau layout jump.

### `SkillEducation.jsx`

Tanggung jawab:

- Layout dua kolom untuk education dan skill.

### `SkillLeft.jsx`

Tanggung jawab:

- Education.
- Informal education.
- Sertifikat.

Catatan:

- Data sertifikat panjang, cocok dipindah ke `src/data/certificates.js`.

### `SkillRight.jsx`

Tanggung jawab:

- Deskripsi skill/summary.

### `SkillSlider.jsx` dan `ToolSlider.jsx`

Tanggung jawab:

- Menampilkan slider skill dan tools.

Catatan:

- Polanya mirip, kandidat refactor ke reusable slider setelah data dipisahkan.

### `Portofolio.jsx`

Tanggung jawab:

- Section portfolio dan daftar project.

Catatan:

- Data project cocok dipindah ke `src/data/portfolio.js`.

### `PortfolioCard.jsx`

Tanggung jawab:

- Card reusable untuk project.

### `Contact.jsx`

Tanggung jawab:

- Informasi kontak.
- CTA kontak.

### `Footer.jsx`

Tanggung jawab:

- Footer, social links, dan copyright.
