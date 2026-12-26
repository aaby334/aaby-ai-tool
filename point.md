# Point Diskusi: Proyek Miripa
Terakhir diperbarui: 27 Desember 2026

## Cara melanjutkan di akun lain
Unggah file ini beserta `miripa.zip` ke chat baru, lalu tulis: "Lanjutkan proyek ini sesuai point.md".

## Permintaan
1. Aplikasi generate prompt AI dari gambar, dengan hasil wajah lebih mirip foto asli.
2. Bisa di-upload ke GitHub dan di-deploy ke Vercel.
3. Meniru gaya desain referensi (web "Enblox": latar putih, gradasi oranye-pink-ungu, judul sans tebal + serif miring, tombol pil, 3 kolom, blok gradasi).
4. Setiap poin diskusi dicatat di point.md, terutama sebelum limit token.

## Keputusan
- Nama: Miripa (bisa diganti). Gaya mengikuti referensi, nama dan isi dibuat sendiri.
- Teknologi: HTML/CSS/JS tanpa build + 1 serverless function (`api/generate.js`).
- AI pembaca foto: Google Gemini, default `gemini-3.8-flash` (bisa diganti lewat `GEMINI_MODEL`).
- Kemiripan: foto asli wajib dilampirkan di generator; prompt berisi "identity lock" + detail wajah; bisa 1-3 foto.
- API key disimpan di Environment Variables Vercel; `APP_PASSWORD` opsional.

## Status
- [x] Kode aplikasi dan README
- [ ] Buat API key, upload ke GitHub, deploy ke Vercel (dilakukan pengguna)
- [ ] Uji dengan foto asli setelah deploy

## Ide lanjutan
- Ganti nama/warna, tambah gaya, riwayat prompt.
