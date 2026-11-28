# Portofolio Euro Andri Setiawan

Portofolio pribadi berbasis React yang menampilkan perkenalan, proyek, keterampilan, pendidikan, dan kontak.

## Teknologi

- React 19 (Create React App)
- Tailwind CSS 3
- AOS (animate on scroll)

## Menjalankan secara lokal

```bash
npm install
npm start
```

Aplikasi tersedia di `http://localhost:3000`.

## Perintah lain

```bash
npm test        # menjalankan tes
npm run build   # membuat bundle produksi di folder build/
```

## Struktur

```text
public/                 Aset statis (gambar proyek, ikon, favicon, manifest)
src/components/         Bagian halaman (Navbar, Home, About, Projects, Skills, Education, Contact, Footer)
src/index.css           Tailwind + gaya dasar
tailwind.config.js      Konfigurasi tema Tailwind
```

Konten proyek dan keterampilan saat ini didefinisikan langsung di masing-masing komponen di `src/components/`.

## Deploy

Versi produksi di-deploy ke Vercel: <https://euroandri-portofolio.vercel.app>
