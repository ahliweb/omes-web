🇮🇩 Bahasa Indonesia · 🇬🇧 [English (source)](fastplaz-concepts.md)

<!-- i18n-source-hash: sha256:2e4433f210b2b844fabab8a393e28b72115551bad49f37587b0f84ee3ecf1522 -->

# Tampilan Control Center produk OMES-Web — konsep FastPlaz, arsitektur khusus repositori

## Kontrol dokumen
- **Versi:** v1.0.0
- **Diperbarui:** 2026-11-10
- **Status:** Arsitektur usulan / hanya riset; bukan fitur produksi.
- **Document Changeset:** Rujukan pertama dan pemetaan batas implementasi.
- **Issue pemilik:** [#39](https://github.com/ahliweb/omes-web/issues/39).

## Ringkasan dan baseline lokal yang terkonfirmasi
Produk turunan AWCMS-One dengan CMS/DB dan web landing sendiri. Sebagian identitas BjekMart warisan masih terdokumentasi di #19 yang terbuka; spesifikasi admin ada di #18.

## Maksud dan adaptasi kandidat
Klasifikasikan penyajian diagnostik developer/host yang hanya-baca sebagai observasi dengan sumber/kesegaran/izin, tanpa menduplikasi otoritas control-plane.

## Otoritas dan larangan
Jangan pernah menambahkan runtime agent, editor/chat IDE, eksekutor host, atau API shell sembarang ke web produk. AWCMS memiliki persetujuan bisnis/audit, OMES memiliki kendali host bertipe, dan Hermes memiliki runtime.

## Issue terkait yang ada dan anti-duplikasi
Arsitektur [#39](https://github.com/ahliweb/omes-web/issues/39); kebocoran identitas yang ada [#19](https://github.com/ahliweb/omes-web/issues/19) dan UX admin [#18](https://github.com/ahliweb/omes-web/issues/18).

## Enam skenario validasi konkret
1. Kesehatan host menampilkan sumber dan stempel waktu, bukan status live karangan.
2. Postur ACP yang basi/tidak diketahui terlihat jelas sebagai tidak diketahui.
3. Tenant A tidak dapat melihat bukti operasi tenant B.
4. UI persetujuan bisnis tidak menjalankan shell.
5. Halaman publik landing tidak pernah membuka diagnostik server.
6. Identitas template warisan dikoreksi di bawah #19, bukan lewat issue duplikat.

## Pemeriksaan usulan dan bukti uji
Validasi pemeriksaan role/tenant, kesegaran status, tanpa perintah host langsung; subtree `apps/cms` yang ada hanya diperbarui menurut aturan sinkronisasi upstream.

## Peluncuran / serah terima
Gunakan ulang #19 dan #18; jangan memulai dasbor baru. Dokumen produk harus menggambarkan kode yang berjalan saat ini secara akurat.

## Rujukan sumber dan batasannya
Dokumen ini mengambil **hanya konsep** dari [FastPlaz](https://github.com/fastplaz/fastplaz): [MCP/AI Agent Plane](https://github.com/fastplaz/fastplaz/blob/master/docs/MCP.md), [alur kerja IDE](https://github.com/fastplaz/fastplaz/blob/master/docs/AI_AGENT_by_FASTPLAZ.md), dan [konsep operator mandiri](https://github.com/fastplaz/fastplaz/blob/master/docs/STANDALONE-deployment.md). Tidak ada Pascal, Lazarus, CGI, mesin MVC/tema, atau penyalinan kode sumber. [Teks lisensi FastPlaz](https://github.com/fastplaz/fastplaz/blob/master/LICENSE.txt) tidak menunjukkan izin kode sumber yang eksplisit; hanya implementasi independen.

## Invarian rekayasa lintas-portofolio
Menerapkan **standar lintas-portofolio internal**, bersama AGENTS, ADR, CONTRIBUTING, dan realitas kode repositori ini. **Gerbang 9 (Definition of Ready lintas-spesifikasi)** yang disetujui manusia mendahului kode fitur produksi; **Gerbang 15 (kesiapan rilis)** yang disetujui manusia mendahului produksi. Satu issue/branch/PR per lingkup atomik. Jangan pernah menyajikan spesifikasi, pemeriksaan dokumentasi yang hijau, atau riset sebagai fungsionalitas produksi yang berjalan.

Konektor MCP/alat lokal, bila pernah diperlukan: loopback atau IPC terautentikasi, pembatasan host/Origin untuk HTTP, kredensial bercakupan yang dirotasi, perlindungan path kanonik dan symlink, tingkat persetujuan baca/tulis/destruktif, tanpa shell sembarang, tanpa akses SQL/DB mentah/rahasia secara bawaan, sumber daya/waktu/pembatalan terbatas, kebijakan pada runtime alat/OS yang sebenarnya, gagal-tertutup untuk yang tidak dikenal, dan log yang disamarkan. Persetujuan manusia untuk perubahan otorisasi, konfigurasi produksi, atau data sensitif.

## Rujukan regulasi dan kontrol yang relevan
Evaluasi keberlakuan, bukan kepatuhan lewat pernyataan: UU 27/2022 (PDP), PP 71/2019 (PSTE), Perpres 95/2018 bila SPBE berlaku; ISO/IEC 27001, 27002, 27005, 27017, 27018, 27034, 27701, ISO 22301, ISO/IEC 20000-1, ISO/IEC 42001, ISO/IEC 15408; OWASP LLM/Agentic Security, NIST AI RMF. Peroleh bukti kontrol independen dan edisi yang berlaku sebelum klaim sertifikasi apa pun.

## Rubrik bukti penerimaan
Untuk tindak lanjut apa pun: tautkan spesifikasi/ADR dan issue pemilik; catat commit sumber, versi toolchain/runtime, perintah yang dijalankan, galat/hasil aktual, uji akses yang ditolak, dan SHA bukti. Tandai pemeriksaan yang tidak dijalankan sebagai **NOT EXECUTED**. Persetujuan dan status publikasi/deployment adalah hal yang berbeda. Tidak ada data pribadi sensitif atau rahasia produksi di prompt, log, atau artefak GitHub.

## Changelog
- **v1.0.0 — 2026-11-10:** Mendokumentasikan batas adopsi berbasis bukti dan khusus repositori, enam kasus praktis, dan rubrik penerimaan.
