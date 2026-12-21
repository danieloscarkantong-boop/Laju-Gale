import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, ShoppingCart, Star } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ActivityDetailSkeleton from "@/components/skeletons/ActivityDetailSkeleton";
import { getActivityById } from "@/services/travelServive";
import formatRupiah from "@/lib/utils";
import { normalizeImageUrls } from "@/utils/normalizedImageUrls";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80";

/**
 * Halaman detail aktivitas wisata (/activities/:id).
 * Mengambil data berdasarkan parameter ID dari URL.
 */
export default function ActivityDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [activity, setActivity] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const [brokenImages, setBrokenImages] = useState({});

  const loadDetail = async () => {
    setIsLoading(true);
    setErrorMessage("");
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

    try {
      toast.success(`"${activity.title}" ditambahkan ke keranjang.`);
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Gagal menambahkan ke keranjang. Silahkan coba lagi.";
      console.error("Error handleAddToCart", error);
      toast.error(message);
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
          {activity.facilities && (
            <section className="border-t border-driftwood pt-6">
              <h2 className="font-display text-xl font-semibold text-pine-ink">
                Fasilitas
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-sage-muted sm:text-base">
                {activity.facilities}
              </p>
            </section>
          )}

          {/* alamat lengkap */}
          {activity.addres && (
            <section className="border-t border-driftwood pt-6">
              <h2 className="font-display text-xl font-semibold text-pine-ink">
                Lokasi & Alamat
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-sage-muted">
                {activity.addres}
              </p>
            </section>
          )}
        </div>

        {/* kolom kanan (4/12): kartu pemesanan (sticky di desktop) */}
        <aside className="lg:col-span-4">
          <div className="rounded-lg border border-driftwood bg-sand p-6 lg:sticky lg:top-24">
            <p className="text-xs font-medium uppercase tracking-wide text-sage-muted">
              Harga per orang
            </p>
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

            <Button
              type="button"
              onClick={handleAddToCart}
              className="mt-6 h-12 w-full cursor-pointer gap-2 bg-lagoon text-xs font-medium text-linen transition-colors duration-150 hover:bg-lagoon/90"
            >
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              Tambah ke Keranjang
            </Button>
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
