# Humble Roleplay: komposisi UI

Aturan susunan yang sudah dipakai website ini. Setiap bagian baru mengikuti ini. Sumber kebenaran angkanya ada di `app/globals.css`.

## Kerangka bagian

- Setiap bagian memakai `components/ui/section.tsx`. Jangan membuat `<section>` dengan susunan sendiri.
- Urutan: garis tebasan, judul di kiri, satu tombol atau pasangan tombol di kanan, lalu isi (`.section-body`).
- Lebar isi mengikuti `.wrap` (maks 72rem). Tepi kiri semua judul dan isi harus sejajar.
- Jarak atas bawah `clamp(3.5rem, 7vw, 6rem)`, dipisah garis tipis `--border`.
- Bagian selang-seling memakai hitam hangat. Ini otomatis, jangan diberi latar sendiri.
- Pengecualian hanya hero beranda dan `.page-head` (pembuka halaman).

## Warna

- Latar hitam (`--background`), panel `--surface`, merah (`--brand-red`, `--brand-crimson`), perak (`--silver`). Tidak ada warna baru.
- Merah untuk aksi dan penanda, bukan bidang besar. Satu tombol merah per layar sebisanya, selebihnya `btn-ghost`.
- Hijau hanya untuk status online yang benar-benar terbaca. Merah muda `--danger` hanya untuk offline atau gagal.

## Huruf

- Judul: Anton (`--font-display`), huruf besar, gradasi perak metalik.
- Isi: Barlow (`--font-body`). Teks pendukung `--text-secondary`.
- Angka yang berubah memakai `tabular-nums`.

## Bentuk

- Satu sudut: `--radius` (0.75rem) untuk tombol, panel, dan kartu. Dock 1.25rem.
- Motif identitas: garis miring (garis bagian, meteran, pemisah, layar pembuka). Jangan menambah motif lain.
- Panel: border 1px `--border`, latar `--surface`, tanpa bayangan besar, tanpa efek kaca, tanpa glow.

## Gerak

- Animasi isi mengikuti scroll (`animation-timeline: view()`), tidak berputar terus.
- Pembungkus bagian memakai `overflow: clip`. **Jangan `overflow: hidden`**, karena animasi scroll di dalamnya akan membeku.
- Animasi masuk memakai `translate`, `clip-path`, atau `opacity`.
- Layar pembuka hanya saat kunjungan baru, bukan reload atau pindah halaman.
- Semua gerak mati di `prefers-reduced-motion: reduce`.

## Responsif

- Titik ubah: 639px (HP), 860px (hero jadi satu kolom), 1024px (jalur mendatar).
- Tombol dan link minimal 44px. Tidak boleh ada geser horizontal.

## Teks

- Bahasa Indonesia, pendek, tanpa em dash, tanpa angka atau klaim karangan.

## Cek sebelum selesai

- [ ] `npm run typecheck` dan `npm run build` lolos.
- [ ] Beranda dan halaman yang diubah dilihat di 390px, 768px, dan 1440px (bukan hanya halaman yang diubah teksnya).
- [ ] Animasi scroll masih bergerak.
- [ ] Setelah menghapus atau mengubah CSS secara massal, cek ulang aturan responsifnya.
