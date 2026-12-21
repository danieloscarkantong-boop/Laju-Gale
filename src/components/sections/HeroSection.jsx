import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";

/**
 * HeroSection menampilkan bagian pembuka halaman Home dengan tata letak split asimetris.
 * @param {object} banner - Data banner utama (name, imageUrl).
 */

export default function HeroSection({ banner }) {
  const imageUrl =
    banner?.imageUrl ||
    "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=80";
  const locationLabel = banner?.name || "Gunung Bromo, Jawa Timur";
  return (
    <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Kolom Kiri (5/12): Judul Editorial, Deskripsi, dan CTA */}
      <div className="lg:col-span-5">
        <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-pine-ink sm:text-4xl lg:text-[42px]">
          Jelajahi Sudut Nusantara yang Autentik
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-sage-muted">
          Temukan aktivitas wisata, tur alam, dan pengalaman lokal terkurasi di
          seluruh Indonesia
        </p>

        {/* Tombol Utama & Sekunder */}
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <Link
            to="/activities"
            className="inline-flex h-11 items-center justify-center rounded-md bg-lagoon px-5 text-sm font-medium text-linen transition-colors duration-150 hover:bg-lagoon/90"
          >
            Jelajahi Aktivitas
          </Link>
          <Link
            to="/promos"
            className="inline-flex h-11 items-center justify-center rounded-md px-3 text-sm font-medium text-pine-ink transition-colors duration-150 hover:bg-sand hover:text-lagoon"
          >
            Lihat Promo
          </Link>
        </div>
      </div>

      {/* Kolom Kanan (7/12): Foto Destinasi Utama */}
      <div className="relative overflow-hidden rounded-lg border border-driftwood bg-sand lg:col-span-7">
        <img
          src={imageUrl}
          alt={locationLabel}
          className="aspect-16/10 w-full object-cover"
        />

        {/* Label Lokasi di Sudut Kanan Bawah */}
        <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-linen/95 px-3 py-1.5 text-xs font-medium text-pine-ink">
          <MapPin className="h-3.5 w-3.5 text-lagoon" aria-hidden="true" />
          <span>{locationLabel}</span>
        </div>
      </div>
    </section>
  );
}
