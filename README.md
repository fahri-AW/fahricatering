# Shafata Catering

Website catering berbasis Next.js 15, TypeScript, Tailwind CSS 4, PostgreSQL, dan Prisma 6. Data produk, kategori, pesanan, testimoni, galeri, dan pengaturan bisnis disimpan di PostgreSQL. Seed katalog di bawah adalah **konten contoh**; sesuaikan harga, isi paket, dan foto sebelum website dipublikasikan. Tidak ada testimoni pelanggan contoh agar ulasan yang tampil berasal dari pelanggan sungguhan.

## Prasyarat

- Node.js 20.9 atau lebih baru
- PostgreSQL 14 atau lebih baru (lokal, Neon, Supabase, atau layanan PostgreSQL kompatibel)
- Nomor WhatsApp bisnis aktif untuk menerima pesanan

## Menjalankan lokal

1. Salin `.env.example` menjadi `.env` dan isi `DATABASE_URL`, `AUTH_SECRET`, `ADMIN_EMAIL`, dan `ADMIN_PASSWORD`. `AUTH_SECRET` harus nilai acak rahasia minimal 32 karakter. Jangan commit `.env`.
2. Buat database PostgreSQL bernama `shafata_catering` atau ubah `DATABASE_URL` sesuai database Anda.
3. Jalankan `npm install`.
4. Jalankan `npm run db:generate`.
5. Jalankan `npm run db:deploy` untuk menerapkan migrasi. Saat mengembangkan skema lokal, gunakan `npm run db:migrate`.
6. Jalankan `npm run db:seed` untuk kategori dan menu contoh, galeri contoh, pengaturan awal, dan akun admin yang di-hash dari variabel environment. Seed aman dijalankan ulang.
7. Jalankan `npm run dev` lalu buka `http://localhost:3000`. Dashboard tersedia di `/admin`.

Ganti nama pengguna dan kata sandi contoh di `.env` **sebelum** seed. Akun admin dibuat hanya jika kedua variabel tersedia. Seed tidak mengganti kata sandi admin yang sudah ada. Isi nomor WhatsApp di `.env` atau melalui Dashboard → Pengaturan. Dashboard menerima nomor dalam format internasional tanpa tanda `+`, misalnya nomor milik bisnis Anda. Alamat, Instagram, email, dan URL embed Google Maps dapat dimasukkan lewat dashboard.

## Deploy ke Vercel

1. Buat proyek PostgreSQL terkelola dan siapkan connection string yang dapat diakses dari Vercel. Pada pooler, gunakan URL runtime yang sesuai provider.
2. Impor repositori ke Vercel dan set `DATABASE_URL`, `AUTH_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, dan `NEXT_PUBLIC_SITE_URL` sebagai environment variables. Tambahkan `WHATSAPP_NUMBER` bila ingin tersedia sejak seed. Pastikan variabel database tersedia pada **Production Build**.
3. `vercel.json` menjalankan migrasi Prisma dan seed sebelum build Next.js. Migrasi hanya menerapkan perubahan yang belum ada; seed aman diulang dan tidak menimpa produk/pengaturan yang sudah ada. Isi `ADMIN_EMAIL` dan `ADMIN_PASSWORD` agar akun admin awal dibuat.
4. Pastikan semua harga, minimum order, foto berizin, kontak, alamat, privasi, dan zona layanan sudah diperbarui.

`AUTH_SECRET` adalah rahasia server saja. `NEXT_PUBLIC_SITE_URL` harus menggunakan URL kanonis HTTPS saat live agar metadata dan sitemap benar.

## Fitur yang tersedia

- Homepage, tentang, menu dengan pencarian/filter/sort harga, detail paket, galeri kategori, kontak, dan formulir pemesanan.
- Pemesanan divalidasi terhadap harga, status, dan jumlah minimum produk dari database; total dihitung ulang di server. Pesanan disimpan sebelum ringkasan WhatsApp dibuka.
- Dashboard admin dengan sesi JWT HttpOnly, password bcrypt, perlindungan halaman/API, ringkasan order, status order, produk, kategori, galeri, testimoni, dan informasi bisnis.
- SEO metadata/Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD LocalBusiness, gambar Next.js, dan tata letak responsif.

## Catatan keamanan operasional

Login dan endpoint order menerapkan pembatasan percobaan per IP pada proses aplikasi. Map pembatas ini bersifat lokal proses; untuk deployment multi-instance Vercel, aktifkan rate limiting terdistribusi di lapisan edge/WAF (misalnya provider Redis-compatible) sebelum menerima trafik publik. Gunakan HTTPS, rahasia unik, backup PostgreSQL, dan provider penyimpanan gambar tepercaya. Upload file gambar tidak diaktifkan; dashboard menerima URL HTTPS gambar, dibatasi ke host gambar yang diizinkan.

## Verifikasi

`npm run build` membangun aplikasi produksi. Sebelum deployment, jalankan setup database dan seed di atas, lalu verifikasi login, CRUD dashboard, order dari produk sampai WhatsApp, navigasi mobile, kontak, dan gambar pada URL staging. Tes endpoint admin memerlukan sesi admin dan database PostgreSQL.

Pengujian otomatis lokal: `npm test` menjalankan unit test utilitas dan skema input; `npm run typecheck` memeriksa TypeScript.
