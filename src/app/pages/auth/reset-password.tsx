import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { toast } from "sonner";
import { BsArrowRight, BsEye, BsEyeSlash, BsLock } from "react-icons/bs";

import { resetPassword } from "../../../api/auth";
import { Button } from "../../components/ui/button";
import { usePageMeta } from "../../../hooks/usePageMeta";

const fieldBase =
  "flex h-12 items-center gap-3 rounded-xl border px-4 text-slate-400 transition focus-within:border-cyan-500 focus-within:bg-slate-900 focus-within:ring-4 focus-within:ring-cyan-500/20";
  
export default function ResetPasswordPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  usePageMeta({
    title: "Redefinir Palavra-passe | Tiago Santos",
    description: "Defina uma nova palavra-passe para a sua conta.",
    path: "/auth/reset-password",
    noIndex: true,
  });

  const token = searchParams.get("token") || "";

  const mutation = useMutation({
    mutationFn: (password: string) => resetPassword({ token, password }),
    onSuccess: () => {
      toast.success("Palavra-passe alterada com sucesso!");
      navigate("/auth/login", { replace: true });
    },
    onError: (error) => {
      if (isAxiosError<{ message?: string }>(error)) {
        toast.error(error.response?.data.message || "Erro ao redefinir palavra-passe.");
      }
    },
  });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const passwordValue = watch("password");

  const onSubmit = handleSubmit((data) => {
    if (!token) {
      toast.error("Token de redefinição inválido ou ausente.");
      return;
    }
    mutation.mutate(data.password);
  });

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <main className="relative flex min-h-screen items-center justify-center px-6">
        <section className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Nova palavra-passe
            </h1>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              Crie uma nova palavra-passe forte para a sua conta.
            </p>
          </div>

          <form className="space-y-6" onSubmit={onSubmit}>
            <div>
              <label htmlFor="password" className="mb-3 block text-sm font-medium text-slate-200">
                Nova palavra-passe
              </label>
              <div
                className={`${fieldBase} ${
                  errors.password ? "border-red-500/50 bg-red-950/20" : "border-slate-800 bg-slate-950"
                }`}
              >
                <BsLock className="h-4 w-4 shrink-0" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="••••••••"
                  className="h-full w-full border-0 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
                  {...register("password", {
                    required: "A palavra-passe é obrigatória",
                    minLength: { value: 8, message: "Mínimo de 8 caracteres" },
                  })}
                />
                <button
                  type="button"
                  className="text-slate-400 transition hover:text-slate-200"
                  aria-label={
                    showPassword
                      ? "Ocultar palavra-passe"
                      : "Mostrar palavra-passe"
                  }
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? <BsEyeSlash className="h-4 w-4" /> : <BsEye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-2 text-sm text-red-500">{errors.password.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="confirmPassword" className="mb-3 block text-sm font-medium text-slate-200">
                Confirmar palavra-passe
              </label>
              <div
                className={`${fieldBase} ${
                  errors.confirmPassword ? "border-red-500/50 bg-red-950/20" : "border-slate-800 bg-slate-950"
                }`}
              >
                <BsLock className="h-4 w-4 shrink-0" />
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="••••••••"
                  className="h-full w-full border-0 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
                  {...register("confirmPassword", {
                    required: "Confirme a palavra-passe",
                    validate: (value) =>
                      value === passwordValue || "As palavras-passe não coincidem",
                  })}
                />
                <button
                  type="button"
                  className="text-slate-400 transition hover:text-slate-200"
                  aria-label={
                    showConfirmPassword
                      ? "Ocultar confirmação de palavra-passe"
                      : "Mostrar confirmação de palavra-passe"
                  }
                  onClick={() => setShowConfirmPassword((v) => !v)}
                >
                  {showConfirmPassword ? <BsEyeSlash className="h-4 w-4" /> : <BsEye className="h-4 w-4" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-2 text-sm text-red-500">{errors.confirmPassword.message}</p>
              )}
            </div>

            <Button
              size="lg"
              type="submit"
              disabled={mutation.isPending || !token}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-indigo-600"
            >
              {mutation.isPending ? "A guardar..." : "Redefinir palavra-passe"}
              <BsArrowRight className="h-5 w-5" />
            </Button>
          </form>
        </section>
      </main>
    </div>
  );
}