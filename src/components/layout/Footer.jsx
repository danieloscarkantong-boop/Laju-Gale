import { Link } from "react-router-dom";

/**
 * Footer utama aplikasi Jelajah.
 * Menampilkan identitas platform, tautan navigasi cepat, dan hak cipta.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-driftwood bg-sand">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6">
        {/* Kolom 1: Brand & Deskripsi Singkat */}
        <div>
          <Link
            to="/"
            className="font-display text-2xl font-semibold tracking-tight text-pine-ink"
          >
            Jelajah
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-sage-muted">
            Platform pemesanan aktivitas wisata dan pengalaman lokal terkurasi
            di seluruh Indonesia.
          </p>
        </div>

        {/* Kolom 2: Navigasi Utama */}
        <div>
          <h3 className="font-sans text-sm font-semibold text-pine-ink">
            Jelajahi
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-sage-muted">
            <li>
              <Link
                to="/activities"
                className="transition-colors duration-150 hover:text-lagoon"
              >
                Semua Aktivitas
              </Link>
            </li>
            <li>
              <Link
                to="/promos"
                className="transition-colors duration-150 hover:text-lagoon"
              >
                Promo Spesial
              </Link>
            </li>
            <li>
              <Link
                to="/transactions"
                className="transition-colors duration-150 hover:text-lagoon"
              >
                Riwayat Transaksi
              </Link>
            </li>
          </ul>
        </div>

        {/* Kolom 3: Akun & Bantuan */}
        <div>
          <h3 className="font-sans text-sm font-semibold text-pine-ink">
            Akun
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-sage-muted">
            <li>
              <Link
                to="/login"
                className="transition-colors duration-150 hover:text-lagoon"
              >
                Masuk
              </Link>
            </li>
            <li>
              <Link
                to="/register"
                className="transition-colors duration-150 hover:text-lagoon"
              >
                Daftar Akun
              </Link>
            </li>
            <li>
              <Link
                to="/cart"
                className="transition-colors duration-150 hover:text-lagoon"
              >
                Keranjang Belanja
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Baris Hak Cipta */}
      <div className="border-t border-driftwood">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-sage-muted sm:flex-row sm:px-6">
          <p className="tabular-nums">
            © {currentYear} Jelajah. Hak cipta dilindungi.
          </p>
          <p>Final Project Front End Web Development</p>
        </div>
      </div>
    </footer>
  );
}
