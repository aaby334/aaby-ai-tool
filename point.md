# Point Diskusi: Aaby Ai Tool
Terakhir diperbarui: 27 Desember 2026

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

## Keputusan
- Halaman: index.html (beranda), tool.html (satu form: foto wajah + desain opsional = satu prompt).
- Teknologi: HTML/CSS/JS tanpa build; api/generate.js + api/_gemini.js; common.js, app.js.
- Model: Google Gemini `gemini-3.8-flash` (ubah lewat GEMINI_MODEL). Env: GEMINI_API_KEY, APP_PASSWORD (opsional).
- Desain ditiru gayanya saja (tanpa logo, merek, teks, atau wajah orang di contoh).

## Status
- [x] Kode selesai, diuji dengan jawaban AI tiruan
- [x] Deploy ke Vercel (aaby-aitool.vercel.app), terhubung GitHub aaby334/aaby-ai-tool, GEMINI_API_KEY terpasang
- [x] File lama (wajah.html, desain.html, design.js, api/design.js) dihapus dari GitHub; project Vercel lama "miripa" dihapus
