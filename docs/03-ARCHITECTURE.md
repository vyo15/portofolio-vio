# Architecture

Dokumen ini menjelaskan struktur project Portfolio Vio dan batasan perubahan agar pengembangan tetap terarah.

## Struktur Project Saat Ini

```text
project-root/
├─ public/
│  └─ vyo.svg
├─ src/
│  ├─ assets/
│  │  ├─ E-Commerce.png
│  │  ├─ IMS.jpeg
│  │  ├─ Proses deteksi.png
│  │  └─ vio.png
│  ├─ components/
│  │  ├─ Contact.jsx
│  │  ├─ Footer.jsx
│  │  ├─ Hero.jsx
│  │  ├─ Navbar.jsx
│  │  ├─ portofolio/
│  │  │  ├─ PortfolioCard.jsx
│  │  │  └─ Portofolio.jsx
│  │  └─ skill/
│  │     ├─ SkillEducation.jsx
│  │     ├─ SkillLeft.jsx
│  │     ├─ SkillRight.jsx
│  │     ├─ SkillSlider.jsx
│  │     ├─ SkillTools.jsx
│  │     └─ ToolSlider.jsx
│  ├─ App.css
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js
└─ vite.config.js
```

## Alur Render Aplikasi

```text
src/main.jsx
  ↓
src/App.jsx
  ↓
Navbar
Hero
SkillEducation
SkillTools
Portofolio
Contact
Footer
```

## Tanggung Jawab File Utama

### `src/main.jsx`

Entry point React. Meng-import `App` dan CSS global.

### `src/App.jsx`

Layout utama yang menyusun semua section portfolio.

Aturan:

- Jangan taruh data panjang di sini.
- Jangan taruh logic section di sini.
- Hanya susun urutan section.

### `src/index.css`

CSS global, Tailwind directive, font global, smooth scroll, dan helper class navbar/hamburger.

Aturan:

- Hanya untuk style global.
- Jangan taruh style spesifik komponen jika bisa menggunakan Tailwind class di komponen.
- Perubahan di sini berisiko memengaruhi banyak section.

### `src/assets/`

Berisi aset gambar dan visual.

Catatan:

- `Proses deteksi.png` berukuran sangat besar dan perlu optimasi pada fase performance.
- Aset sebaiknya diberi nama konsisten tanpa spasi untuk mengurangi risiko path error.

### `src/components/`

Berisi section dan komponen UI.

Aturan:

- Satu komponen sebaiknya punya satu tanggung jawab utama.
- Jika data panjang, pindahkan ke `src/data/`.
- Jika logic dipakai ulang, pertimbangkan helper/hook/component reusable.

## Struktur Target yang Disarankan

Ke depan, struktur bisa dirapikan menjadi:

```text
src/
├─ assets/
├─ components/
│  ├─ layout/
│  ├─ sections/
│  ├─ cards/
│  └─ sliders/
├─ data/
│  ├─ portfolio.js
│  ├─ skills.js
│  ├─ tools.js
│  ├─ certificates.js
│  └─ socialLinks.js
├─ hooks/
├─ utils/
├─ App.jsx
├─ main.jsx
└─ index.css
```

Struktur target ini bukan wajib langsung diterapkan. Terapkan bertahap jika memang membantu maintainability.

## Aturan Perubahan Berdasarkan Area

### Jika bug di navbar

Cek dulu:

- `src/components/Navbar.jsx`
- `src/index.css` hanya jika bug terkait hamburger, fixed navbar, scroll padding, atau class global.

Jangan sentuh section lain.

### Jika bug di hero

Cek dulu:

- `src/components/Hero.jsx`
- `src/assets/vio.png` jika bug terkait gambar.

Jangan sentuh navbar/portfolio/contact jika tidak relevan.

### Jika bug di portfolio

Cek dulu:

- `src/components/portofolio/Portofolio.jsx`
- `src/components/portofolio/PortfolioCard.jsx`
- `src/assets/` jika bug terkait gambar.

### Jika bug di skill/tools slider

Cek dulu:

- `src/components/skill/SkillSlider.jsx`
- `src/components/skill/ToolSlider.jsx`
- `src/components/skill/SkillTools.jsx`

### Jika bug di contact/footer

Cek dulu:

- `src/components/Contact.jsx`
- `src/components/Footer.jsx`

## Catatan Maintainability

- `Portofolio.jsx`, `SkillLeft.jsx`, `SkillSlider.jsx`, dan `ToolSlider.jsx` masih menyimpan data langsung di komponen.
- Data panjang sebaiknya dipindahkan ke `src/data/` secara bertahap.
- `SkillSlider.jsx` dan `ToolSlider.jsx` punya pola mirip dan bisa dievaluasi untuk reusable slider.
- `App.css` terlihat seperti kandidat file template lama karena tidak terlihat di-import oleh `main.jsx` atau `App.jsx`.
