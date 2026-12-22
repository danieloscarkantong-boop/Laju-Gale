import api from "./api";

/**
 * Mengambil seluruh daftar item di keranjang pengguna yang sedang login.
 * Endpoint: GET /carts
 */
export const getCarts = async () => {
  const response = await api.get("/carts");
  return response.data?.data ?? [];
};

/**
 * Menambahkan aktivitas ke keranjang.
 * Endpoint: POST /add-cart
 * @param {string} activityId - ID aktivitas yang ingin ditambahkan.
 */
export const addToCart = async (activityId) => {
  const response = await api.post("/add-cart", { activityId });
  return response.data;
};

/**
 * Memperbarui jumlah (quantity) item tertentu di dalam keranjang.
 * Endpoint: POST /update-cart/:cartId
 * @param {string} cartId - ID item keranjang (bukan activityId).
 * @param {number} quantity - Jumlah peserta baru.
 */
export const updateCartQuantity = async (cartId, quantity) => {
  const response = await api.post(`/update-cart/${cartId}`, { quantity });
  return response.data;
};

/**
 * Menghapus item dari keranjang.
 * Endpoint: DELETE /delete-cart/:cartId
 * @param {string} cartId - ID item keranjang yang ingin dihapus.
 */
export const deleteCartItem = async (cartId) => {
  const response = await api.delete(`/delete-cart/${cartId}`);
  return response.data;
};
