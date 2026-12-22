import { createContext, useContext, useState } from "react";
import { toast } from "sonner";
import { loginUser, logoutUser, registerUser } from "@/services/authService";

const TOKEN_KEY = "token";
const USER_KEY = "user";

const AuthContext = createContext(null);

function getStoredUser() {
  try {
    const saved = localStorage.getItem(USER_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    localStorage.removeItem(USER_KEY);
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser());
  const [token, setToken] = useState(
    () => localStorage.getItem(TOKEN_KEY) || "",
  );
  const [isLoading, setIsLoading] = useState(true);

  //cek sesi login saat aplikasi pertama kali dibuka / di-refresh

  const isAuthenticated = Boolean(token && user);
  //   useEffect(() => {
  //     const restoreSession = async () => {
  //       const savedToken = localStorage.getItem(TOKEN_KEY);
  //       if (!savedToken) {
  //         setIsLoading(false);
  //         return;
  //       }

  //       try {
  //         const currentUser = await getLoggedUser();
  //         setUser(currentUser);
  //         setToken(savedToken);
  //       } catch (error) {
  //         console.error("Session tidak valid:", error);
  //         localStorage.removeItem(TOKEN_KEY);
  //         setUser(null);
  //         setToken(null);
  //       } finally {
  //         setIsLoading(false);
  //       }
  //     };

  //     restoreSession;
  //   }, []);

  const login = async (credentials) => {
    const result = await loginUser(credentials);

    const receivedToken = result?.token || result?.data?.token;
    const receivedUser = result?.data?.user ||
      result?.data || { email: credentials.email };
    if (!receivedToken) {
      throw new Error("Token tidak ditemukan dari respons server.");
    }

    localStorage.setItem(TOKEN_KEY, receivedToken);
    localStorage.setItem(USER_KEY, JSON.stringify(receivedUser));

    setToken(receivedToken);
    setUser(receivedUser);

    toast.success("Berhasil masuk. Selamat datang kembali!");
    return result;
  };

  const register = async (payload) => {
    const result = await registerUser(payload);
    toast.success("Registrasi berhasil! Silahkan masuk dengan akun barumu.");
    return result;
  };

  const logout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error("Error logout server:", error);
    } finally {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      setToken("");
      setUser(null);
      toast.success("Kamu telah keluar dari akun.");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth haris digunakan di dalam <AuthProvider>.");
  }
  return context;
}
