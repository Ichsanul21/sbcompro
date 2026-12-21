# PT Syukur Bersaudara — Company Profile

Landing page satu halaman untuk company profile **PT Syukur Bersaudara**, galangan kapal & shipyard di Samarinda, Kalimantan Timur.

Desain mengadaptasi bahasa visual dari referensi deck `comprosyukurbersaudara.jpg`: hero foto kapal dengan potongan melengkung, kartu angka besar, timeline, peta jaringan, panel mutu, dan penutup tiga foto lengkung. Setiap section **full-bleed kiri-kanan** dan ditumpuk seperti stacked card: bagian atas section berikutnya menyelip di bawah sudut bawah membulat section sebelumnya—tanpa celah kosong—dengan shadow merah tipis yang jatuh ke section di bawahnya. Footer menutup halaman tanpa sudut membulat. Hero menempel dari tepi atas halaman sehingga area di belakang navbar putih menyatu dengan hero. Latar section bergantian putih, surface, dan pita navy penuh dengan aksen merah brand; konten diatur oleh `.section-inner` agar tetap nyaman dibaca di layar lebar. Hero memakai judul **PT Syukur Bersaudara** dan tidak ada daftar isi. Seluruh teks dan angka memakai data PT Syukur Bersaudara, bukan konten perusahaan pada gambar referensi.

- **Warna & logo**: diambil dari platform internal galangan (`galangan.alk-tech.my.id`) — logo SB merah `#F40001`, navy `#0F172A`, aksen merah, surface `#F8F9FB`, panel maroon gelap.
- **Foto**: stok berlisensi Pexels (lihat `CREDITS.md`), bukan dokumentasi proyek perusahaan dan tidak diklaim sebagai foto asli. Foto ilustrasi diberi penanda.
- **Font**: Plus Jakarta Sans + JetBrains Mono, di-self-host melalui `@fontsource-variable` (tanpa request ke Google Fonts).
- **Repo**: https://github.com/Ichsanul21/sbcompro

## Menjalankan

Butuh Node.js 20.19+ (disarankan Node 22 LTS).

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + build produksi ke dist/
npm run preview   # cek hasil build
```

## Script lain

| Script | Fungsi |
|---|---|
| `npm run assets` | Unduh ulang foto Pexels, buat WebP, logo, ikon, dan peta Indonesia |
| `npm run og` | Render ulang `public/og-image.jpg` (butuh dev server berjalan di port 5173) |
| `npm run qa` | Cek otomatis: anchor, gambar, menu mobile, skip-link, overflow, reduced motion (butuh dev server) |

Script `qa` dan `og` memakai Google Chrome lokal di `C:/Program Files/Google/Chrome/Application/chrome.exe`. Ubah lewat environment variable `CHROME_PATH` bila lokasinya berbeda, dan `BASE_URL` bila server berjalan di port lain (default `http://127.0.0.1:5173`).

## Struktur

```text
public/
  images/                 Foto stok WebP + indonesia-map.webp
  logo-sb.png             Logo PT Syukur Bersaudara (dari galangan.alk-tech.my.id)
  favicon.png, apple-touch-icon.png, icon-512.png
  og-image.jpg            Gambar Open Graph 1200×630
scripts/
  fetch-assets.mjs        Sumber & konversi aset foto
  build-map.mjs           Peta Indonesia dari Natural Earth (domain publik)
  build-og.mjs            Generator OG image
  qa.mjs                  Pemeriksaan kualitas berbasis Playwright
src/
  data/content.ts         Semua teks, angka, kontak, tautan, dan daftar section
  components/             Navbar, Reveal, SlideMeta (heading & arrow)
  sections/               Hero, VisionMission, CompanyOverview, CompanyHistory,
                          BusinessAreas, CoreCompetencies, Achievements, GlobalNetwork,
                          QualityCertification, Closing
  index.css               Token warna Tailwind v4, font, komponen dasar, animasi
```

## Mengubah konten

Hampir semua konten ada di `src/data/content.ts`: nama perusahaan, alamat, telepon, tautan LinkedIn, visi/misi/nilai, fakta overview, timeline, layanan, kompetensi, tonggak, jaringan, mutu, dan penutup.

