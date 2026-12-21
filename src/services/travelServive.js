import api from "./api";

/**
 * Mengambil seluruh data banner dari API.
 * Endpoint: GET /api/v1/banners
 * @returns {Promise<Array>} Daftar objek banner
 */
export async function getBanners() {
  const response = await api.get("/banners");
  return response.data?.data ?? [];
}

/**
 * Mengambil seluruh data kategori wisata dari API.
 * Endpoint: GET /api/v1/categories
 * @returns {Promise<Array>} Daftar objek kategori ({ id, name, imageUrl })
 */
export async function getCategories() {
  const response = await api.get("/categories");
  return response.data?.data ?? [];
}

/**
 * Mengambil seluruh data promo dari API.
 * Endpoint: GET /api/v1/promos
 * @returns {Promise<Array>} Daftar objek promo
 */
export async function getPromos() {
  const response = await api.get("/promos");
  return response.data?.data ?? [];
}

/**
 * Mengambil seluruh data aktivitas wisata dari API.
 * Endpoint: GET /api/v1/activities
 * @returns {Promise<Array>} Daftar objek aktivitas
 */
export async function getActivities() {
  const response = await api.get("/activities");
  return response.data?.data ?? [];
}

/**
 * Mengambil aktivitas berdasarkan ID kategori tertentu.
 * Endpoint: GET /api/v1/activities-by-category/:categoryId
 * @param {string} categoryId - ID kategori yang dipilih
 * @returns {Promise<Array>} Daftar objek aktivitas di kategori tersebut
 */
export async function getActivitiesByCategory(categoryId) {
  const response = await api.get(`/activities-by-category/${categoryId}`);
  return response.data?.data ?? [];
}

/**
 * Mengambil detail satu aktivitas wisata berdasarkan ID.
 * Endpoint: GET /api/v1/activity/:id
 * @param {string} id - ID aktivitas dari URL parameter
 * @returns {Promise<object|null>} Objek detail aktivitas
 */
export async function getActivityById(id) {
  const response = await api.get(`/activity/${id}`);
  return response.data?.data ?? null;
}
