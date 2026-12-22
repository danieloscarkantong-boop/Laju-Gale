import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Loader2, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

/**
 * Halaman Registrasi pengguna baru (/register).
 */

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    password: "",
    passwordRepeat: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (form.password.length < 6) {
      toast.error("Kata sandi minimal 6 karakter.");
      return;
    }

    if (form.password !== form.passwordRepeat) {
      toast.error("Konfirmasi kata sandi tidak sama.");
      return;
    }

    setIsSubmitting(true);
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        phoneNumber: form.phoneNumber.trim(),
        password: form.password,
        passwordRepeat: form.passwordRepeat,
        role: "user",
      });
      navigate("/login");
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Registrasi gagal. Silahkan periksa kembali data yang kamu masukkan.";
      console.error("Error register", error);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <section className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center px-4 py-12 sm:px-6">
      <div className="rounded-lg border border-driftwood bg-sand p-6 sm:p-8">
        <div className="mb-6 text-center">
          <h1 className="font-display text-3xl font-semibold text-pine-ink">
            Buat Akun Baru
          </h1>
          <p className="mt-2 text-sm text-sage-muted">
            Daftar gratis untuk mulai memesan aktivitas wisata pilihanmu.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* nama lengkap */}
          <div className="">
            <label
              htmlFor="name"
              className="mb-1.5 block text-sm font-medium text-pine-ink"
            >
              Nama
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Nama Anda"
              className="h-11 w-full rounded-md border border-driftwood bg-linen px-3.5 text-sm text-pine-ink placeholder:text-sage-muted/70 focus:border-lagoon focus:outline-none"
            />
          </div>

          {/* Email */}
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
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="nama@email.com"
              className="h-11 w-full rounded-md border border-driftwood bg-linen px-3.5 text-sm text-pine-ink placeholder:text-sage-muted focus:border-lagoon focus:outline-none "
            />
          </div>

          {/* nomor telepon */}
          <div className="">
            <label
              htmlFor="phoneNumber"
              className="mb-1.5 block text-sm font-medium text-pine-ink"
            >
              Nomor Telepon
            </label>
            <input
              id="phoneNumber"
              name="phoneNumber"
              type="tel"
              required
              value={form.phoneNumber}
              onChange={handleChange}
              placeholder="0812345678"
              className="h-11 w-full rounded-md border border-driftwood bg-linen px-3.5 text-sm text-pine-ink placeholder:text-sage-muted focus:border-lagoon focus:outline-none "
            />
          </div>

          {/* password */}
          <div className="">
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-medium text-pine-ink"
            >
              Kata Sandi
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              value={form.password}
              onChange={handleChange}
              placeholder="minimal 6 karakter"
              className="h-11 w-full rounded-md border border-driftwood bg-linen px-3.5 text-sm text-pine-ink placeholder:text-sage-muted focus:border-lagoon focus:outline-none "
            />
          </div>

          {/* konfirmasi password */}
          <div className="">
            <label
              htmlFor="passwordRepeat"
              className="mb-1.5 block text-sm font-medium text-pine-ink"
            >
              Ulangi Kata Sandi
            </label>
            <input
              id="passwordRepeat"
              name="passwordRepeat"
              type="password"
              autoComplete="new-password"
              required
              value={form.passwordRepeat}
              onChange={handleChange}
              placeholder="Ketik ulang kata sandi"
              className="h-11 w-full rounded-md border border-driftwood bg-linen px-3.5 text-sm text-pine-ink placeholder:text-sage-muted focus:border-lagoon focus:outline-none "
            />
          </div>

          {/* tombol dafter */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 h-11 w-full cursor-pointer gap-2 bg-lagoon text-sm font-medium text-linen hover:bg-lagoon/90 disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Mendaftarkan...
              </>
            ) : (
              <>
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                Daftar
              </>
            )}
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-sage-muted">
          Sudah punya akun?{" "}
          <Link to="/login" className="font-medium text-lagoon hover:underline">
            Masuk di sini
          </Link>
        </p>
      </div>
    </section>
  );
}
