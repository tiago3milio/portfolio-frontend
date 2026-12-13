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
import { usePageMeta } from "../../../hooks/usePageMeta";

const fieldBase =
  "flex h-12 items-center gap-3 rounded-xl border px-4 text-slate-400 transition focus-within:border-cyan-500 focus-within:bg-slate-900 focus-within:ring-4 focus-within:ring-cyan-500/20";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  usePageMeta({
    title: "Iniciar Sessão | Tiago Santos",
    description: "Área reservada de administração do portfólio de Tiago Santos.",
    path: "/auth/login",
    noIndex: true,
  });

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
        if (!error.response) {
          toast.error("Não foi possível ligar ao servidor.");
          return;
        }

        if (error.response.status >= 500) {
          toast.error("Ocorreu um erro no servidor. Tente novamente.");
          return;
        }

        toast.error(error.response.data.message || "Erro ao iniciar sessão.");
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
        <section className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Olá, seja bem-vindo!
            </h1>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              Introduza as suas credenciais para continuar.
            </p>
          </div>

          <form className="space-y-6" autoComplete="on" onSubmit={onSubmit}>
            <div>
              <label
                htmlFor="email"
                className="mb-3 block text-sm font-medium text-slate-200"
              >
                Email
              </label>
              <div
                className={`${fieldBase} ${errors.email ? "border-red-500/50 bg-red-950/20" : "border-slate-800 bg-slate-950"}`}
              >
                <BsEnvelope className="h-4 w-4 shrink-0" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="seu@email.com"
                  className="h-full w-full border-0 bg-transparent text-sm text-slate-100 outline-none placeholder:text-sm placeholder:text-slate-500"
                  {...register("email")}
                />
              </div>
              {errors.email && (
                <p className="mt-2 text-sm text-red-400">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-3 block text-sm font-medium text-slate-200"
              >
                Palavra-passe
              </label>
              <div
                className={`${fieldBase} ${errors.password ? "border-red-500/50 bg-red-950/20" : "border-slate-800 bg-slate-950"}`}
              >
                <BsLock className="h-4 w-4 shrink-0" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Palavra-passe"
                  className="h-full w-full border-0 bg-transparent text-sm text-slate-100 outline-none placeholder:text-sm placeholder:text-slate-500"
                  {...register("password")}
                />
                <button
                  type="button"
                  className="text-slate-400 transition hover:text-slate-200"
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
                <p className="mt-2 text-sm text-red-400">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3 text-base sm:flex-row sm:items-center sm:justify-between">
              <label className="inline-flex cursor-pointer items-center gap-2 text-slate-300">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-600 bg-slate-950 text-cyan-500 focus:ring-cyan-500/30"
                  {...register("rememberMe")}
                />
                <span className="text-sm">Lembrar-me</span>
              </label>
              <Link
                to="/auth/forgot-password"
                className="text-cyan-400 text-sm transition hover:text-cyan-300"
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
