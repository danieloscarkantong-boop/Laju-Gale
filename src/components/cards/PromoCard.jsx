import { Copy } from "lucide-react";
import { Button } from "../ui/button";
import formatRupiah from "@/lib/utils";
import { toast } from "sonner";

/**
 * Kartu promo bergaya kupon tiket sesuai desain Jelajah.
 * @param {object} promo - Data promo dari API.
 */

export default function PromoCard({ promo }) {
  if (!promo) return null;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(promo.promo_code);
      toast.success(`Kode "${promo.promo_code}" berhasil disalin`);
    } catch {
      toast.error("Gagal menyalin kode. Silahkan salin secara manual.");
    }
  };

  return (
    <div className="flex flex-col justify-between gap-4 rounded-lg border border-driftwood bg-sand p-5 sm:flex-row sm:items-center sm:p-6">
      {/* Kiri: Nominal Diskon */}
      <div className="">
        <p className="text-xs font-medium uppercase tracking-wide text-sage-muted">
          Promo Spesial
        </p>
        <p className="tabular-nums mt-1 font-display text-2xl font-semibold text-terracotta">
          Diskon {formatRupiah(promo.promo_discount_price)}
        </p>
      </div>

      {/* Garis Pemisah Kupon (Desktop) */}
      <div className="hidden h-12 border-l border-dashed border-pine-ink sm:block" />

      {/* Kanan: Kode Promo + Tombol Salin  */}
      <div className="flex items-center gap-3">
        <span className="rounded-md border border-dashed border-driftwood bg-linen px-3 py-1.5 font-mono text-sm font-semibold tracking-wider text-pine-ink">
          {promo.promo_code}
        </span>
        <Button
          type="button"
          onClick={handleCopyCode}
          className="h-9 gap-1.5 bg-terracotta text-linen hover:bg-terracotta/90"
        >
          <>
            <Copy className="h-4 w-4" aria-hidden="true" />
            Salin Kode
          </>
        </Button>
      </div>
    </div>
  );
}
