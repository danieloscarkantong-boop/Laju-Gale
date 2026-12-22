import api from "./api";

/**
 * Mendaftarkan akun pengguna baru.
 * @param {{ name: string, email: string, password: string, passwordRepeat: string, role?: string, profilePictureUrl?: string, phoneNumber?: string }} payload
 */
export const registerUser = async (payload) => {
  const response = await api.post("/register", { role: "user", ...payload });
  return response.data;
};

/**
 * Login pengguna dan mengembalikan token JWT beserta data user.
 * @param {{ email: string, password: string }} payload
 */
export const loginUser = async (payload) => {
  const response = await api.post("/login", payload);
  return response.data;
};

/**
 * Logout pengguna dari server.
 */
export const logoutUser = async () => {
  const response = await api.get("/logout");
  return response.data;
};

/**
 * Mengambil profil pengguna yang sedang login berdasarkan token JWT aktif.
 */
export const getLoggedUser = async () => {
  const response = await AudioParam.get("/user");
  return response.data?.data ?? null;
};
