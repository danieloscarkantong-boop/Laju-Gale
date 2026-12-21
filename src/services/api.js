import axios from "axios";

// Mengambil nilai konfigurasi dari file .env.local
const BASE_URL = import.meta.env.VITE_BASE_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

/**
 * Instance Axios utama untuk seluruh panggilan API Travel Booking.
 * - Otomatis menambahkan prefix /api/v1 ke setiap URL.
 * - Otomatis mengirim header apiKey pada setiap request.
 */
const api = axios.create({
  baseURL: `${BASE_URL}/api/v1`,
  headers: {
    apiKey: API_KEY,
    "Content-Type": "application/json",
  },
});

/**
 * Request Interceptor:
 * Berjalan otomatis sebelum request dikirim ke server.
 * Jika token JWT tersimpan di localStorage, header Authorization akan ditambahkan.
 */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

export default api;
