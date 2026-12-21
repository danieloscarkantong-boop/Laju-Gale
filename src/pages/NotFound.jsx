import { Link } from "react-router-dom";

/**
 * Halaman 404 yang muncul saat pengguna mengakses URL yang tidak terdaftar.
 */
export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <p className="font-mono text-sm font-semibold tracking-widest text-terracotta">
        404
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-pine-ink">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-sage-muted">
        Alamat yang kamu tuju mungkin sudah dipindahkan atau belum tersedia.
      </p>

      <Link
        to="/"
        className="mt-6 inline-flex h-11 items-center justify-center rounded-md bg-lagoon px-5 text-sm font-medium text-linen transition-colors duration-150 hover:bg-lagoon/90"
      >
        Kembali ke Beranda
      </Link>
    </section>
  );
}
