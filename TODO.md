# TODO

- [x] Ganti bagian Spek PC jadi Galeri, gambar diambil dari channel Discord lewat bot.
  - Webhook tidak bisa dipakai untuk membaca channel.
  - Bot butuh Message Content Intent, View Channel, dan Read Message History.
  - Isi `DISCORD_BOT_TOKEN` dan `DISCORD_GALLERY_CHANNEL_ID` di `.env.local` dan di Vercel.
  - Link gambar Discord kedaluwarsa, jadi daftar harus diambil ulang berkala.
  - Menu dock "Spek PC" ikut jadi "Galeri".
  - Dua baris: Warga (`DISCORD_GALLERY_CHANNEL_ID`) dan Bucin (`DISCORD_BUCIN_CHANNEL_ID`).
- [ ] Isi ketiga variabel Discord di Vercel sebelum deploy.
- [ ] Setelah deploy, cek "Kota saat ini" tampil Online di Vercel.
