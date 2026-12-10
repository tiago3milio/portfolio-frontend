import { Link, useNavigate } from "react-router";
import { BsArrowLeft, BsHouse } from "react-icons/bs";
import { Button } from "../components/ui/button";
import { usePageMeta } from "../../hooks/usePageMeta";

export default function NotFoundPage() {
  const navigate = useNavigate();

  usePageMeta({
    title: "Página não encontrada (404) | Tiago Santos",
    description: "A página que procura não existe ou foi movida.",
    path: "/404",
    noIndex: true,
  });

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-6 text-slate-100">
      {/* Glow de fundo opcional */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

      <main className="relative z-10 w-full max-w-lg text-center">
        <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8 sm:p-12 shadow-2xl backdrop-blur-xl">
          {/* Código de Erro / Destaque Visual */}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-8xl font-black tracking-extrabold text-transparent sm:text-9xl">
            404
          </span>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Página não encontrada
          </h1>

          <p className="mt-4 text-sm leading-6 text-slate-400">
            A página que estás a tentar aceder não existe, foi movida ou a URL foi introduzida incorretamente.
          </p>

          {/* Ações do utilizador */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
            <Button
              variant="outline"
              onClick={() => navigate(-1)}
              className="flex items-center justify-center gap-2 border-slate-800 bg-slate-950 text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              <BsArrowLeft className="h-4 w-4" />
              Voltar atrás
            </Button>

            <Button
              asChild
              className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-indigo-600 text-white"
            >
              <Link to="/" className="flex items-center justify-center gap-2">
                <BsHouse className="h-4 w-4" />
                Ir para o Início
              </Link>
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}