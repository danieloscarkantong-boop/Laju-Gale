import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * HomeSkeleton menampilkan kerangka loading yang meniru tata letak
 * CategoryBar, PromoCard, dan grid ActivityCard.
 * @param {number} cardCount - Jumlah kartu aktivitas skeleton yang ditampilkan.
 */
export default function HomeSkeleton({ cardCount = 3 }) {
  return (
    <div className="space-y-12" aria-busy="true" aria-label="Memuat konten">
      {/* 1. Skeleton Baris Kategori */}
      <div className="flex items-center gap-2.5 overflow-hidden pb-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton
            key={index}
            className="h-9 w-28 shrink-0 rounded-full bg-driftwood/60"
          />
        ))}
      </div>

      {/* 2. Skeleton PromoCard */}
      <div className="flex flex-col justify-between gap-4 rounded-lg border border-driftwood bg-sand p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="space-y-2">
          <Skeleton className="h-3 w-24 bg-driftwood/60" />
          <Skeleton className="h-7 w-48 bg-driftwood/60" />
        </div>

        <div className="hidden h-12 border-l border-dashed border-pine-ink/15 sm:block" />

        <div className="flex items-center gap-3">
          <Skeleton className="h-9 w-28 rounded-md bg-driftwood/60" />
          <Skeleton className="h-9 w-28 rounded-md bg-driftwood/60" />
        </div>
      </div>

      {/* 3. Skeleton Judul & Grid ActivityCard */}
      <section className="pt-2">
        <Skeleton className="mb-6 h-8 w-64 bg-driftwood/60" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: cardCount }).map((_, index) => (
            <Card
              key={index}
              className="flex flex-col gap-0 overflow-hidden rounded-lg border-driftwood bg-linen py-0 shadow-none"
            >
              {/* Foto 16:10 */}
              <Skeleton className="aspect-[16/10] w-full rounded-none bg-driftwood/60" />

              {/* Isi Kartu */}
              <div className="flex flex-1 flex-col p-4">
                <Skeleton className="h-5 w-4/5 bg-driftwood/60" />
                <Skeleton className="mt-2 h-3.5 w-1/2 bg-driftwood/60" />

                <div className="mt-4 flex items-center justify-between gap-2">
                  <Skeleton className="h-5 w-24 bg-driftwood/60" />
                  <Skeleton className="h-5 w-16 rounded-full bg-driftwood/60" />
                </div>

                <div className="mt-4 border-t border-driftwood pt-4">
                  <Skeleton className="h-11 w-full rounded-md bg-driftwood/60" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
