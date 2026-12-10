import { AnimatePresence, motion } from "motion/react";
import { Mail, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";

export function MobileStickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const scrolledPastHero = window.scrollY > 360;
      const contactSection = document.getElementById("contact");

      if (!scrolledPastHero) {
        setVisible(false);
        return;
      }

      if (contactSection) {
        const rect = contactSection.getBoundingClientRect();
        const isContactVisible =
          rect.top < window.innerHeight * 0.85 && rect.bottom > 80;
        setVisible(!isContactVisible);
        return;
      }

      setVisible(true);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 96, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 96, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed right-0 bottom-0 left-0 z-30 border-t border-white/10 bg-black/90 px-4 py-3 backdrop-blur-lg lg:hidden"
        >
          <div className="mx-auto flex max-w-md items-center gap-3">
            <Button
              type="button"
              size="lg"
              onClick={scrollToContact}
              className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:from-cyan-600 hover:to-indigo-600"
            >
              <Send className="h-4 w-4" />
              Vamos Conversar
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-cyan-500/40 bg-white/5 px-3.5 text-cyan-300 hover:border-cyan-400 hover:bg-cyan-500/10"
            >
              <a
                href="mailto:tiagoemiliodsantos@gmail.com"
                aria-label="Enviar email direto"
                title="Enviar email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
