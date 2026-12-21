import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Star } from "lucide-react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import formatRupiah from "@/lib/utils";
import { normalizeImageUrls } from "@/utils/normalizedImageUrls";

/**
 * Kartu untuk menampilkan satu aktivitas wisata.
 * @param {object} activity - Data aktivitas dari API.
 * @param {function} onAddToCart - Fungsi yang dipanggil saat tombol Tambah ke Keranjang diklik.
 */

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80";

export default function ActivityCard({ activity, onAddToCart }) {
  const cleanImages = normalizeImageUrls(activity?.imageUrls);
  const primaryImage = cleanImages[0] || FALLBACK_IMAGE;

  const [imgError, setImgError] = useState(false);

  const displayImage = imgError ? FALLBACK_IMAGE : primaryImage;

  const displayPrice =
    activity.price_discount > 0 && activity.price_discount < activity.price
      ? activity.price_discount
      : activity.price;
  return (
    <Card className="group flex flex-col gap-0 py-0 overflow-hidden rounded-lg border-driftwood bg-linen shadown-none">
      {/* Foto Aktivitas */}
      <Link
        to={`/activities/${activity.id}`}
        className="relative aspect-16/20 w-full overflow-hidden bg-sand"
      >
        <img
          src={displayImage}
          alt={activity.title}
          onError={() => setImgError(true)}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scalse-[1.03]"
        />
      </Link>

      {/* Isi Kartu */}
      <div className="flex flex-1 flex-col p-4">
        <Link to={`/activities/${activity.id}`}>
          <h3 className="line-clamp-1 font-sans font-semibold text-pine-ink transition-opacity duration-150 hover:opacity-75">
            {activity.title}
          </h3>
        </Link>

        {/* Rating & jumlah Ulasan */}
        <div className="mt-1.5 flex items-center gap-1 text-xs text-sage-muted">
          <Star
            className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
            aria-hidden="true"
          />
          <span className="tabular-nums font-medium text-pine-ink">
            {activity.rating ?? 0}
          </span>
          <span className="tabular-nums">
            ({activity.total_reviews ?? 0} ulasan)
          </span>
        </div>

        {/* Harga & Badge Category */}
        <div className="mt-4 flex-items-center justify-between gap-2">
          <span className="tabular-nums text-base font-bold text-pine-ink">
            {formatRupiah(displayPrice)}
          </span>

          {activity.category?.name && (
            <Badge
              variant="secondary"
              className="rounded-full bg-sand px-2.5 py-0.5 text-[11px] font-medium text-lagoon"
            >
              {activity.category.name}
            </Badge>
          )}
        </div>

        {/* Tombol Tambah ke Keranjang */}
        <div className="mt-4 border-t border-driftwood pt-3 ">
          <Button
            type="button"
            variant="ghost"
            onClick={() => onAddToCart?.(activity)}
            className="h-9 w-full gap-2 text-sm text-pine-ink hover:bg-lagoon hover:text-linen"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            Tambah ke Keranjang
          </Button>
        </div>
      </div>
    </Card>
  );
}
