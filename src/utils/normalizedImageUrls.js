/**
 * Menormalkan data imageUrls dari API menjadi array URL gambar yang valid.
 * Menangani kasus di mana API mengirim string JSON seperti:
 * '["https://images.unsplash.com/..."]' atau array berisi string JSON tersebut.
 *
 * @param {string|string[]|null|undefined} rawImageUrls - Data imageUrls mentah dari API.
 * @returns {string[]} Array URL gambar bersih yang siap dipakai di atribut src <img>.
 */
export function normalizeImageUrls(rawImageUrls) {
  if (!rawImageUrls) return [];

  // 1. Jika API mengirim satu string (bukan array), coba parse sebagai JSON
  let items = rawImageUrls;
  if (typeof items === "string") {
    const trimmed = items.trim();
    if (trimmed.startsWith("[")) {
      try {
        items = JSON.parse(trimmed);
      } catch {
        items = [trimmed];
      }
    } else {
      items = [trimmed];
    }
  }

  if (!Array.isArray(items)) return [];

  // 2. Ratakan elemen array jika ada elemen yang juga berupa string JSON array
  return items
    .flatMap((entry) => {
      if (typeof entry !== "string") return [];
      const trimmed = entry.trim();

      if (trimmed.startsWith("[")) {
        try {
          const parsed = JSON.parse(trimmed);
          return Array.isArray(parsed) ? parsed : [parsed];
        } catch {
          return [];
        }
      }

      return [trimmed];
    })
    .filter(
      (url) =>
        typeof url === "string" &&
        (url.startsWith("http://") ||
          url.startsWith("https://") ||
          url.startsWith("/")),
    );
}
