import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  MapPin,
  Minus,
  Plus,
  ShoppingCart,
  Star,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ActivityDetailSkeleton from "@/components/skeletons/ActivityDetailSkeleton";
import { getActivityById } from "@/services/travelServive";
import formatRupiah from "@/lib/utils";
import { normalizeImageUrls } from "@/utils/normalizedImageUrls";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80";

/**
 * Mengurai field facilities dari API yang bisa berupa string JSON array
 * seperti '["Jeep Transport","Tour Guide","Breakfast"]' atau teks biasa.
 * @param {string|string[]|null|undefined} rawFacilities
 * @returns {string[]}
 */

function parseFacilities(rawFacilities) {
  if (!rawFacilities) return [];
  if (Array.isArray(rawFacilities)) return rawFacilities.filter(Boolean);

  if (typeof rawFacilities === "string") {
    const trimmed = rawFacilities.trim();
    if (trimmed.startsWith("[")) {
      try {
        const parsed = JSON.parse(trimmed);
        return Array.isArray(parsed) ? parsed.filter(Boolean) : [trimmed];
      } catch {
        return [trimmed];
      }
    }
    return [trimmed];
  }

  return [];
}

/**
 * Halaman detail aktivitas wisata (/activities/:id).
 * Mengambil data berdasarkan parameter ID dari URL.
 */

/**
 * Mengubah URL Google Maps biasa (mis. https://maps.google.com/?q=Mount+Bromo)
 * menjadi URL embed yang diizinkan di dalam <iframe> tanpa API key.
 * @param {string|null|undefined} rawUrl - URL dari field location_maps API.
 * @returns {string|null} URL embed atau null jika format tidak didukung.
 */
function getMapEmbedUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return null;

  try {
    const url = new URL(rawUrl);

    // Jika sudah berupa URL embed, langsung kembalikan
    if (url.searchParams.get("output") === "embed") return rawUrl;

    // Ambil query lokasi dari parameter ?q=...
    const query = url.searchParams.get("q");
    if (!query) return null;

    return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=13&output=embed`;
  } catch {
    return null;
  }
}

export default function ActivityDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addItem } = useCart();
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const [activity, setActivity] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const [brokenImages, setBrokenImages] = useState({});

  const loadDetail = async () => {
    setIsLoading(true);
    setErrorMessage("");
    setQuantity(1);
    setBrokenImages({});

    try {
      const data = await getActivityById(id);

      if (!data) {
        setErrorMessage("Aktivitas wisata tidak ditemukan.");
        return;
      }

      setActivity(data);
      const cleanImages = normalizeImageUrls(data.imageUrls);
      setActivity(data);
      setSelectedImage(cleanImages[0] || FALLBACK_IMAGE);
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Gagal memuat detail aktivitas. Silahkan coba lagi.";
      console.error("Error loadDetail", error);
      setErrorMessage(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDetail();
  }, [id]);

  // menandai URL gambar yang rusak dan mengarahkannya ke FALLBACK_IMAGE
  const handIeImageError = (failedUrl) => {
    setBrokenImages((prev) => {
      if (prev[failedUrl]) return prev;
      return { ...prev, [failedUrl]: true };
    });
  };

  // helper untuk menenukan URL aman yang akan ditampilkan di img
  const getSafeImageSrc = (url) => {
    if (!url || setBrokenImages[url]) return FALLBACK_IMAGE;
    return url;
  };

  const handleAddToCart = async () => {
    if (!activity?.id || !activity?.title) {
      toast.error("Data aktivitas tidak valid. Silahkan muat ulang halaman.");
      return;
    }

    if (!isAuthenticated) {
      toast.error(
        "Silahkan login terlebih dahulu untuk manambahkan ke keranjang",
      );
      navigate("/login");
      return;
    }

    setIsAddingToCart(true);
    try {
      await addItem(activity.id, quantity, activity.title);
      // toast.success(
      // `"${quantity} tiket ${activity.title}" ditambahkan ke keranjang.`,
      // );
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Gagal menambahkan ke keranjang. Silahkan coba lagi.";
      console.error("Error handleAddToCart", error);
      toast.error(message);
    } finally {
      setIsAddingToCart(false);
    }
  };

  if (isLoading) return <ActivityDetailSkeleton />;

  if (errorMessage || !activity) {
    return (
      <section className="mx-auto flex min-h-[55vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
        <p className="text-sm font-medium text-terracotta">
          {errorMessage || "Data aktivitas tidak tersedia."}
        </p>
        <div className="mt-6 flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={navigate(-1)}
            className="h-10 cursor-pointer border-driftwood text-pine-ink hover:bg-sand"
          >
            Kembali
          </Button>
          <Button
            type="button"
            onClick={loadDetail}
            className="h-10 cursor-pointer bg-lagoon text-linen hover:bg-lagoon/90"
          >
            Coba Lagi
          </Button>
        </div>
      </section>
    );
  }

  const normalizedImages = normalizeImageUrls(activity.imageUrls);

  const images =
    normalizeImageUrls.length > 0 ? normalizedImages : [FALLBACK_IMAGE];

  const hasDiscount =
    activity.price_discount > 0 && activity.price_discount < activity.price;
  const finalPrice = hasDiscount ? activity.price_discount : activity.price;
  const discountAmount = hasDiscount
    ? activity.price - activity.price_discount
    : 0;
  const discountPercent = hasDiscount
    ? Math.round((discountAmount / activity.price) * 100)
    : 0;
  const MAX_PARTICIPANTS = 20;
  const totalPrice = finalPrice * quantity;

  const facilitiesList = parseFacilities(activity.facilities);

  const mapEmbedUrl = getMapEmbedUrl(activity.location_maps);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Navigasi Kmebali */}
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-6 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-sage-muted transition-colors duration-150 hover:text-lagoon"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Kembali
      </button>

      {/* Layout Utama 2 Kolom */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Kolom Kiri (8/12): Galeri Foto & informasi lengkap */}
        <div className="space-y-8 lg:col-span-8">
          {/* Foto utama */}
          <div className="space-y-3">
            <div className="overflow-hidden rounded-lg border border-driftwood bg-sand">
              <img
                src={getSafeImageSrc(selectedImage)}
                alt={activity.title}
                className="aspect-20/16 w-full object-cover"
              />
            </div>

            {/* thumbnail galeri (tampil jika foto lebih dari 1) */}
            {images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {images.map((imgUrl, index) => {
                  const isActive = selectedImage === imgUrl;
                  return (
                    <button
                      key={`${imgUrl}-${index}`}
                      type="button"
                      onClick={() => setSelectedImage(imgUrl)}
                      className={`h-16 w-24 shrink-0 cursor-pointer overflow-hidden rounded-md border-2 transition-colors duration-150 ${isActive ? "border-lagoon" : "border-transparent opacity-75 hover:opacity-100"}`}
                    >
                      <img
                        src={getSafeImageSrc(imgUrl)}
                        alt={`${activity.title} ${index + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* header judul, kategori, rating, lokasi */}
          <div className="">
            {activity.category?.name && (
              <Badge
                variant="secondary"
                className="rounded-full bg-sand px-3 py-1 text-sm font-medium text-lagoon "
              >
                {activity.category.name}
              </Badge>
            )}

            <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-pine-ink sm:text-4xl">
              {activity.title}
            </h1>

            <div className="mt-3 flex-wrap items-center gap-4 text-sm text-sage-muted ">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                <span className="tabular-nums font-semibold text-pine-ink">
                  {activity.rating ?? 0}
                </span>
                <span className="tabular-nums">
                  ({Number(activity.total_reviews ?? 0).toLocaleString("id-ID")}{" "}
                  ulasan)
                </span>
              </div>

              {(activity.city || activity.province) && (
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4 text-lagoon" aria-hidden="true" />
                  <span>
                    {[activity.city, activity.province]
                      .filter(Boolean)
                      .join(", ")}
                  </span>
                </div>
              )}
            </div>
          </div>
          {/* deskripsi */}
          {activity.description && (
            <section className="border-t border-driftwood pt-6">
              <h2 className="font-display text-xl font-semibold text-pine-ink">
                Tentang Aktivitas
              </h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-sage-muted sm:text-base">
                {activity.description}
              </p>
            </section>
          )}

          {/* fasilitas */}
          {facilitiesList.length > 0 && (
            <section className="border-t border-driftwood pt-6">
              <h2 className="font-display text-xl font-semibold text-pine-ink">
                Fasilitas
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {facilitiesList.map((item, index) => (
                  <li
                    key={`${item}-${index}`}
                    className="rounded-full border border-driftwood bg-sand px-3.5 py-1.5 text-sm text-pine-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* alamat lengkap, Peta Embed & link Google Maps */}
          {(activity.addres || activity.location_maps) && (
            <section className="border-t border-driftwood pt-6">
              <h2 className="font-display text-xl font-semibold text-pine-ink">
                Lokasi & Alamat
              </h2>

              {activity.address && (
                <p className="mt-3 text-sm leading-relaxed text-sage-muted">
                  {activity.addres}
                </p>
              )}

              {mapEmbedUrl && (
                <div className="mt-4 overflow-hidden rounded-lg border border-driftwood bg-sand">
                  <iframe
                    title={`Peta Lokasi ${activity.title}`}
                    src={mapEmbedUrl}
                    className="h-64 w-full border-0 sm:h-72"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              )}

              {typeof activity.location_maps === "string" &&
                (activity.location_maps.startsWith("https://") ||
                  activity.location_maps.startsWith("https://")) && (
                  <a
                    href={activity.location_maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex h-10 items-center gap-2 rounded-md border border-driftwood bg-sand px-4 text-sm font-medium text-lagoon transition-colors duration-150 hover:bg-linen"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    Buka Di Google Maps
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
            </section>
          )}
        </div>

        {/* kolom kanan (4/12): kartu pemesanan (sticky di desktop) */}
        <aside className="lg:col-span-4">
          <div className="rounded-lg border border-driftwood bg-sand p-6 lg:sticky lg:top-24">
            <p className="text-xs font-medium uppercase tracking-wide text-sage-muted">
              Harga per orang
            </p>

            {hasDiscount && discountPercent > 0 && (
              <span className="rounded-full bg-terracotta/15 px-2.5 py-0.5 text-xs font-semibold text-terracotta">
                Hemat {discountPercent}%
              </span>
            )}
            <div className="mt-2 flex flex-wrap items-baseline gap-2.5">
              <span className="tabular-nums font-display text-3xl font-semibold text-pine-ink">
                {formatRupiah(finalPrice)}
              </span>

              {hasDiscount && (
                <span className="tabular-nums text-xs text-sage-muted line line-through">
                  {formatRupiah(activity.price)}
                </span>
              )}
            </div>

            {hasDiscount && discountAmount > 0 && (
              <p>
                Kamu hemat {formatRupiah(discountAmount)} dari harga normal.
              </p>
            )}

            <Button
              type="button"
              onClick={handleAddToCart}
              disabled={isAddingToCart}
              className="mt-6 h-12 w-full cursor-pointer gap-2 bg-lagoon text-xs font-medium text-linen transition-colors duration-150 hover:bg-lagoon/90"
            >
              {isAddingToCart ? (
                <>
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                </>
              ) : (
                <>
                  <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                  Tambah ke Keranjang
                </>
              )}
            </Button>

            {/* pemilih jumlah peserta */}
            <div className="mt-5 items-center justify-between border-t border-driftwood pt-5">
              <span className="flex items-center gap-2">Jumlah Peserta</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  disabled={quantity <= 1}
                  aria-label="kurangi jumlah peserta"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-driftwood bglinen text-pine-ink transition-colors duration-150 hover:bg-driftwood/40 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <span className="w-8 text-center tabular-nums text-sm font-semibold text-pine-ink">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((prev) => Math.min(MAX_PARTICIPANTS, prev + 1))
                  }
                  disabled={quantity >= MAX_PARTICIPANTS}
                  aria-label="tambah jumlah peserta"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-driftwood bg-linen text-pine-ink transition-colors duration-150 hover:bg-driftwood/40 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* ringkasan total harga */}
            <div className="mt-4 flex items-center justify-between border-t border-dashed border-pine-ink/15 pt-4">
              <span className="text-sm text-sage-muted">Total Estimasi</span>
              <span className="tabular-nums font-display text-xl font-semibold text-pine-ink">
                {formatRupiah(totalPrice)}
              </span>
            </div>
            <Link
              to="/promos"
              className="mt-3 block text-center text-xs font-medium text-terracotta transition-opacity duration-150 hover:opacity-80"
            >
              Punya kode promo? Cek di halaman Promo
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
