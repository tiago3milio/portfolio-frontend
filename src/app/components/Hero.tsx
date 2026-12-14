import { motion } from "motion/react";
import { ArrowDown, Github, Linkedin, Mail, Terminal } from "lucide-react";
import { Button } from "./ui/button";
import { lazy, startTransition, Suspense, useEffect, useState } from "react";
import { usePublicProfile } from "../../hooks/useUser";
import { resolveCvUrl } from "../../api/user";

const ParticlesBackground = lazy(async () => ({
  default: (await import("./ParticlesBackground")).ParticlesBackground,
}));

const DEFAULT_BIO =
  "Desenvolvedor de software especializado em conceber e desenvolver soluções, acompanhando todo o ciclo de desenvolvimento, desde a análise de requisitos, modelação do domínio, arquitetura e implementação de aplicações robustas, escaláveis e de alta qualidade.";

export function Hero() {
  const { data: profile } = usePublicProfile();
  const displayName = profile?.name || "Tiago Santos";
  const fullText = profile?.headline || "Software Developer";
  const bio = profile?.bio || DEFAULT_BIO;
  const cvUrl = resolveCvUrl(profile?.cvUrl) || "/cv.md";
  const isExternalCv = Boolean(profile?.cvUrl);
  const githubUrl = profile?.githubUrl || "https://github.com/tiago3milio";
  const linkedinUrl =
    profile?.linkedinUrl || "https://linkedin.com/in/tiago-santos-LK";
  const contactEmail = profile?.contactEmail || "tiagoemiliodsantos@gmail.com";
  const availabilityActive = profile?.availabilityActive ?? true;
  const availabilityLabel =
    profile?.availabilityLabel || "Disponível para oportunidades";

  const [typedText, setTypedText] = useState("");
  const [showParticlesBackground, setShowParticlesBackground] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      const timeoutId = window.setTimeout(() => setTypedText(fullText), 0);
      return () => window.clearTimeout(timeoutId);
    }

    let currentIndex = 0;
    let timeoutId = 0;

    const typeNextCharacter = () => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.slice(0, currentIndex));
        currentIndex++;
        timeoutId = window.setTimeout(typeNextCharacter, 80);
      } else {
        window.clearTimeout(timeoutId);
      }
    };

    timeoutId = window.setTimeout(typeNextCharacter, 80);

    return () => window.clearTimeout(timeoutId);
  }, [fullText]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isLargeScreen = window.matchMedia("(min-width: 1024px)").matches;

    if (prefersReducedMotion || !isLargeScreen) {
      return;
    }

    let timeoutId = 0;
    const frameId = window.requestAnimationFrame(() => {
      timeoutId = window.setTimeout(() => {
        startTransition(() => {
          setShowParticlesBackground(true);
        });
      }, 250);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
    };
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center relative overflow-hidden pt-24 pb-24"
    >
      {/* Particles background */}
      <Suspense fallback={null}>
        {showParticlesBackground ? <ParticlesBackground /> : null}
      </Suspense>

      {/* Animated gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
      />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          {/* Terminal-style header + Availability pill */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-12 flex flex-wrap items-center gap-3"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-cyan-500/30 bg-cyan-500/5 backdrop-blur-sm">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-mono text-cyan-400">
                ~/portfolio
              </span>
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            </div>

            {availabilityActive && (
              <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono text-emerald-300">
                  {availabilityLabel}
                </span>
              </div>
            )}
          </motion.div>

          {/* Main heading with stagger animation */}
          <div className="space-y-6 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex items-center gap-3"
            >
              <span className="text-cyan-400 font-mono text-lg">const</span>
              <span className="text-purple-400 font-mono text-lg">
                developer
              </span>
              <span className="text-gray-500 font-mono text-lg">=</span>
              <span className="text-blue-400 font-mono text-lg">{"{"}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="pl-4 sm:pl-8 md:pl-14"
            >
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-gray-500 font-mono text-lg">name:</span>
                <span className="leading-snug text-2xl md:text-3xl lg:text-3xl font-bold bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
                  {displayName}
                </span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-gray-500 font-mono text-lg">role:</span>
                <span className="text-2xl sm:text-4xl font-light leading-tight bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  {typedText}
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    style={{ willChange: "opacity" }}
                    className="inline-block w-0.5 h-8 sm:h-12 bg-cyan-400 ml-1 align-middle"
                  />
                </span>
              </div>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="pl-4 sm:pl-8 md:pl-14 flex flex-col sm:flex-row items-start gap-2 sm:gap-3"
            >
              <span className="text-gray-500 font-mono text-lg shrink-0">
                bio:
              </span>
              <p className="text-base sm:text-lg text-justify text-gray-400 max-w-xl w-full">
                "{bio}"
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.0, duration: 0.6 }}
              className="flex items-center gap-3"
            >
              <span className="text-blue-400 font-mono text-lg">{"}"}</span>
            </motion.div>
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <Button
              variant="default"
              size="lg"
              onClick={() => scrollToSection("projects")}
              className="group bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-indigo-600 relative overflow-hidden"
            >
              <span className="relative z-10">Ver Projetos</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500"
                initial={{ x: "100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-cyan-500/50 hover:bg-cyan-500/10 hover:border-cyan-400"
            >
              {isExternalCv ? (
                <a href={cvUrl} target="_blank" rel="noopener noreferrer">
                  Download CV
                </a>
              ) : (
                <a href={cvUrl} download="Tiago-Santos-CV.md">
                  Download CV
                </a>
              )}
            </Button>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="flex gap-6"
          >
            {[
              {
                icon: Github,
                href: githubUrl,
                label: "GitHub",
              },
              {
                icon: Linkedin,
                href: linkedinUrl,
                label: "LinkedIn",
              },
              {
                icon: Mail,
                href: `mailto:${contactEmail}`,
                label: "Email",
              },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="group relative inline-flex p-2 -m-2"
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <div className="relative">
                  <Icon className="w-6 h-6 text-gray-400 group-hover:text-cyan-400 transition-colors relative z-10" />
                  <motion.div
                    className="absolute inset-0 bg-cyan-400/20 blur-xl rounded-full"
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 2, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none hidden sm:block"
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono text-gray-500">scroll</span>
          <ArrowDown className="w-5 h-5 text-cyan-400/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