Untuk menambah WhatsApp/email resmi nanti: tambahkan di `company`, lalu pasang tombol di `Hero`/`Closing`. Saat ini CTA utama memakai telepon `+62 811-5524-456` dan tautan LinkedIn karena keduanya data publik yang tersedia.

## Section & anchor

| Anchor | Section |
|---|---|
| `#top` | Hero — PT Syukur Bersaudara |
| `#visi-misi` | Vision & Mission |
| `#tentang` | Company Overview |
| `#sejarah` | Company History |
| `#layanan` | Business Areas |
| `#kompetensi` | Core Competencies |
| `#tonggak` | Achievements & Performance |
| `#jaringan` | Global Network |
| `#mutu` | Quality & Certification |
| `#kontak` | Contact / Closing |

## Sumber data & catatan

Data publik yang dipakai:

- Profil LinkedIn PT Syukur Bersaudara (berdiri 2002, naungan PT Bunga Teratai Group, visi & misi, galangan Jl. Olah Bebaya, "ratusan customer").
- Google Maps (titik lokasi resmi dari perusahaan):
  - Kantor Pusat "PT. Syukur Bersaudara" — Jl. Mulawarman No. 23, Pelabuhan, Kec. Samarinda Kota, Samarinda, Kalimantan Timur 75242 (`-0.5028313, 117.1524454`).
  - Galangan "PT Syukur Bersaudara Shipyard" — Jl. Olah Bebaya, Kel. Pulau Atas, Kec. Sambutan, Kota Samarinda, Kalimantan Timur 75251 (`-0.5552025, 117.2042087`).
  - Tautan Google Maps untuk kedua lokasi tersimpan di `mapsOffice` dan `mapsShipyard` pada `src/data/content.ts`.
- Blog perusahaan `syukurbersaudara13.blogspot.com` (latar belakang, slipway 3–4 kapal, area airbag 4 barge 365 ft—publikasi 2016).
- Metronews, 3 September 2023 — keel laying Hull 73, 75, 78; produksi unit ke-78; pengawasan BKI & KSOP Samarinda; kesiapan pasar domestik & luar negeri.
- Instagram location page — telepon `+62 811-5524-456`.
- Website lama `syukurbersaudara.com` sudah tersuspensi, jadi tidak ditautkan.

Catatan sebelum go-live:

- Angka fasilitas (3–4 kapal, 4 barge 365 ft) berasal dari publikasi 2016 dan diberi catatan kaki di halaman; konfirmasi ulang bila ada angka terbaru.
- Section mutu tidak menampilkan sertifikat apa pun; panel kanan berisi "Komitmen Mutu" (BKI & KSOP) agar tidak menyesatkan.
- Peta jaringan bersifat ilustratif dan di-zoom ke wilayah Indonesia: Samarinda sebagai hub, pasar domestik, dan kesiapan melayani pasar internasional. Panel Fokus Pasar & Mitra tampil di kanan peta pada layar lebar dan di bawah peta pada layar kecil.
- Foto adalah ilustrasi stok; ganti dengan foto asli perusahaan bila tersedia.
- Domain final: `https://syukurbersaudara.id/`. URL absolut domain ini dipakai di `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD), `public/robots.txt`, dan `public/sitemap.xml`. Jika domain berubah, ganti di keempat tempat itu.
- Metadata Open Graph (`og:image: https://syukurbersaudara.id/og-image.jpg`, 1200×630, ~184 KB) dipakai WhatsApp untuk menampilkan banner preview saat link di-share. WhatsApp tidak memakai favicon untuk preview link dan tidak menerima path relatif. Jika preview lama masih ter-cache, tambahkan query unik saat share (mis. `https://syukurbersaudara.id/?v=2`) atau ubah URL `og:image` menjadi `.../og-image.jpg?v=2`.

## Deploy

`npm run build` menghasilkan situs statis di `dist/`. Bisa diunggah ke Vercel, Netlify, Cloudflare Pages, GitHub Pages (root domain), atau hosting statis lain. Semua aset memakai path absolut dari root (`/images/...`).
