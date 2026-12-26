# Aaby Ai Tool
Satu prompt dari foto wajah (1 sampai 6 orang) dan/atau contoh desain.
Tujuan: ChatGPT, Gemini, Midjourney.

## Halaman
- Beranda: index.html
- Buat Prompt: tool.html

## 1. Ambil API key
Buka https://aistudio.google.com/apikey lalu buat key (ada paket gratis dengan batas pemakaian).

## 2. Upload ke GitHub
1. Ekstrak zip.
2. github.com > New repository > beri nama `aaby-ai-tool`.
3. Klik "uploading an existing file", seret **isi** folder (termasuk folder `api`; jika update, unggah semua file lagi agar tertimpa), lalu Commit.

Atau lewat terminal:

    git init && git add . && git commit -m "Aaby Ai Tool"
    git branch -M main
    git remote add origin https://github.com/USERNAME/aaby-ai-tool.git
    git push -u origin main

Jika memperbarui versi lama, hapus di GitHub: `wajah.html`, `desain.html`, `design.js`, `api/design.js`.

## 3. Deploy ke Vercel
1. vercel.com > Add New > Project > Import repo `aaby-ai-tool`.
2. Framework Preset: **Other**. Build command dikosongkan.
3. Environment Variables: `GEMINI_API_KEY` (wajib), `APP_PASSWORD` (disarankan, supaya orang lain tidak menghabiskan kuotamu), `GEMINI_MODEL` (opsional).
4. Deploy. Jika variabel diubah belakangan, lakukan Redeploy.

## Jalankan di komputer
    npx vercel dev
(isi `.env.local` dengan `GEMINI_API_KEY=...`)

## Batasan
Prompt membantu menjaga kemiripan tetapi tidak menjamin hasil identik. Selalu lampirkan foto asli di generator.
