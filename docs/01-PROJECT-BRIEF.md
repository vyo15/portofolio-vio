# Project Brief — Portfolio Vio

## Deskripsi Project

Portfolio Vio adalah website portofolio pribadi berbasis React untuk menampilkan profil, skill, education, tools, project portfolio, kontak, dan link profesional.

Project ini sudah berjalan, tetapi masih perlu dirapikan agar lebih maintainable, konsisten, dan aman dikembangkan.

## Tujuan Project

- Menampilkan identitas profesional secara clean dan modern.
- Menunjukkan kemampuan frontend dan web development.
- Menampilkan project utama dengan deskripsi, gambar, dan link detail/demo.
- Membantu recruiter, HR, client, atau developer lain memahami profil pemilik portfolio.
- Menjadi project yang mudah dimaintain dan dikembangkan bertahap.

## Target User

- Recruiter / HR.
- Client freelance.
- Teman developer.
- Orang yang ingin melihat skill, project, dan kontak pemilik portfolio.

## Stack Project Saat Ini

Berdasarkan `package.json`, stack yang digunakan:

- React `^19.2.0`
- Vite `^7.2.4`
- Tailwind CSS `^3.4.1`
- Framer Motion `^12.29.2`
- React Icons `^5.5.0`
- Swiper `^12.1.0`
- ESLint
- GitHub Pages deployment via `gh-pages`

## Script Penting

```bash
npm run dev
npm run lint
npm run build
npm run preview
npm run deploy
```

## Alur Section Saat Ini

Urutan section pada `src/App.jsx`:

1. `Navbar`
2. `Hero`
3. `SkillEducation`
4. `SkillTools`
5. `Portofolio`
6. `Contact`
7. `Footer`

## Prinsip Project

- Clean code.
- Responsive design.
- Konsisten secara UI.
- Tidak over-engineering.
- Perubahan dilakukan bertahap dan aman.
- Setiap bugfix harus punya scope jelas.
- Setiap refactor harus punya alasan maintainability yang jelas.

## Batasan Wajib

- Jangan redesign total tanpa alasan kuat.
- Jangan tambah dependency jika tidak benar-benar perlu.
- Jangan mengubah file yang tidak berhubungan dengan task.
- Jangan hapus logic lama sebelum terbukti tidak dipakai.
- Jangan cleanup banyak area sekaligus.
- Jangan memasukkan `node_modules`, `dist`, `.git`, atau file cache ke ZIP hasil kerja.

## Definisi Selesai

Satu task dianggap selesai jika:

- Perubahan sesuai scope.
- File yang berubah jelas.
- Tidak ada file tidak relevan yang ikut berubah.
- Lint/build aman atau ada catatan jelas kenapa tidak bisa dites.
- Ada cara testing manual.
- Ada cara rollback.
- Output ZIP hanya berisi file yang berubah.
