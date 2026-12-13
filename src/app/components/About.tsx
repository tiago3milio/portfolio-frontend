import { motion, useScroll, useTransform } from "motion/react";
import { Code2, Palette, Zap, Users, ShieldCheck, Brain } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import image from "../assets/image.webp";
import { useRef } from "react";
import { usePublicProfile } from "../../hooks/useUser";
import { RefreshCw } from "lucide-react";

export function About() {
  const {
    data: profile,
    isLoading: isProfileLoading,
    isError: isProfileError,
    isFetching: isProfileFetching,
    refetch: refetchProfile,
  } = usePublicProfile();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const avatarSrc = profile?.avatarUrl || image;
  const displayName = profile?.name || "Tiago Santos";
  const availabilityActive = profile?.availabilityActive ?? true;
  const availabilityLabel = profile?.availabilityLabel || "Disponível";
  const aboutParagraphs = profile?.about
    ? profile.about
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
    : null;

  const principles = [
    {
      icon: Code2,
      title: "Clean Code",
      description:
        "Desenvolvimento de soluções escaláveis, organizadas e fáceis de manter.",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: Palette,
      title: "UX/UI Design",
      description:
        "Criação de interfaces modernas, intuitivas e focadas na experiência do utilizador.",
      color: "from-blue-500 to-indigo-500",
    },
    {
      icon: Zap,
      title: "Performance",
      description:
        "Otimização de aplicações para garantir rapidez, fluidez e uma melhor experiência em qualquer dispositivo.",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: Users,
      title: "Scrum & Agile",
      description:
        "Aplicação de metodologias ágeis para organizar tarefas, colaborar em equipa e melhorar o processo de desenvolvimento.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: ShieldCheck,
      title: "Segurança",
      description:
        "Atenção a boas práticas de segurança para criar aplicações mais fiáveis, protegidas e preparadas para uso real.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Brain,
      title: "Problem Solving",
      description:
        "Análise de problemas complexos e criação de soluções simples, lógicas e eficientes através do desenvolvimento de software.",
      color: "from-violet-500 to-purple-500",
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 sm:py-24 lg:py-32 relative overflow-hidden px-4 sm:px-6 md:px-12 lg:px-24"
    >
      {/* Background decoration */}
      <motion.div
        style={{ y }}
        className="absolute right-0 top-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[128px]"
      />

      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="text-cyan-400 font-mono text-sm">01.</span>
            <div className="h-px bg-gradient-to-r from-cyan-500/50 to-transparent flex-1" />
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-start mb-16">
            {/* Profile image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-xs mx-auto sm:max-w-sm lg:max-w-none lg:mx-0 lg:col-span-4"
            >
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-gradient" />

                <div className="relative">
                  <div className="relative rounded-2xl overflow-hidden border-4 border-black bg-gradient-to-br from-gray-900 to-black">
                    <img
                      src={avatarSrc}
                      alt={`${displayName} - ${profile?.headline || "Software Developer"}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Floating badge */}
                  {availabilityActive && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5, type: "spring" }}
                      className="absolute -bottom-3 right-2 sm:-bottom-4 sm:-right-4 max-w-[90%] bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl px-4 py-3 sm:p-4 shadow-lg shadow-cyan-500/50"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 shrink-0 bg-green-400 rounded-full animate-pulse" />
                        <span className="text-xs sm:text-sm font-mono font-semibold truncate">
                          {availabilityLabel}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </div>

                <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>

            {/* Text content */}
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl md:text-4xl lg:text-4xl font-bold mb-6">
                  Sobre{" "}
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                    Mim
                  </span>
                </h2>
                <div className="space-y-4 text-gray-400 leading-relaxed">
                  {isProfileLoading ? (
                    <div
                      role="status"
                      aria-label="A carregar biografia"
                      className="animate-pulse space-y-3"
                    >
                      <div className="h-4 w-full rounded bg-white/10" />
                      <div className="h-4 w-full rounded bg-white/10" />
                      <div className="h-4 w-5/6 rounded bg-white/10" />
                      <div className="h-4 w-full rounded bg-white/10" />
                      <div className="h-4 w-4/5 rounded bg-white/10" />
                    </div>
                  ) : (
                    <>
                      {isProfileError && !profile && (
                        <div
                          role="alert"
                          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-sm text-amber-200"
                        >
                          <span>
                            Não foi possível carregar os dados atualizados. A
                            mostrar a biografia predefinida.
                          </span>
                          <button
                            type="button"
                            onClick={() => refetchProfile()}
                            disabled={isProfileFetching}
                            className="inline-flex items-center gap-2 text-amber-100 transition hover:text-white disabled:opacity-60"
                          >
                            <RefreshCw
                              className={`h-4 w-4 ${isProfileFetching ? "animate-spin" : ""}`}
                            />
                            {isProfileFetching
                              ? "A tentar..."
                              : "Tentar novamente"}
                          </button>
                        </div>
                      )}

                      {aboutParagraphs && aboutParagraphs.length > 0 ? (
                        aboutParagraphs.map((paragraph, idx) => (
                          <p
                            key={idx}
                            className="text-base text-left whitespace-pre-line"
                          >
                            {paragraph}
                          </p>
                        ))
                      ) : (
                        <p className="text-base text-left">
                          Sou desenvolvedor de software apaixonado por
                          transformar problemas complexos em soluções simples,
                          robustas e bem estruturadas. Acredito que um bom
                          software começa muito antes da escrita de código,
                          passando por uma análise cuidada dos requisitos,
                          modelação do domínio e definição de uma arquitetura
                          adequada.
                          <br />
                          <br />
                          Ao longo dos projetos em que participei, desenvolvi
                          competências em todas as fases do ciclo de
                          desenvolvimento, desde o levantamento de requisitos
                          até à implementação, testes e manutenção. Valorizo
                          código limpo, boas práticas de engenharia de software
                          e a criação de aplicações escaláveis, fáceis de manter
                          e orientadas às necessidades do utilizador.
                          <br />
                          <br />
                          Estou sempre à procura de evoluir tecnicamente e de
                          aprender novas tecnologias, metodologias e
                          arquiteturas que me permitam criar soluções cada vez
                          mais eficientes e sustentáveis.
                        </p>
                      )}
                    </>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Principles */}
        <div className="grid md:grid-cols-3 gap-6">
          {principles.map((principle, index) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="bg-gradient-to-br from-white/5 to-white/[0.02] border-white/10 hover:border-cyan-500/30 transition-all duration-300 h-full group relative overflow-hidden">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${principle.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  />

                  <CardContent className="p-8 relative">
                    <motion.div
                      className={`w-14 h-14 bg-gradient-to-br ${principle.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <principle.icon className="w-7 h-7 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-semibold mb-3 group-hover:text-cyan-400 transition-colors">
                      {principle.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {principle.description}
                    </p>
                  </CardContent>

                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-cyan-500/5 to-transparent group-hover:from-cyan-500/10 transition-colors duration-300" />
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
