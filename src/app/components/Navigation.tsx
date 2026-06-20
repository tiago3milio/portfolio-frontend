import { motion, useScroll, useSpring } from "motion/react";
import { Home, User, Code, Briefcase, Mail } from "lucide-react";
import { useEffect, useState } from "react";

const sections = [
  { id: "hero", label: "Início", icon: Home },
  { id: "about", label: "Sobre", icon: User },
  { id: "skills", label: "Skills", icon: Code },
  { id: "projects", label: "Projetos", icon: Briefcase },
  { id: "contact", label: "Contacto", icon: Mail },
];

export function Navigation() {
  const [activeSection, setActiveSection] = useState("hero");
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sectionElements = sections.map((section) => ({
      id: section.id,
      element: document.getElementById(section.id),
    }));

    const handleScroll = () => {
      const current = sectionElements.find(({ element }) => {
        if (!element) return false;
        const rect = element.getBoundingClientRect();
        return rect.top <= 200 && rect.bottom >= 200;
      });

      if (current) {
        setActiveSection(current.id);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="fixed left-8 top-1/2 -translate-y-1/2 z-50 hidden lg:block"
    >
      <div className="relative">
        <motion.div
          className="absolute left-0 top-0 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-indigo-500 origin-top"
          style={{ scaleY, height: "100%" }}
        />

        <div className="relative flex flex-col gap-8 pl-8">
          {sections.map(({ id, label, icon: Icon }) => (
            <motion.button
              key={id}
              onClick={() => scrollToSection(id)}
              className="group flex items-center gap-4"
              whileHover={{ x: 8 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="relative">
                <motion.div
                  className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                    activeSection === id
                      ? "border-cyan-400 bg-cyan-400 scale-125"
                      : "border-gray-600 bg-transparent group-hover:border-cyan-400"
                  }`}
                />
                {activeSection === id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute inset-0 rounded-full bg-cyan-400/20 blur-md"
                  />
                )}
              </div>

              <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Icon className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-mono text-gray-300 whitespace-nowrap">
                  {label}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
