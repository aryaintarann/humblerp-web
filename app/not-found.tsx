import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap block">
      <h1>Halaman tidak ditemukan</h1>
      <p className="note">Alamat ini tidak ada di situs Humble Roleplay.</p>
      <Link className="btn" href="/">Kembali ke beranda</Link>
    </section>
  );
}
