import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { toast } from "sonner";
import { BsArrowLeft, BsArrowRight, BsEnvelope } from "react-icons/bs";

import { requestPasswordReset } from "../../../api/auth";
import { Button } from "../../components/ui/button";
import { usePageMeta } from "../../../hooks/usePageMeta";

const fieldBase =
  "flex h-12 items-center gap-3 rounded-xl border px-4 text-slate-400 transition focus-within:border-cyan-500 focus-within:bg-slate-900 focus-within:ring-4 focus-within:ring-cyan-500/20";
  
interface ForgotPasswordFormData {
  email: string;
}

export default function ForgotPasswordPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  usePageMeta({
    title: "Recuperar Palavra-passe | Tiago Santos",
    description: "Solicite a recuperação da palavra-passe da sua conta.",
    path: "/auth/forgot-password",
    noIndex: true,
  });

  const mutation = useMutation({
    mutationFn: (email: string) => requestPasswordReset(email),
    onSuccess: () => {
      setIsSubmitted(true);
      toast.success("E-mail de recuperação enviado com sucesso!");
    },
    onError: (error) => {
      if (isAxiosError<{ message?: string }>(error)) {
        toast.error(error.response?.data.message || "Erro ao solicitar recuperação.");
      }
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>();

  const onSubmit = handleSubmit((data) => {
    mutation.mutate(data.email);
  });

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <main className="relative flex min-h-screen items-center justify-center px-6">
        <section className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Recuperar palavra-passe
            </h1>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              Introduza o seu e-mail para receber as instruções de recuperação.
            </p>
          </div>

          {isSubmitted ? (
            <div className="space-y-6 text-center">
              <div className="rounded-2xl border border-blue-500/20 bg-blue-500/10 p-4 text-sm text-blue-300">
                Verifique a sua caixa de entrada. Se a conta existir, enviámos um link de redefinição.
              </div>
              <Link
                to="/auth/login"
                className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
              >
                <BsArrowLeft className="h-4 w-4" /> Voltar ao login
              </Link>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={onSubmit}>
              <div>
                <label htmlFor="email" className="mb-3 block text-sm font-medium text-slate-200">
                  Email
                </label>
                <div
                  className={`${fieldBase} ${
                    errors.email ? "border-red-500/50 bg-red-950/20" : "border-slate-800 bg-slate-950"
                  }`}
                >
                  <BsEnvelope className="h-4 w-4 shrink-0" />
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="seu@email.com"
                    className="h-full w-full border-0 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
                    {...register("email", { required: "O e-mail é obrigatório" })}
                  />
                </div>
                {errors.email && (
                  <p className="mt-2 text-sm text-red-500">{errors.email.message}</p>
                )}
              </div>

              <Button
                size="lg"
                type="submit"
                disabled={mutation.isPending}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-indigo-600"
              >
                {mutation.isPending ? "A enviar..." : "Enviar instruções"}
                <BsArrowRight className="h-5 w-5" />
              </Button>

              <div className="text-center">
                <Link
                  to="/auth/login"
                  className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
                >
                  <BsArrowLeft className="h-4 w-4" /> Voltar ao login
                </Link>
              </div>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}