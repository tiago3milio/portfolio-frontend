import { motion } from "motion/react";
import { ArrowLeft, CheckCircle2, Github, Mail } from "lucide-react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { usePageMeta } from "../../hooks/usePageMeta";

export default function ThankYouPage() {
  usePageMeta({
    title: "Mensagem Enviada | Tiago Santos",
    description:
      "Obrigado pelo seu contacto! Recebi a sua mensagem e responderei normalmente em até 24 horas.",
    path: "/obrigado",
    noIndex: true,
  });

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4 py-16 text-white">
      <div className="pointer-events-none absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-[128px]" />
      <div className="pointer-events-none absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-indigo-500/15 blur-[128px]" />

      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-xl rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-8 text-center shadow-2xl backdrop-blur-xl sm:p-12"
      >
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, type: "spring", stiffness: 260 }}
          className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 shadow-lg shadow-cyan-500/30"
        >
          <CheckCircle2 className="h-8 w-8 text-white" />
        </motion.div>

        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-cyan-400">
          Contacto recebido
        </p>
        <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Obrigado pela sua{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
            mensagem!
          </span>
        </h1>
        <p className="mb-8 text-base leading-relaxed text-gray-400">
          Recebi o seu contacto com sucesso. Vou analisar a sua mensagem e
          responder normalmente em até 24 horas.
        </p>

        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-indigo-600"
          >
            <Link to="/">
              <ArrowLeft className="h-4 w-4" />
              Voltar ao Portfólio
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-cyan-500/40 hover:border-cyan-400 hover:bg-cyan-500/10"
          >
            <a
              href="https://github.com/tiago3milio"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-4 w-4" />
              Ver GitHub
            </a>
          </Button>
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 font-mono text-xs text-gray-500">
          <Mail className="h-3.5 w-3.5 text-cyan-400" />
          tiagoemiliodsantos@gmail.com
        </p>
      </motion.main>
    </div>
  );
}
