# Docs Portfolio Vio

Folder `docs/` ini dibuat sebagai pusat aturan, konteks, workflow, dan catatan pengembangan project portfolio.

Tujuan utamanya adalah agar project tetap:

- rapi,
- konsisten,
- mudah dimaintain,
- user friendly,
- aman dikerjakan bertahap bersama ChatGPT,
- tidak berubah ke file yang tidak relevan saat bugfix/refactor.

## Urutan Baca yang Disarankan

Jika ingin mulai kerja dengan ChatGPT, baca atau kirim konteks docs ini secara urut:

1. `01-PROJECT-BRIEF.md`
2. `02-AI-WORKFLOW-RULES.md`
3. `03-ARCHITECTURE.md`
4. `09-TASK-TEMPLATE.md`

Jika sedang bugfix, tambahkan:

- `07-BUG-FIX-WORKFLOW.md`
- `10-KNOWN-ISSUES.md`

Jika sedang cleanup/refactor, tambahkan:

- `04-COMPONENT-GUIDE.md`
- `06-DATA-STRUCTURE.md`
- `08-CLEANUP-PLAN.md`

## Cara Pakai Saat ChatGPT Mengerjakan Project

Gunakan pola ini:

```text
Baca dan ikuti docs berikut:
- docs/01-PROJECT-BRIEF.md
- docs/02-AI-WORKFLOW-RULES.md
- docs/03-ARCHITECTURE.md
- docs/09-TASK-TEMPLATE.md

Task sekarang:
[isi task spesifik]
```

## Prinsip Utama

Jangan langsung coding.

Setiap task harus melewati alur:

```text
Audit → Review → Rencana → Coding → Validasi → ZIP file berubah saja
```

## Daftar Docs

| File | Fungsi |
| --- | --- |
| `01-PROJECT-BRIEF.md` | Konteks utama project. |
| `02-AI-WORKFLOW-RULES.md` | Aturan kerja wajib untuk ChatGPT. |
| `03-ARCHITECTURE.md` | Struktur folder, alur app, dan batasan perubahan. |
| `04-COMPONENT-GUIDE.md` | Aturan komponen, naming, komentar, status kode. |
| `05-UI-UX-GUIDE.md` | Panduan tampilan agar konsisten dan user friendly. |
| `06-DATA-STRUCTURE.md` | Rencana struktur data agar tidak hardcoded di UI. |
| `07-BUG-FIX-WORKFLOW.md` | Cara menganalisis dan memperbaiki bug. |
| `08-CLEANUP-PLAN.md` | Rencana cleanup overcode/unused/legacy. |
| `09-TASK-TEMPLATE.md` | Template untuk task baru. |
| `10-KNOWN-ISSUES.md` | Catatan masalah yang terdeteksi dari project saat ini. |
| `11-CHANGELOG.md` | Catatan perubahan penting. |
