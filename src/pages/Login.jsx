import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2, LogIn } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

// Halaman Login pengguna (/login)
export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.email.trim() || !form.password) {
      toast.error("Email dan kata sandi wajin diisi.");
      return;
    }

    setIsSubmitting(true);
    try {
      await login({
        email: form.email.trim(),
        password: form.password,
      });
      navigate("/", { replace: true });
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Gagal masuk.Periksa kembali email dan kata sandi.";
      console.error("Error login:", error);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center  px-4 py-12 sm:px-6">
      <div className="rounded-lg border border-driftwood bg-sand p-6 sm:p-6">
        <div className="mb-6 text-center">
          <h1 className="font-display text-3xl font-semibold text-pine-ink">
            Masuk ke Akun
          </h1>
          <p className="mt-2 text-sm text-sage-muted">
            Lanjutkan rencana perjalanan dan kelola keranjang wisatamu.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* input email */}
          <div className="">
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-pine-ink"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="temail"
              autoComplete="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="nama@email.com"
              className="h-11 w-full rounded-md border border-driftwood bg-linen px-3.5 text-sm text-pine-ink placeholder:text-sage-muted/70 focus:border-lagoon focus:outline-none"
            />
          </div>

          {/* input passwordd */}
          <div className="">
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-medium text-pine-ink"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={form.password}
                onChange={handleChange}
                placeholder="Masukkan kata sandi"
                className="h-11 w-full rounded-md border border-driftwood bg-linen px-3.5 pr-11 text-sm text-pine-ink placeholder:text-sage-muted/70 focus:border-lagoon focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword
                    ? "sembunyikan kata sandi"
                    : "tampilkan kata sandi"
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-sage-muted hover:text-pine-ink"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* tombol submit */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 h-11 w-full cursor-pointer gap-2 bg-lagoon text-sm font-medium text-linen hover:bg-lagoon/90 disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="ture" />
                Memproses...
              </>
            ) : (
              <>
                <LogIn className="h-4 w-4" aria-hidden="true" />
                Masuk
              </>
            )}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-sage-muted">
          Belum punya akun?{" "}
          <Link
            to="/register"
            className="font-medium text-lagoon hover:underline"
          >
            Daftar sekarang
          </Link>
        </p>
      </div>
    </section>
  );
}
