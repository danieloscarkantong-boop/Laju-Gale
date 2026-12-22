import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingCart, Menu, User, X, LogOut } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

/**
 * Navbar utama aplikasi Jelajah.
 * @param {number} cartCount - Jumlah item di keranjang (sementara default 2 untuk pratinjau).
 * @param {function} onSearch - Callback opsional saat user menekan Enter di kolom pencarian.
 */

export default function Navbar({ onSearch }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, SetMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const { user, isAuthenticated, logout } = useAuth();
  const { cartCount = 0 } = useCart();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (onSearch) {
      onSearch(trimmed);
    } else if (trimmed) {
      navigate(`/activities?search=${encodeURIComponent(trimmed)}`);
    }
    SetMobileMenuOpen(false);
  };

  const handleLogout = async () => {
    await logout();
    SetMobileMenuOpen(false);
    navigate("/");
  };

  const displayName = user?.name?.split(" ")[0] || user?.email || "Akun";

  const navLinks = [
    { label: "Eksplorasi", to: "/activities" },
    { label: "Promo", to: "/promos" },
    { label: "Riwayat", to: "/transaction" },
  ];
  return (
    <header className="sticky top-0 z-40 h-15 border-b border-driftwood bg-linen/95 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Kiri: Logo + Menu Desktop */}
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="font-display text-2xl font-semibold tracking-tight text-pine-ink"
          >
            Jelajah
          </Link>
          <nav
            className="hidden items-center gap-6 md:flex"
            aria-label="Navigasi utama"
          >
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-sm font-medium text-sage-muted transition-opacity duration-150 hover:text-pine-ink hover:opacity-90"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Tengah: Search Bar (Desktop) */}
        <form
          onSubmit={handleSearchSubmit}
          className="hidden flex-1 max-w-xs md:block"
        >
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sage-muted"
              aria-hidden="true"
            />
            <Input
              type="search"
              placeholder="Cari destinasi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 bg-sand/60 pl-9 text-sm placeholder:text-sage-muted focus-visible:ring-lagoon"
            />
          </div>
        </form>

        {/* Kanan: Keranjang & Tombol Masuk */}
        <div className="flex items-center gap-3">
          <Link
            to="/cart"
            aria-label={`Keranjang belanja, ${cartCount} item`}
            className="relative flex h-9 w-9 items-center justify-center rounded-md text-pine-ink transition-opacity duration-150 hover:opacity-75"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="tabular-nums absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-lagoon px-1 text-[10px] font-semibold text-linen">
                {cartCount}
              </span>
            )}
          </Link>
          {/* Desoktop: tampilkan berdasarkan status login */}
          {isAuthenticated ? (
            <div className="hidden items-center gap-2 md:flex">
              <span className="inline-flex h-9 items-center gap-1.5 rounded-md border border-driftwood bg-sand px-3 text-sm font-medium text-pine-ink">
                <User className="h-4 w-4 text-lagoon" aria-hidden="true" />
                {displayName}
              </span>
              <Button
                type="button"
                variant="outline"
                onClick={handleLogout}
                className="h-9 cursor-pointer gap-1.5 border-driftwood bg-linen px-3 text-sm font-medium text-pine-ink hover:bg-sand"
              >
                <LogOut />
                Keluar
              </Button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden h-9 items-center justify-center rounded-md bg-lagoon px-4 text-sm font-medium text-linen transition-opacity duration-150 hover:bg-lagoon/90 md:inline-flex"
            >
              Masuk
            </Link>
          )}

          {/* Tombol Hamburger (Mobile) */}
          <button
            type="button"
            onClick={() => SetMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-pine-ink md:hidden"
            aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Dropdown Menu Mobile */}
      {mobileMenuOpen && (
        <div className="border-b border-driftwood bg-linen px-4 py-4 md:hidden">
          <form onSubmit={handleSearchSubmit} className="mb-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sage-muted" />
              <Input
                type="search"
                placeholder="Cari Destinasi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-10 bg-sand/60 pl-9"
              />
            </div>
          </form>

          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => SetMobileMenuOpen(false)}
                className="rounded-md px-2 py-2 text-sm font-medium text-pine-ink hover:bg-sand"
              >
                {item.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2 rounded-md bg-sand px-3 py-2 text-sm font-medium text-pine-ink">
                  <User className="h-4 w-4 text-lagoon" aria-hidden="true" />
                  <span className="truncate">{user?.name || user?.email}</span>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleLogout}
                  className="h-10 w-full cursor-pointer gap-2 border-driftwood bg-linen text-sm font-medium text-pine-ink hover:bg-sand"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Keluar
                </Button>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={() => SetMobileMenuOpen(false)}
                className="mt-2 flex h-10 w-full items-center justify-center rounded-md bg-lagoon px-4 text-sm font-medium text-linen transition-opacity duration-150 hover:bg-lagoon/90"
              >
                Masuk
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
