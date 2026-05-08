# Bug Fix Workflow

Dokumen ini digunakan setiap kali ada bug agar perbaikannya spesifik, aman, dan tidak melebar ke file lain.

## Prinsip Bugfix

Bugfix harus kecil dan fokus.

Jangan melakukan:

- Redesign saat bugfix kecil.
- Refactor besar saat bugfix kecil.
- Mengubah file global jika bug hanya terjadi di satu komponen.
- Menghapus logic lama tanpa bukti.

## Format Laporan Bug

Gunakan format ini saat melaporkan bug:

```md
## Bug
[Jelaskan bug]

## Langkah Reproduksi
1.
2.
3.

## Ekspektasi
[Harusnya seperti apa]

## Kondisi Saat Ini
[Sekarang seperti apa]

## Area Terdampak
[Section/component/file jika tahu]

## Screenshot/Error
[opsional]
```

## Format Analisis Sebelum Fix

ChatGPT harus menjawab:

```md
## Diagnosis
- Masalah:
- Kemungkinan penyebab:

## File yang Perlu Dicek
- File:
  - Alasan:

## Solusi Paling Aman
- Perubahan kecil yang disarankan:

## Risiko
- Risiko logic:
- Risiko UI:
- Risiko file lain:

## Cara Test
- Manual:
- Command:
```

## Aturan Menentukan File yang Relevan

### Bug navbar

Cek:

- `src/components/Navbar.jsx`
- `src/index.css` jika terkait hamburger/fixed/scroll.

### Bug hero

Cek:

- `src/components/Hero.jsx`
- `src/assets/vio.png` jika terkait gambar.

### Bug skill/education

Cek:

- `src/components/skill/SkillEducation.jsx`
- `src/components/skill/SkillLeft.jsx`
- `src/components/skill/SkillRight.jsx`

### Bug skill/tools slider

Cek:

- `src/components/skill/SkillSlider.jsx`
- `src/components/skill/ToolSlider.jsx`
- `src/components/skill/SkillTools.jsx`

### Bug portfolio

Cek:

- `src/components/portofolio/Portofolio.jsx`
- `src/components/portofolio/PortfolioCard.jsx`
- `src/assets/`

### Bug contact/footer

Cek:

- `src/components/Contact.jsx`
- `src/components/Footer.jsx`

## Checklist Setelah Fix

- Bug sudah tidak muncul.
- Tidak ada section lain yang berubah tanpa alasan.
- Mobile dicek jika bug terkait layout/navigation.
- Desktop dicek.
- Console browser dicek.
- `npm run lint` dijalankan jika memungkinkan.
- `npm run build` dijalankan jika memungkinkan.

## Format Setelah Fix

```md
## Ringkasan Perubahan

## File yang Berubah
- File:
  - Perubahan:
  - Alasan:

## Validasi
- npm run lint:
- npm run build:
- Test manual:

## Risiko Tersisa

## Cara Rollback

## Output
- ZIP hanya berisi file yang berubah.
```
