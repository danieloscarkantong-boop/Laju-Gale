import { Skeleton } from "@/components/ui/skeleton";

/**
 * Skeleton loading untuk halaman ActivityDetail.
 * Meniru tata letak galeri foto, detail teks, dan kartu pemesanan.
 */
export default function ActivityDetailSkeleton() {
  return (
    <div
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6"
      aria-busy="true"
      aria-label="Memuat detail aktivitas"
    >
      {/* Tombol Kembali */}
      <Skeleton className="mb-6 h-5 w-24 bg-driftwood/60" />

      {/* Layout 2 Kolom */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Kolom Kiri: Foto & Info */}
        <div className="space-y-6 lg:col-span-8">
          <Skeleton className="aspect-[16/10] w-full rounded-lg bg-driftwood/60" />

          <div className="flex gap-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton
                key={index}
                className="h-16 w-24 rounded-md bg-driftwood/60"
              />
            ))}
          </div>

          <div className="space-y-3 pt-2">
            <Skeleton className="h-5 w-24 rounded-full bg-driftwood/60" />
            <Skeleton className="h-9 w-3/4 bg-driftwood/60" />
            <Skeleton className="h-4 w-1/2 bg-driftwood/60" />
          </div>

          <div className="space-y-2 border-t border-driftwood pt-6">
            <Skeleton className="h-5 w-32 bg-driftwood/60" />
            <Skeleton className="h-4 w-full bg-driftwood/60" />
            <Skeleton className="h-4 w-full bg-driftwood/60" />
            <Skeleton className="h-4 w-2/3 bg-driftwood/60" />
          </div>
        </div>

        {/* Kolom Kanan: Kartu Pemesanan */}
        <div className="lg:col-span-4">
          <div className="space-y-4 rounded-lg border border-driftwood bg-sand p-6">
            <Skeleton className="h-4 w-20 bg-driftwood/60" />
            <Skeleton className="h-8 w-40 bg-driftwood/60" />
            <Skeleton className="h-11 w-full rounded-md bg-driftwood/60" />
          </div>
        </div>
      </div>
    </div>
  );
}
