import { lazy, startTransition, Suspense, useEffect, useState } from "react";
import { Hero } from "./components/Hero";
import { Header } from "./components/Header";

const About = lazy(async () => ({
  default: (await import("./components/About")).About,
}));
const Skills = lazy(async () => ({
  default: (await import("./components/Skills")).Skills,
}));
const Projects = lazy(async () => ({
  default: (await import("./components/Projects")).Projects,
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
const CustomCursor = lazy(async () => ({
  default: (await import("./components/CustomCursor")).CustomCursor,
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
      aria-hidden="true"
      className={`${minHeightClassName} pointer-events-none opacity-0`}
    />
  );
}

export default function App() {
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
    <div className="min-h-screen overflow-x-hidden bg-black text-white">
      <Suspense fallback={null}>
        {showEnhancements ? <CustomCursor /> : null}
      </Suspense>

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
    </div>
  );
}
