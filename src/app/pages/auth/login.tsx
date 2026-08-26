import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { toast } from "sonner";

import {
  BsArrowRight,
  BsEnvelope,
  BsEye,
  BsEyeSlash,
  BsLock,
} from "react-icons/bs";

import { setToken } from "../../../lib/auth";
import { login } from "../../../api/auth";
import { Button } from "../../components/ui/button";
import type { LoginSchemaDTO } from "../../schemas/auth-schema";

const fieldBase =
  "flex h-12 items-center gap-3 rounded-xl border px-4 text-slate-400 transition focus-within:border-blue-200 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      login(email, password),

    onSuccess: (data) => {
      setToken(data.token);

      queryClient.invalidateQueries({
        queryKey: ["me"],
      });

      navigate("/admin", { replace: true });

      toast.success("Sessão iniciada com sucesso!");
    },

    onError: (error) => {
      if (isAxiosError<{ message?: string }>(error)) {
        toast.error(error.response?.data.message || "Erro ao iniciar sessão.");
      }
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchemaDTO>();

  const onSubmit = handleSubmit(async (formData: LoginSchemaDTO) => {
    mutation.mutate({
      email: formData.email,
      password: formData.password,
    });
  });

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <main className="relative flex min-h-screen items-center justify-center px-6">
        <section className="w-full max-w-md rounded-3xl border border-slate-80 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Olá, seja bem-vindo!
            </h1>
            <p className="mt-4 text-sm leading-7 text-slate-500">
              Introduza as suas credenciais para continuar.
            </p>
          </div>

          <form className="space-y-6" autoComplete="on" onSubmit={onSubmit}>
            <div>
              <label
                htmlFor="email"
                className="mb-3 block text-base font-medium text-slate-900"
              >
                Email
              </label>
              <div
                className={`${fieldBase} ${errors.email ? "border-red-200 bg-red-50/70" : "border-transparent bg-slate-100"}`}
              >
                <BsEnvelope className="h-4 w-4 shrink-0" />
                <input
                  id="email"
                  type="email"
                  autoComplete="username"
                  placeholder="seu@email.com"
                  className="h-full w-full border-0 bg-transparent text-sm text-slate-700 outline-none placeholder:text-sm placeholder:text-slate-400"
                  {...register("email")}
                />
              </div>
              {errors.email && (
                <p className="mt-2 text-sm text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-3 block text-base font-medium text-slate-900"
              >
                Palavra-passe
              </label>
              <div
                className={`${fieldBase} ${errors.password ? "border-red-200 bg-red-50/70" : "border-transparent bg-slate-100"}`}
              >
                <BsLock className="h-4 w-4 shrink-0" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Palavra-passe"
                  className="h-full w-full border-0 bg-transparent text-sm text-slate-700 outline-none placeholder:text-sm placeholder:text-slate-400"
                  {...register("password")}
                />
                <button
                  type="button"
                  className="text-slate-400 transition hover:text-slate-600"
                  aria-label={
                    showPassword
                      ? "Ocultar palavra-passe"
                      : "Mostrar palavra-passe"
                  }
                  onClick={() => setShowPassword((value) => !value)}
                >
                  {showPassword ? (
                    <BsEyeSlash className="h-4 w-4" />
                  ) : (
                    <BsEye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-2 text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3 text-base sm:flex-row sm:items-center sm:justify-between">
              <label className="inline-flex cursor-pointer items-center gap-2 text-slate-500">
                <input
                  type="checkbox"
                  className="w-3 rounded border-slate-300 text-blue-600 focus:ring-blue-200"
                  {...register("rememberMe")}
                />
                <span className="text-sm">Lembrar-me</span>
              </label>
              <Link
                to="/auth/forgot-password"
                className="text-blue-600 text-sm transition hover:text-blue-700"
              >
                Esqueceu-se da palavra-passe?
              </Link>
            </div>

            <Button
              size="lg"
              type="submit"
              disabled={mutation.isPending}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-indigo-600"
            >
              {mutation.isPending ? "A entrar..." : "Entrar"}
              <BsArrowRight className="h-5 w-5" />
            </Button>
          </form>
        </section>
      </main>
    </div>
  );
}
