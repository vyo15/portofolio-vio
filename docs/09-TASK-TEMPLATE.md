# Task Template

Gunakan template ini setiap kali membuat task baru untuk ChatGPT.

## Template Singkat

```md
Baca dan ikuti docs berikut:
- docs/01-PROJECT-BRIEF.md
- docs/02-AI-WORKFLOW-RULES.md
- docs/03-ARCHITECTURE.md
- docs/09-TASK-TEMPLATE.md

Task sekarang:
[Jelaskan task]

Tipe task:
Bugfix / Refactor / Cleanup / UI Improvement / Performance / Documentation / Feature kecil

Batasan:
- Jangan langsung coding.
- Jangan ubah file di luar scope.
- Jangan tambah dependency kecuali wajib.
- Jangan hapus kode yang belum terbukti tidak dipakai.
- Berikan review dan rencana dulu.
```

## Template Lengkap

```md
# Task

[Jelaskan task yang ingin dikerjakan]

## Tipe Task

Pilih salah satu:

- Bugfix
- Refactor
- Cleanup
- UI improvement
- Performance
- Documentation
- Feature kecil

## Tujuan

[Jelaskan hasil yang diinginkan]

## Konteks

[Jelaskan kondisi sekarang, bug, atau alasan task ini diperlukan]

## Batasan

- Jangan ubah file di luar scope.
- Jangan redesign total.
- Jangan tambah dependency kecuali benar-benar perlu.
- Jangan hapus kode yang belum terbukti tidak dipakai.
- Jangan refactor besar jika task hanya bugfix kecil.

## File yang Diduga Terkait

- [isi jika tahu]
- Jika tidak tahu, ChatGPT wajib audit dulu.

## Ekspektasi Sebelum Coding

ChatGPT harus memberikan:

- Pemahaman task.
- File relevan.
- Masalah yang ditemukan.
- Risiko.
- Rencana kerja.
- Saran teknis terbaik.

## Ekspektasi Setelah Coding

ChatGPT harus memberikan:

- Ringkasan perubahan.
- Daftar file berubah.
- Alasan perubahan.
- Cara testing.
- Hasil lint/build jika bisa.
- Risiko tersisa.
- Cara rollback.
- ZIP hanya file yang berubah.

## Checklist Validasi

- `npm run lint`
- `npm run build`
- Test mobile
- Test desktop
- Test section terkait
- Cek console browser
```

## Template Bugfix

```md
Bug:
[Jelaskan bug]

Langkah reproduksi:
1.
2.
3.

Ekspektasi:
[Harusnya seperti apa]

Kondisi saat ini:
[Sekarang seperti apa]

Area terdampak:
[Section/component jika tahu]

Ikuti:
- docs/07-BUG-FIX-WORKFLOW.md
- docs/02-AI-WORKFLOW-RULES.md

Jangan coding sebelum memberi diagnosis dan rencana fix.
```

## Template Cleanup Overcode

```md
Saya ingin cleanup overcode/unused code pada area berikut:
[isi area]

Ikuti:
- docs/08-CLEANUP-PLAN.md
- docs/02-AI-WORKFLOW-RULES.md

Aturan:
- Jangan hapus dulu.
- Audit dulu.
- Beri bukti kandidat unused.
- Pisahkan ACTIVE, REVIEW_UNUSED, LEGACY, TODO_CLEANUP, NEED_REVIEW.
- Tunggu persetujuan sebelum eksekusi.
```

## Template Refactor

```md
Saya ingin refactor bagian berikut agar lebih maintainable:
[isi bagian/file/component]

Tujuan:
- Mengurangi duplikasi.
- Membuat kode lebih mudah dibaca.
- Tidak mengubah tampilan besar-besaran.

Ikuti:
- docs/04-COMPONENT-GUIDE.md
- docs/06-DATA-STRUCTURE.md
- docs/02-AI-WORKFLOW-RULES.md

Jangan coding sebelum menjelaskan risiko dan rencana perubahan.
```
