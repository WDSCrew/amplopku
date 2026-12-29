# AmplopKu

Pembuat amplop Lebaran (THR) custom siap cetak A4 — 100% client-side (tanpa backend).

## Fitur Utama
- **Live Preview Pola Cetak (Dieline)** lengkap dengan garis potong (solid), garis lipat (dashed), dan flap lem.
- **Toggle Tampilan**: Pola Cetak (Terbuka) ↔ Pratinjau Depan (Terlipat).
- **3 Preset Ukuran Terlipat**: Mini THR (7 × 11 cm), Standar (8 × 12 cm), Panjang (16.5 × 8 cm).
- **6 Preset Tema Islami**: Emerald Gold, Sage Minimalist, Midnight Blue, Warm Cream, Royal Maroon, Olive & Sand + color picker bebas.
- **Ornamen Geometris Islami (SVG)** dengan slider opasitas & toggle.
- **Upload Gambar/Foto/Logo** lokal via `FileReader` (bingkai lingkaran/kotak/polos, atur ukuran & posisi).
- **Kustomisasi Teks**: Judul, Sub-teks, Sapaan Arab, Dari, Untuk, pilihan font (Playfair Display, Great Vibes, Amiri, Poppins), dan slider ukuran teks.
- **Ekspor Langsung**:
  - PNG resolusi tinggi (`html2canvas`, `scale: 3`).
  - PDF A4 siap cetak (`jsPDF`) dengan layout 1, 2, atau 4 amplop per lembar.
  - Print langsung dengan CSS `@media print`.

## Pengembangan Lokal
```bash
npm install
npm run dev
```

## Build & Deploy ke Cloudflare Pages
- **Build command:** `npm run build`
- **Output directory:** `dist`
- File `public/_redirects` sudah disertakan (`/* /index.html 200`).
