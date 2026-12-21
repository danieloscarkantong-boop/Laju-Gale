/**
 * CategoryBar menampilkan deretan tombol filter kategori wisata.
 * @param {Array} categories - Daftar objek kategori ({ id, name, icon }).
 * @param {string} activeCategory - Nama/ID kategori yang sedang dipilih.
 * @param {function} onSelectCategory - Fungsi yang dipanggil saat user mengklik kategori.
 */

export default function CategoryBar({
  categories = [],
  activeCategory,
  onSelectCategory,
}) {
  if (!categories.length) return null;

  return (
    <section aria-label="Kategori wisata">
      <div className="flex items-center gap-2.5 overflow-x-auto pb-2">
        {categories.map((category) => {
          const isActive = activeCategory === category.id;
          const IconComponent = category.icon;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory?.(category.id)}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                isActive
                  ? "border-lagoon bg-lagoon text-linen"
                  : "border-driftwood bg-linen text-pine-ink hover:border-lagoon hover:text-lagoon"
              }`}
            >
              {IconComponent && (
                <IconComponent
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              )}
              <span>{category.name}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
