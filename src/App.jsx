import { useState, useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import {
  Compass,
  Landmark,
  Mountain,
  Palmtree,
  Sparkles,
  Utensils,
  Waves,
} from "lucide-react";
import { Toaster } from "./components/ui/sonner";
import Navbar from "./components/layout/Navbar";
import HeroSection from "./components/sections/HeroSection";
import CategoryBar from "./components/sections/CategoryBar";
import PromoCard from "./components/cards/PromoCard";
import ActivityCard from "./components/cards/ActivityCard";
import Footer from "./components/layout/Footer";
import { toast } from "sonner";

// Data dummy sementara dengan struktur yang sama persis dengan API PRD
const SAMPLE_BANNER = {
  id: "banner-1",
  name: "Gunung Bromo, Jawa Timur",
  imageUrl:
    "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=80",
};

const SAMPLE_PROMO = {
  id: "promo-1",
  title: "Travel Special",
  promo_code: "TRAVEL100",
  promo_discount_price: 100000,
};

const SAMPLE_CATEGORIES = [
  { id: "all", name: "Semua", icon: Compass },
  { id: "bahari", name: "Pantai & Laut", icon: Waves },
  { id: "pegunungan", name: "Pegunungan", icon: Mountain },
  { id: "budaya", name: "Tur Budaya", icon: Landmark },
  { id: "kuliner", name: "Kuliner", icon: Utensils },
  { id: "keluarga", name: "Taman Hiburan", icon: Palmtree },
  { id: "petualangan", name: "Petualangan", icon: Sparkles },
];

const SAMPLE_ACTIVITIES = [
  {
    id: "act-1",
    title: "Diving Pulau Menjangan, Bali",
    price: 520000,
    price_discount: 0,
    rating: 4.9,
    total_reviews: 124,
    category: { id: "bahari", name: "Bahari" },
    imageUrls: [
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "act-2",
    title: "Sunrise Tour Gunung Bromo",
    price: 350000,
    price_discount: 0,
    rating: 4.8,
    total_reviews: 342,
    category: { id: "pegunungan", name: "Pegunungan" },
    imageUrls: [
      "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "act-3",
    title: "Sea World Ancol, Jakarta",
    price: 100000,
    price_discount: 90000,
    rating: 4.7,
    total_reviews: 1200,
    category: { id: "keluarga", name: "Keluarga" },
    imageUrls: [
      "https://images.unsplash.com/photo-1560275619-4662e36fa65c?auto=format&fit=crop&w=800&q=80",
    ],
  },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState("all");

  const handleSelectCategory = (categoryId) => {
    console.log("Kategori diklik:", categoryId);
    setActiveCategory(categoryId);
  };

  const filteredActivities =
    activeCategory === "all"
      ? SAMPLE_ACTIVITIES
      : SAMPLE_ACTIVITIES.filter(
          (item) => item.category?.id === activeCategory,
        );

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
    <BrowserRouter>
      <div className="min-h-screen bg-linen text-pine-ink">
        <Navbar cartCount={2} />
        <main className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6">
          {/* 1. Bagian Hero */}
          <HeroSection banner={SAMPLE_BANNER} />

          {/* 2. Baris Kategori */}
          <CategoryBar
            categories={SAMPLE_CATEGORIES}
            activeCategory={activeCategory}
            onSelectCategory={handleSelectCategory}
          />

          {/* 3. Kartu Promo */}
          <PromoCard promo={SAMPLE_PROMO} />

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
        </main>
        <Footer />
      </div>
      <Toaster position="bottom-right" richColors />
    </BrowserRouter>
  );
}
