# Point Diskusi: Aaby Ai Tool
Terakhir diperbarui: 31 Desember 2026

## Cara melanjutkan di akun lain
Unggah file ini beserta `aaby-ai-tool.zip`, lalu tulis: "Lanjutkan proyek ini sesuai point.md".

## Riwayat permintaan
1. App generate prompt AI dari gambar agar wajah hasil lebih mirip foto asli; bisa ke GitHub dan Vercel.
2. Gaya desain mengikuti referensi (putih, gradasi oranye-pink-ungu, sans tebal + serif miring, tombol pil).
3. Catat setiap poin diskusi di point.md, terutama sebelum limit token.
4. Tambah identifikasi desain; fitur prompt tidak di beranda; skeleton loading.
5. Identifikasi desain dipakai untuk prompt AI agar hasil generate desainnya mirip.
6. Fitur desain digabung dengan fitur wajah (satu fitur, bukan dua).
7. Nama web diganti menjadi "Aaby Ai Tool".

8. Deteksi 2 wajah atau lebih.
9. UI/UX diperbarui mengikuti referensi kedua (web "carty": hero gelap, tombol lime, kartu gradasi, lencana bulat, kartu fitur, nomor 01/02), untuk HP dan Windows.
10. Rombak tampilan + SEO (27 Desember 2026 malam): identitas folder biru brand (#54C6EB–#6ED6FD) + charcoal #201E1F, hero folder berisi slot foto→prompt, gaya carty/lime/gradasi pelangi/lencana berputar dibuang. Copy Bahasa Indonesia natural. SEO: title keyword "generate prompt AI dari foto wajah", meta description, canonical, OG/Twitter, og.svg + og.png 1200×630, favicon.svg, robots.txt, sitemap.xml, satu H1 per halaman, JSON-LD WebApplication + FAQ (FAQ tampil juga di beranda), lang="id". Fungsi generate, multi-face, pengaman anak/izin, dan fallback Gemini di api/ tidak disentuh; ID/class hook JS dipertahankan, node --check lolos.

## Keputusan
- Multi-wajah: maks. 5 foto / 6 orang; tiap orang punya detail sendiri, wajah potongan ditampilkan di hasil.
- Opsi Flux/Stable Diffusion dan negative prompt dihapus (model itu bisa dijalankan sendiri tanpa filter konten).
- Pengaman: izin semua orang; jika ada anak, pakaian asli dipertahankan dan pose romantis ditolak.
- Nama, logo, dan isi dari referensi desain tidak disalin.
- Halaman: index.html (beranda), tool.html (satu form: 1 foto subjek + 2 foto style = satu prompt). Foto subjek = identitas persis. Foto kedua copy style/desain: teks persis, warna, latar, elemen, layout, tipografi, baju/kalung/aksesori/pose/detail tubuh/background, bukan wajahnya. Nama brand/logo ditulis teks biasa, logo mark tidak dibuat ulang. Prompt hasil memerintahkan lampir urut di Gemini: foto subjek dulu, foto style kedua, wajah persis dari foto pertama.
- Teknologi: HTML/CSS/JS tanpa build; api/generate.js + api/_gemini.js; common.js, app.js.
- Model: Google Gemini `gemini-3.8-flash` (ubah lewat GEMINI_MODEL). Env: GEMINI_API_KEY, APP_PASSWORD (opsional).
- Desain ditiru gayanya saja (tanpa logo, merek, teks, atau wajah orang di contoh).

## Status
- [x] Kode selesai, diuji dengan jawaban AI tiruan
- [x] Deploy ke Vercel (aaby-aitool.vercel.app), terhubung GitHub aaby334/aaby-ai-tool, GEMINI_API_KEY terpasang; fallback model gemini-3.5-flash-lite + timeout 25s/model di api/_gemini.js
- [x] File lama (wajah.html, desain.html, design.js, api/design.js) dihapus dari GitHub; project Vercel lama "miripa" dihapus
- [x] Rombak tampilan folder biru + SEO dasar (title/meta/canonical/OG/robots/sitemap/JSON-LD/FAQ) di-push ke main dan terverifikasi live (halaman, robots, sitemap, og.svg 200)
- [ ] og.png 1200×630 sudah dibuat lokal tetapi belum ikut ter-push (snapshot GitHub Muse hanya file teks UTF-8); og:image sementara memakai og.svg. Unggah og.png lewat web GitHub lalu ganti og:image/twitter:image ke og.png bila mau pratinjau WhatsApp/Facebook tampil
- [ ] Generate live tidak dites ulang pada rombak ini (hemat kuota Gemini); yang dites syntax JS + hook ID/class
- [x] Urutan foto subjek (pertama) + foto style (kedua) diterapkan 31 Desember 2026; slot bernama "Foto subjek", bukan foto wajah
