# Personal Portfolio

Website portofolio pribadi saya untuk memperkenalkan latar belakang pendidikan, pengalaman IT Support & Infrastructure, keterampilan teknis, sertifikasi, dan project yang pernah saya kerjakan.

**Live website:** [vyo15.github.io/portofolio-vio](https://vyo15.github.io/portofolio-vio/)

## Fitur

- Tampilan responsif untuk desktop dan perangkat mobile.
- Profil, pendidikan, kompetensi teknis, dan akses CV.
- Daftar sertifikat dengan filter kategori, tautan credential, dan profil Credly.
- Daftar skills, tools, dan project.
- Form kontak melalui Formspree.

## Teknologi

React, Vite, Tailwind CSS, Framer Motion, React Icons, dan Swiper. Website dihosting melalui GitHub Pages.

## Menjalankan project

Gunakan Node.js yang kompatibel dengan Vite (20.19+ pada seri 20, atau 22.12+), serta npm.

```bash
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan di terminal.

## Build dan deployment

```bash
npm run lint
npm run build
npm run preview
```

Untuk mempublikasikan hasil build terbaru ke GitHub Pages, jalankan perintah berikut setelah build berhasil dan preview diperiksa:

```bash
npm run deploy
```

## Struktur singkat

- `src/components/` — section dan komponen tampilan.
- `src/data/` — data pendidikan, sertifikat, dan kompetensi.
- `src/assets/` — gambar dan aset visual.
- `public/` — aset statis.

