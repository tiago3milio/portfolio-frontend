import { motion, useScroll, useTransform } from "motion/react";
import { Code2, Palette, Zap, Users, ShieldCheck, Brain } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import image from "../assets/image.webp";
import { useRef } from "react";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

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

  // const stats = [
  //   { icon: Award, value: "2+", label: "Anos de Experiência" },
  //   { icon: Rocket, value: "10+", label: "Projetos Concluídos" },
  //   { icon: Users, value: "30+", label: "Clientes Satisfeitos" },
  // ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-32 relative overflow-hidden px-24"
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
                {/* Decorative border gradient */}
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-gradient" />

                {/* Image container */}
                <div className="relative">
                  <div className="relative rounded-2xl overflow-hidden border-4 border-black bg-gradient-to-br from-gray-900 to-black">
                    {/* Example with Unsplash image - Replace with your actual photo */}
                    <ImageWithFallback
                      src={image}
                      alt="Tiago Santos - Software Developer"
                      className="w-full h-full object-cover"
                    />

                    {/* Overlay effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Floating badge */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, type: "spring" }}
                    className="absolute -bottom-4 -right-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl p-4 shadow-lg shadow-cyan-500/50"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                      <span className="text-sm font-mono font-semibold">
                        Disponível
                      </span>
                    </div>
                  </motion.div>
                </div>

                {/* Decorative elements */}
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
                <div className="space-y-4 text-gray-400  leading-relaxed">
                  <p className="text-base text-justify">
                    Sou desenvolvedor de software apaixonado por transformar
                    problemas complexos em soluções simples, robustas e bem
                    estruturadas. Acredito que um bom software começa muito
                    antes da escrita de código, passando por uma análise cuidada
                    dos requisitos, modelação do domínio e definição de uma
                    arquitetura adequada.
                    <br />
                    <br />
                    Ao longo dos projetos em que participei, desenvolvi
                    competências em todas as fases do ciclo de desenvolvimento,
                    desde o levantamento de requisitos até à implementação,
                    testes e manutenção. Valorizo código limpo, boas práticas de
                    engenharia de software e a criação de aplicações escaláveis,
                    fáceis de manter e orientadas às necessidades do utilizador.
                    <br />
                    <br />
                    Estou sempre à procura de evoluir tecnicamente e de aprender
                    novas tecnologias, metodologias e arquiteturas que me
                    permitam criar soluções cada vez mais eficientes e
                    sustentáveis.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Stats grid
          <div className="grid grid-cols-3 gap-6 mb-16">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <Card className="bg-gradient-to-br from-white/5 to-white/[0.02] border-white/10 hover:border-cyan-500/30 transition-all duration-300 group">
                  <CardContent className="p-6">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      <stat.icon className="w-8 h-8 mx-auto mb-3 text-cyan-400" />
                    </motion.div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-500 font-mono">
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div> */}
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
                  {/* Hover gradient effect */}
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

                  {/* Corner decoration */}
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
