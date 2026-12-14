import { lazy, startTransition, Suspense, useEffect, useState } from "react";
import { Hero } from "./components/Hero";
import { Header } from "./components/Header";
import { MobileStickyCta } from "./components/MobileStickyCta";
import { usePageMeta } from "../hooks/usePageMeta";

const About = lazy(async () => ({
  default: (await import("./components/About")).About,
}));
const Skills = lazy(async () => ({
  default: (await import("./components/Skills")).Skills,
}));
const Projects = lazy(async () => ({
  default: (await import("./components/projects/Projects")).Projects,
}));
const Contact = lazy(async () => ({
  default: (await import("./components/Contact")).Contact,
}));
const Footer = lazy(async () => ({
  default: (await import("./components/Footer")).Footer,
}));
const Navigation = lazy(async () => ({
  default: (await import("./components/Navigation")).Navigation,
}));

type SectionPlaceholderProps = {
  id: string;
  minHeightClassName: string;
};

function SectionPlaceholder({
  id,
  minHeightClassName,
}: SectionPlaceholderProps) {
  return (
    <section
      id={id}
      aria-busy="true"
      aria-label="A carregar secção"
      className={`${minHeightClassName} flex items-center justify-center px-4 sm:px-6 md:px-12 lg:px-24`}
    >
      <div className="container mx-auto px-4">
        <div className="animate-pulse space-y-6">
          <div className="h-3 w-32 rounded bg-white/10" />
          <div className="h-8 w-64 rounded bg-white/10" />
          <div className="grid gap-6 md:grid-cols-3">
            <div className="h-44 rounded-2xl border border-white/10 bg-white/[0.03]" />
            <div className="h-44 rounded-2xl border border-white/10 bg-white/[0.03]" />
            <div className="h-44 rounded-2xl border border-white/10 bg-white/[0.03]" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  usePageMeta({
    title: "Tiago Santos — Software Developer | Portfólio",
    description:
      "Portfólio de Tiago Santos, Software Developer em Portugal. Especializado em conceber e desenvolver aplicações web modernas, robustas e escaláveis.",
    path: "/",
  });

  const [showEnhancements, setShowEnhancements] = useState(false);
  const [showDeferredSections, setShowDeferredSections] = useState(false);

  useEffect(() => {
    let timeoutId = 0;
    const frameId = window.requestAnimationFrame(() => {
      startTransition(() => {
        setShowEnhancements(true);
      });

      timeoutId = window.setTimeout(() => {
        startTransition(() => {
          setShowDeferredSections(true);
        });
      }, 150);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="min-h-dvh overflow-x-hidden bg-[#050811] text-[#f8fafc]">
      <Header />

      <Suspense fallback={null}>
        {showEnhancements ? <Navigation /> : null}
      </Suspense>

      <main className="relative">
        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.08),transparent_50%)]" />
        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(168,85,247,0.08),transparent_50%)]" />

        <Hero />

        {showDeferredSections ? (
          <>
            <Suspense
              fallback={
                <SectionPlaceholder id="about" minHeightClassName="min-h-[72rem]" />
              }
            >
              <About />
            </Suspense>
            <Suspense
              fallback={
                <SectionPlaceholder
                  id="skills"
                  minHeightClassName="min-h-[64rem]"
                />
              }
            >
              <Skills />
            </Suspense>
            <Suspense
              fallback={
                <SectionPlaceholder
                  id="projects"
                  minHeightClassName="min-h-[72rem]"
                />
              }
            >
              <Projects />
            </Suspense>
            <Suspense
              fallback={
                <SectionPlaceholder
                  id="contact"
                  minHeightClassName="min-h-[72rem]"
                />
              }
            >
              <Contact />
            </Suspense>
            <Suspense
              fallback={
                <SectionPlaceholder
                  id="footer"
                  minHeightClassName="min-h-[18rem]"
                />
              }
            >
              <Footer />
            </Suspense>
          </>
        ) : (
          <>
            <SectionPlaceholder id="about" minHeightClassName="min-h-[72rem]" />
            <SectionPlaceholder id="skills" minHeightClassName="min-h-[64rem]" />
            <SectionPlaceholder
              id="projects"
              minHeightClassName="min-h-[72rem]"
            />
            <SectionPlaceholder
              id="contact"
              minHeightClassName="min-h-[72rem]"
            />
            <SectionPlaceholder id="footer" minHeightClassName="min-h-[18rem]" />
          </>
        )}
      </main>
      <MobileStickyCta />
    </div>
  );
}
