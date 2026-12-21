# Portfolio · Laudza Atalla Harsono

Situs portofolio modern dengan **Next.js (App Router)**, **Tailwind CSS v4**, dan **three.js**.
Isinya 17 proyek Data Science & AI/ML dari bootcamp Dibimbing, dengan peta proyek 3D interaktif di bagian atas.

## Menjalankan di komputer
```bash
npm install
npm run dev      # buka http://localhost:3000
```

## Mengubah isi
Semua isi (profil, keahlian, proyek, warna bidang) ada di **`src/data/portfolio.json`**.
- Tambah proyek: salin satu objek di `projects`, ganti `title`, `slug` (unik, huruf kecil-dengan-strip), `category`, `image`, `description`, `details`, `link`, `tags`.
- Gambar proyek disimpan di `public/projects/`.
- Proyek otomatis muncul di grid, di peta 3D, dan mendapat halaman sendiri di `/projects/<slug>`.

## Deploy ke Vercel
1. Buka https://vercel.com/new dan pilih repo `portfolio-nextjs` (Import).
2. Framework terdeteksi otomatis sebagai Next.js, tidak perlu mengubah pengaturan apa pun. Klik **Deploy**.
3. Setiap push ke branch `main` akan otomatis memperbarui situsnya.

## Struktur
```
src/app/page.tsx                 # beranda: hero 3D, angka, proyek, tentang, kontak
src/app/projects/[slug]/page.tsx # halaman detail tiap proyek
src/components/Constellation.tsx # peta proyek 3D (three.js)
src/components/ProjectGrid.tsx   # filter bidang + pencarian
src/data/portfolio.json          # semua isi situs
```
