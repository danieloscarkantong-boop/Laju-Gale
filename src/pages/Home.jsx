import { useState, useEffect } from "react";
import { toast } from "sonner";
import HeroSection from "../components/sections/HeroSection";
import CategoryBar from "../components/sections/CategoryBar";
import PromoCard from "../components/cards/PromoCard";
import ActivityCard from "../components/cards/ActivityCard";
import HomeSkeleton from "../components/skeletons/HomeSkeleton";
import {
  getActivities,
  getBanners,
  getCategories,
  getPromos,
} from "../services/travelServive";

/**
 * Halaman utama (Home) aplikasi Jelajah.
 * Mengambil data banner, kategori, promo, dan aktivitas dari API secara paralel.
 */

export default function Home() {
  // State untuk menyimpan data asli dari API
  const [banner, setBanner] = useState(null);
  const [categories, setCategories] = useState([]);
  const [promo, setPromo] = useState(null);
  const [activities, setActivities] = useState([]);

  // State untuk UI (loading, error, dan filter aktif)
  const [activeCategory, setActiveCategory] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  // Fungsi untuk memuat seluruh data halaman Home secara paralel
  const loadHomeData = async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const [bannersData, categoriesData, promosData, activitiesData] =
        await Promise.all([
          getBanners(),
          getCategories(),
          getPromos(),
          getActivities(),
        ]);

      // Ambil banner & promo pertama untuk ditampilkan di halaman home
      setBanner(bannersData[0] ?? null);
      setPromo(promosData[0] ?? null);

      // Tambahkan opsi "Semua" di depan daftar kategor dai API
      setCategories([{ id: "all", name: "Semua" }, ...categoriesData]);
      setActivities(activitiesData);
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Gagal memuat data wisata dari server. Pastikan koneksi dan API key benar";
      console.error("error loadHomeData", error);
      setErrorMessage(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  // Jalankan sekali saat komponan App pertama kali tampil
  useEffect(() => {
    loadHomeData();
  }, []);

  // Filter aktivitas berdasarkan categoryId dari data API
  const filteredActivities =
    activeCategory === "all"
      ? activities
      : activities.filter(
          (item) =>
            item.categoryId === activeCategory ||
            item.category?.id === activeCategory,
        );
  const handleSelectCategory = (categoryId) => {
    console.log("Kategori diklik:", categoryId);
    setActiveCategory(categoryId);
  };

  // tambah ke keranjang
  const handleAddToCart = async (activity) => {
    if (!activity?.id || !activity.title) {
      toast.error("Data aktivitas tidak valid. Silahkan muat ulang halaman.");
      return;
    }

    try {
      toast.success(`"${activity.title}" ditambahkan ke keranjang`);
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        "Gagal menambahkan ke keranjang. Silahkan coba lagi.";

      console.error("Error handAddToCart", error);
      toast.error(errorMessage);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6">
      {/* 1. Bagian Hero */}
      <HeroSection banner={banner} />

      {/* Loading */}
      {isLoading && <HomeSkeleton cardCount={3} />}

      {/* Error */}
      {!isLoading && errorMessage && (
        <div className="rounded-lg border border-terracotta/40 bg-sand p-6 text-center">
          <p className="text-sm font-medium text-terracotta">{errorMessage}</p>
          <button
            type="button"
            onClick={loadHomeData}
            className="mt-4 inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-lagoon px-5 text-sm font-medium text-linen transition-colors duration-150 hover:bg-lagoon/90"
          >
            Coba Lagi
          </button>
        </div>
      )}

      {/* Sukses (Data dari API tampil) */}
      {!isLoading && !errorMessage && (
        <>
          {/* 2. Baris Kategori */}
          <CategoryBar
            categories={categories}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />

          {/* 3. Kartu Promo */}
          <PromoCard promo={promo} />

          {/* 4. Daftar Aktivitas Wisata */}
          <section>
            <h2 className="mb-5 font-display text-2xl font-semibold text-pine-ink">
              Aktivitas Wisata Pilihan
            </h2>

            {filteredActivities.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredActivities.map((activity) => (
                  <ActivityCard
                    key={activity.id}
                    activity={activity}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            ) : (
              <p className="rounded-lg border border-dashed border-driftwood bg-sand/50 py-10 text-center text-sm text-sage-muted">
                Belum ada aktivitas untuk kategori ini, Coba pilih kategori
                lain.
              </p>
            )}
          </section>
        </>
      )}
    </div>
  );
}
