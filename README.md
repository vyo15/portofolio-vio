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

Gunakan Node.js LTS yang masih didukung dan memenuhi persyaratan `engines` di `package.json` (seri 20 mulai 20.19, atau 22.12 ke atas), serta npm.

```bash
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan di terminal.

## Build dan deployment

```bash
npm audit
npm run lint
npm run build
npm run preview
```

Setelah hasil preview diperiksa, jalankan perintah berikut untuk mempublikasikan ke GitHub Pages:

```bash
npm run deploy
```

Deployment menjalankan lint dan build secara otomatis sebelum mempublikasikan folder `dist/`.

## Struktur singkat

- `src/components/` — section dan komponen tampilan.
- `src/data/` — data pendidikan, sertifikat, dan kompetensi.
- `src/assets/` — gambar dan aset visual.
- `public/` — aset statis.

