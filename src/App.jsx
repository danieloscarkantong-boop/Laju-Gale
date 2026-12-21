import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ActivityDetail from "./pages/ActivityDetail";

/**
 * Komponen placeholder sementara untuk halaman yang belum dibangun.
 */
function ComingSoon({ title }) {
  return (
    <section className="mx-auto flex min-h-[50vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="font-display text-3xl font-semibold text-pine-ink">
        {title}
      </h1>
      <p className="mt-3 text-sm text-sage-muted">
        Halaman ini sedang disiapkan dan akan segera terhubung ke API.
      </p>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-linen text-pine-ink">
        <Navbar cartCount={2} />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/activities"
              element={<ComingSoon title="Semua Aktivitas" />}
            />
            <Route path="/activities/:id" element={<ActivityDetail />} />
            <Route
              path="/promos"
              element={<ComingSoon title="Promo Spesial" />}
            />
            <Route
              path="/transactions"
              element={<ComingSoon title="Riwayat Transaksi" />}
            />
            <Route
              path="/cart"
              element={<ComingSoon title="Keranjang Belanja" />}
            />
            <Route path="/login" element={<ComingSoon title="Masuk Akun" />} />
            <Route
              path="/register"
              element={<ComingSoon title="Daftar Akun" />}
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <Toaster position="bottom-right" richColors />
    </BrowserRouter>
  );
}
