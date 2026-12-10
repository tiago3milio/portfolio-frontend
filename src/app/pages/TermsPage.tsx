import { ArrowLeft, FileText } from "lucide-react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { usePageMeta } from "../../hooks/usePageMeta";

export default function TermsPage() {
  usePageMeta({
    title: "Termos de Uso | Tiago Santos",
    description:
      "Termos de Uso do portfólio profissional de Tiago Santos, Software Developer.",
    path: "/termos",
  });

  return (
    <div className="min-h-screen bg-black px-4 py-16 text-white sm:px-6 lg:px-8">
      <main className="mx-auto max-w-3xl">
        <div className="mb-10">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="mb-8 border-white/15 bg-white/5 hover:border-cyan-500/40 hover:bg-cyan-500/10"
          >
            <Link to="/">
              <ArrowLeft className="h-4 w-4" />
              Voltar ao Portfólio
            </Link>
          </Button>

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 font-mono text-xs text-cyan-400">
            <FileText className="h-3.5 w-3.5" />
            Condições Gerais
          </div>
          <h1 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Termos de{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Uso
            </span>
          </h1>
          <p className="font-mono text-xs text-gray-400">
            Última atualização: 2026
          </p>
        </div>

        <article className="space-y-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 leading-relaxed text-gray-300 sm:p-10">
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              1. Finalidade do Site
            </h2>
            <p className="text-sm text-gray-400">
              Este website funciona como portfólio pessoal e profissional de{" "}
              <strong>Tiago Santos</strong>, apresentando projetos, competências
              técnicas e canais de contacto direto.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              2. Propriedade Intelectual
            </h2>
            <p className="text-sm text-gray-400">
              Os textos, design, logótipo e materiais originais apresentados
              neste portfólio pertencem a Tiago Santos, salvo indicação em
              contrário ou projetos disponibilizados sob licenças open-source
              nos respetivos repositórios do GitHub.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              3. Links Externos
            </h2>
            <p className="text-sm text-gray-400">
              Este site contém ligações para plataformas externas (como GitHub,
              LinkedIn e demonstrações de projetos). Não somos responsáveis pelo
              conteúdo nem pelas políticas de privacidade de websites de
              terceiros.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              4. Utilização Adequada
            </h2>
            <p className="text-sm text-gray-400">
              O utilizador compromete-se a não utilizar o formulário de contacto
              para envio de spam, conteúdo malicioso ou tentativas de acesso não
              autorizado às áreas administrativas do website.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">5. Contacto</h2>
            <p className="text-sm text-gray-400">
              Dúvidas sobre estes Termos de Uso podem ser enviadas para{" "}
              <a
                href="mailto:tiagoemiliodsantos@gmail.com"
                className="text-cyan-400 hover:underline"
              >
                tiagoemiliodsantos@gmail.com
              </a>
              .
            </p>
          </section>
        </article>
      </main>
    </div>
  );
}
