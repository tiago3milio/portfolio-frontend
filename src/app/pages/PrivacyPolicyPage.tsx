import { ArrowLeft, Shield } from "lucide-react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { usePageMeta } from "../../hooks/usePageMeta";

export default function PrivacyPolicyPage() {
  usePageMeta({
    title: "Política de Privacidade | Tiago Santos",
    description:
      "Política de Privacidade do portfólio de Tiago Santos: como os dados do formulário de contacto e cookies analíticos são tratados em conformidade com o RGPD.",
    path: "/privacidade",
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
            <Shield className="h-3.5 w-3.5" />
            Privacidade & RGPD
          </div>
          <h1 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Política de{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Privacidade
            </span>
          </h1>
          <p className="font-mono text-xs text-gray-400">
            Última atualização: 2026
          </p>
        </div>

        <article className="space-y-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 leading-relaxed text-gray-300 sm:p-10">
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              1. Responsável pelo Tratamento
            </h2>
            <p className="text-sm text-gray-400">
              Este portfólio pessoal é mantido por <strong>Tiago Santos</strong>,
              residente em Bragança, Portugal. Para qualquer questão relacionada
              com privacidade ou proteção de dados, pode contactar através do
              email{" "}
              <a
                href="mailto:tiagoemiliodsantos@gmail.com"
                className="text-cyan-400 hover:underline"
              >
                tiagoemiliodsantos@gmail.com
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              2. Dados Recolhidos
            </h2>
            <p className="text-sm text-gray-400">
              Apenas recolhemos os dados que fornecer voluntariamente através do
              formulário de contacto (nome, endereço de email, assunto e
              mensagem), utilizados exclusivamente para responder ao seu pedido
              ou proposta profissional. O envio do formulário é processado
              através do serviço <strong>Web3Forms</strong>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              3. Cookies e Google Analytics
            </h2>
            <p className="text-sm text-gray-400">
              Utilizamos armazenamento local (<code>localStorage</code>) para
              memorizar a sua escolha no banner de cookies. Caso aceite os
              cookies analíticos, o <strong>Google Analytics 4</strong> é
              carregado para recolher estatísticas agregadas de visitas e
              desempenho do site. Se recusar, nenhum script de rastreamento ou
              cookie analítico é carregado.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              4. Conservação e Partilha de Dados
            </h2>
            <p className="text-sm text-gray-400">
              Os dados enviados por email são conservados apenas pelo período
              necessário para dar seguimento à comunicação. Não vendemos nem
              cedemos os seus dados pessoais a terceiros para fins comerciais.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              5. Os Seus Direitos (RGPD)
            </h2>
            <p className="text-sm text-gray-400">
              Nos termos do Regulamento Geral sobre a Proteção de Dados (RGPD),
              tem direito a solicitar o acesso, retificação ou eliminação dos
              seus dados pessoais, bem como revogar o consentimento de cookies a
              qualquer momento através do botão &ldquo;Preferências de
              cookies&rdquo; no rodapé do site ou enviando email para{" "}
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
