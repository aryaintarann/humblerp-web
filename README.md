# Humble-Web

Situs Humble Roleplay (Next.js, App Router).

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
```

## Deploy dengan Docker
Di server (butuh Docker Compose dan internet saat build):

```bash
git clone https://github.com/aryaintarann/humblerp-web.git
cd humblerp-web
cp .env.example .env          # lalu isi nilainya
docker compose up -d --build  # http://IP-SERVER:3000
```

Update: `git pull`, lalu `docker compose up -d --build`. Log: `docker compose logs -f`.

Lewat Portainer: Stacks > Add stack > Repository, Compose path `docker-compose.yml`, lalu isi variabel dari `.env.example` di Environment variables.

Token Discord tidak ikut ke dalam image, jadi setelah build beranda sempat tampil Offline tanpa foto. Buka beranda sekitar 2 menit kemudian, lalu muat ulang.

Untuk publik, pasang HTTPS di depan port 3000 (reverse proxy atau Cloudflare Tunnel).

## Deploy ke Vercel
Import repo ini, set Production Branch ke `production`. Isi `DISCORD_BOT_TOKEN`, `DISCORD_GALLERY_CHANNEL_ID`, dan `DISCORD_BUCIN_CHANNEL_ID` (lihat `.env.example`) untuk galeri. Jumlah pemain dibaca dari status bot Discord kota, jadi bot website perlu **Presence Intent** aktif di Discord Developer Portal.

## Mengubah isi
Link, job, dan langkah join ada di `lib/site.ts`. Teks "Tentang" ada di `components/sections/about.tsx`.

## Struktur folder
| Folder | Isi |
|---|---|
| `app/` | Halaman (route), layout, dan CSS global |
| `components/layout/` | Header, footer, dock navigasi |
| `components/sections/` | Bagian-bagian halaman beranda |
| `components/effects/` | Efek mouse dan klik |
| `lib/` | Data dan konfigurasi situs |
| `public/images/` | Gambar |
