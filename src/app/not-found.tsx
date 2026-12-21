import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="mt-2 text-3xl font-semibold">Halaman tidak ditemukan</h1>
        <Link href="/" className="mt-6 inline-block rounded-xl bg-ink px-5 py-3 text-sm text-paper">Kembali ke beranda</Link>
      </div>
    </main>
  );
}
