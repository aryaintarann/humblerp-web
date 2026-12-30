export const site = {
  name: "Humble Roleplay",
  tagline: "Respect and Stay Humble",
  description:
    "Komunitas roleplay FiveM yang mempertemukan pemain Indonesia dan Malaysia.",
  discord: "https://discord.gg/humbleroleplay",
  tiktok: "https://www.tiktok.com/@humbleroleplay_",
};

export const steps = [
  { title: "Siapkan GTA V", text: "Pasang GTA V original di PC kamu." },
  { title: "Install FiveM", text: "Unduh FiveM dari fivem.net, lalu jalankan sampai selesai terpasang." },
  { title: "Join Discord", text: "Masuk ke Discord Humble Roleplay. Semua info server ada di sana." },
  { title: "Baca peraturan", text: "Pahami peraturan kota sebelum membuat karakter." },
  { title: "Masuk ke kota", text: "Ikuti petunjuk connect di Discord, buat karakter, mulai ceritamu." },
];

// Nama job diambil dari resource server (ksh_jobs dan job whitelist).
export const whitelistJobs = [
  { name: "Polisi", text: "Menjaga ketertiban kota, dari patroli sampai penanganan kasus." },
  { name: "EMS", text: "Tim medis yang merespons warga terluka di lapangan." },
  { name: "Mekanik", text: "Memperbaiki dan memodifikasi kendaraan warga." },
  { name: "Restoran", text: "Terima pesanan, masak di dapur, layani pelanggan." },
  { name: "Pemerintah", text: "Mengurus administrasi dan jalannya pemerintahan kota." },
];

export const freeJobs = [
  { group: "Alam dan hasil bumi", jobs: ["Petani", "Peternak", "Pemotong Ayam", "Pemancing", "Pemburu", "Tukang Kayu", "Penambang"] },
  { group: "Jalan dan pengiriman", jobs: ["Supir Bus", "Supir Cargo", "Supir Tangki", "Kurir Paket", "Kurir Pizza", "Loper Koran", "Pelaut"] },
  { group: "Kota dan produksi", jobs: ["Petugas Sampah", "Pemulung", "Daur Ulang", "Penjahit"] },
];
