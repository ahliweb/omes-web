🇮🇩 Bahasa Indonesia · 🇬🇧 [English (source)](ai-quality-adoption.md)

<!-- i18n-source-hash: sha256:ebee973d767f8df5366ed938ef27b6aa25628995444da9427c3f0fc58d0061ce -->

# Kualitas keluaran AI dan adopsi konsep eksternal

## Metadata

- Versi: `v1.0.1`
- Terakhir diperbarui: `2026-12-16`
- Changeset: `Cakupan dikoreksi (CMS milik produk), kata gerbang sesuai repositori, dan kata lisensi hanya-konsep; menambahkan cermin bahasa Indonesia.`

## Cakupan dan status

omes-web adalah situs produk OMES yang publik, CMS AWCMS milik produk beserta basis datanya (`apps/cms`, subtree upstream yang tidak diubah profil ini) dan storefront Astro (`apps/storefront`). Profil ini hanya dokumentasi dan tidak mengubah kode, dependensi, maupun runtime. Ikuti AGENTS.md dan ADR yang ada. Perubahan di bawah `apps/cms` mengikuti AGENTS.md "The subtree embed"; profil ini tidak menambah kewajiban di sana. Dokumen ini berdiri sendiri: tidak bergantung pada, dan tidak memberi, prosedur atau izin di luar repositori ini.

## Prosedur yang berlaku

Tinjau halaman landing produk Astro, salinan pemasaran yang faktual, CTA nyata, aksesibilitas, rujukan visual, dan perilaku responsif. Untuk pekerjaan API dan cloud, termasuk `apps/cms`, terapkan langkah 2 di bawah. Tidak ada klaim benchmark atau kemampuan agent yang tidak didukung.

1. Tetapkan tugas, pengguna, kriteria penerimaan, stack yang disetujui, dan otoritas. Untuk UI wajib ada arahan desain dan kontrol nyata; periksa keyboard, aksesibilitas, tata letak responsif, status loading/kosong/galat/izin, dan klaim yang jujur. Untuk komentar, pertahankan alasan, pemberitahuan hukum, dan invarian; tanpa suntingan kode yang dieksekusi pada tinjauan khusus komentar.
2. Untuk tugas API/cloud gunakan kontrak terkini, validasi input, otorisasi, isolasi, retry/timeout, penanganan rahasia, dan uji negatif. Jangan menerapkan aturan gaya visual pada pekerjaan backend/data/infra/uji saja.
3. Untuk tugas pembelajaran/media/pengetahuan, verifikasi fakta, hak, klasifikasi data, provenance, reproduksibilitas, dan tinjauan manusia. Jangan menyalin ekspresi yang dilindungi, komputasi berbayar, atau eksekusi eksternal tanpa otorisasi.
4. Catat PASS / FAIL / NOT RUN / N/A per pemeriksaan yang berlaku, bukti, lingkungan, tingkat keparahan, dan perbaikan; N/A wajib beralasan. FAIL/NOT RUN pada pemeriksaan wajib memblokir kesiapan. Jalankan pemeriksaan bawaan tanpa melemahkannya; tinjauan independen dan CI wajib mendahului merge. Tidak ada perubahan produksi atau runtime.

Implementasi mendatang tunduk pada gerbang 9 dan 15 dari alur pengembangan produk repositori ini (AGENTS.md), gerbang `audit:*`, dan tinjauan yang diwajibkan. Dokumen ini tidak menyetujui gerbang apa pun dan tidak mencatat UAT maupun otorisasi hukum.

## Sumber dan lisensi

Adopsi hanya-konsep; tidak ada yang diimpor.

- Anti-Slop (https://github.com/miqdadbadjuber/anti-slop), MIT, Copyright (c) 2026 Miqdad Badjuber, diperiksa 2026-12-16: tujuh skill dibaca hanya sebagai konsep. Tidak ada berkas, teks aturan, prompt, atau aset yang disalin atau diimpor.
- Repositori akun publik davidalfasunarna (daftar: https://github.com/davidalfasunarna?tab=repositories, diperiksa 2026-12-16) dibaca hanya sebagai konsep; tidak ada yang diimpor. 3d-engineering-video-claude-skills berlisensi GPL-3.0: tidak ada kode, prompt, atau teks skill yang boleh disalin ke sini. Repositori tanpa lisensi yang dinyatakan tidak memberi hak menyalin. social-media (MIT) hanya dirujuk sebagai konsep. http-deep-linking adalah repositori kosong dan bukan bukti implementasi apa pun.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) dan [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) dipakai sebagai kosakata dan daftar periksa. ISO/IEC 25010 dan ISO/IEC 27001/27002/27005 hanya disebut sebagai kosakata. Dokumen ini tidak mengklaim pemetaan, kesesuaian, atau sertifikasi dan tidak menyalin teks ISO.
- Sebelum impor vendor mendatang: pin revisi, audit dependensi dan lisensi, pertahankan pemberitahuan, dan catat provenance.

## Changelog

### 2026-12-16 - v1.0.1

- Cakupan, kata gerbang, dan kata lisensi dikoreksi; menambahkan cermin bahasa Indonesia dan baris indeks.

### 2026-12-16 - v1.0.0

- Add task-specific evidence-first quality guidance.
