# Miripa
Buat prompt AI dari foto, dengan fokus menjaga kemiripan wajah.

## Halaman
- Beranda: menu fitur
- Prompt Wajah: prompt dari 1-3 foto
- Identifikasi Desain: warna, font, layout, dan prompt dari screenshot

## 1. Ambil API key
Buka https://aistudio.google.com/apikey lalu buat key (ada paket gratis dengan batas pemakaian).

## 2. Upload ke GitHub
1. Ekstrak zip.
2. github.com > New repository > beri nama `miripa`.
3. Klik "uploading an existing file", seret **isi** folder (termasuk folder `api`; jika update, unggah semua file lagi agar tertimpa), lalu Commit.

Atau lewat terminal:

    git init && git add . && git commit -m "Miripa"
    git branch -M main
    git remote add origin https://github.com/USERNAME/miripa.git
    git push -u origin main

## 3. Deploy ke Vercel
1. vercel.com > Add New > Project > Import repo `miripa`.
2. Framework Preset: **Other**. Build command dikosongkan.
3. Environment Variables: `GEMINI_API_KEY` (wajib), `APP_PASSWORD` (disarankan, supaya orang lain tidak menghabiskan kuotamu), `GEMINI_MODEL` (opsional).
4. Deploy. Jika variabel diubah belakangan, lakukan Redeploy.

## Jalankan di komputer
    npx vercel dev
(isi `.env.local` dengan `GEMINI_API_KEY=...`)

## Batasan
Prompt membantu menjaga kemiripan tetapi tidak menjamin hasil identik. Selalu lampirkan foto asli di generator.
