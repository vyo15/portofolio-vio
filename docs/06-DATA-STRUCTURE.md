# Data Structure

Dokumen ini menjelaskan rencana struktur data agar data statis tidak bercampur terlalu banyak di komponen UI.

Saat ini beberapa data masih hardcoded di komponen. Itu tidak salah untuk project kecil, tetapi jika data makin banyak, lebih maintainable jika dipindah ke `src/data/`.

## Target Folder

```text
src/data/
├─ portfolio.js
├─ skills.js
├─ tools.js
├─ education.js
├─ certificates.js
└─ socialLinks.js
```

Folder ini belum wajib dibuat sekaligus. Pindahkan data bertahap sesuai task.

## Prinsip Data

- Gunakan `id` unik.
- Gunakan nama field konsisten.
- Jangan simpan JSX rumit di data jika tidak perlu.
- Jangan hapus data sebelum tahu dipakai di mana.
- Jika data belum yakin masih dipakai, beri status `NEED_REVIEW`.

## Portfolio Data

Kandidat asal saat ini:

```text
src/components/portofolio/Portofolio.jsx
```

Target:

```text
src/data/portfolio.js
```

Struktur disarankan:

```js
export const portfolioItems = [
  {
    id: "landing-page-portfolio",
    title: "Landing Page Portofolio",
    description: "Landing page portofolio profesional menggunakan Tailwind CSS.",
    image: landingImg,
    link: "https://vyo15.github.io/portofolio-vio/",
    status: "ACTIVE",
  },
];
```

Catatan:

- Import gambar masih bisa dilakukan di data file.
- `PortfolioCard` sebaiknya hanya menerima props dan tidak menyimpan data project.

## Skills Data

Kandidat asal saat ini:

```text
src/components/skill/SkillSlider.jsx
```

Target:

```text
src/data/skills.js
```

Struktur disarankan:

```js
export const skills = [
  {
    id: "html",
    name: "HTML",
    icon: HtmlIcon,
    category: "Frontend",
    status: "ACTIVE",
  },
];
```

## Tools Data

Kandidat asal saat ini:

```text
src/components/skill/ToolSlider.jsx
```

Target:

```text
src/data/tools.js
```

Struktur disarankan:

```js
export const tools = [
  {
    id: "vscode",
    name: "VS Code",
    icon: VSCodeIcon,
    category: "Editor",
    status: "ACTIVE",
  },
];
```

## Education Data

Kandidat asal saat ini:

```text
src/components/skill/SkillLeft.jsx
```

Target:

```text
src/data/education.js
```

Struktur disarankan:

```js
export const formalEducation = [
  {
    id: "ubp-karawang",
    institution: "Universitas Buana Perjuangan Karawang",
    major: "S1 Teknik Informatika",
    year: "2022",
    status: "ACTIVE",
  },
];
```

## Certificates Data

Kandidat asal saat ini:

```text
src/components/skill/SkillLeft.jsx
```

Target:

```text
src/data/certificates.js
```

Struktur disarankan:

```js
export const certificates = [
  {
    id: "google-it-support",
    title: "Google IT Support Professional Certificate",
    provider: "Coursera",
    year: "2024",
    url: "https://...",
    status: "ACTIVE",
  },
];
```

## Social Links Data

Kandidat asal:

```text
src/components/Footer.jsx
src/components/Contact.jsx
```

Target:

```text
src/data/socialLinks.js
```

Struktur disarankan:

```js
export const socialLinks = [
  {
    id: "github",
    label: "GitHub",
    url: "https://github.com/...",
    icon: GithubIcon,
    status: "ACTIVE",
  },
];
```

## Urutan Aman Memisahkan Data

1. `portfolio.js` karena datanya jelas dan terlokalisir.
2. `skills.js` dan `tools.js` karena pola slider mirip.
3. `certificates.js` karena data panjang.
4. `socialLinks.js` jika ada duplikasi kontak/footer.
5. `education.js` jika ingin `SkillLeft.jsx` lebih bersih.

## Aturan Saat Memindahkan Data

Sebelum coding:

- Tunjukkan data mana yang akan dipindah.
- Tunjukkan file asal dan file target.
- Pastikan tampilan tidak berubah.
- Jangan refactor komponen besar bersamaan dengan data separation.

Setelah coding:

- Pastikan data tampil sama seperti sebelumnya.
- Pastikan import asset/icon benar.
- Jalankan lint/build jika memungkinkan.
