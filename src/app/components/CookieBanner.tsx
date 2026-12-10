import { AnimatePresence, motion } from "motion/react";
import { Cookie } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  getCookieConsent,
  initGoogleAnalytics,
  setCookieConsent,
} from "../../lib/analytics";
import { Button } from "./ui/button";

export function CookieBanner() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const existing = getCookieConsent();
    if (existing === null) {
      setIsOpen(true);
    } else if (existing === "accepted") {
      initGoogleAnalytics();
    }

    const handleOpenSettings = () => setIsOpen(true);
    window.addEventListener("open-cookie-settings", handleOpenSettings);
    return () => {
      window.removeEventListener("open-cookie-settings", handleOpenSettings);
    };
  }, []);

  const handleChoice = (choice: "accepted" | "rejected") => {
    setCookieConsent(choice);
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          role="dialog"
          aria-label="Preferências de cookies"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-lg rounded-2xl border border-white/15 bg-slate-950/95 p-5 text-white shadow-2xl shadow-black/60 backdrop-blur-xl sm:right-auto sm:left-6 sm:mx-0"
        >
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
              <Cookie className="h-4 w-4" />
            </div>
            <div className="space-y-3">
              <div>
                <h2 className="text-sm font-semibold text-white">
                  Utilizamos cookies
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Usamos cookies analíticos (Google Analytics) apenas com o seu
                  consentimento para compreender como o portfólio é utilizado.
                  Leia a nossa{" "}
                  <Link
                    to="/privacidade"
                    className="text-cyan-400 underline-offset-2 hover:underline"
                  >
                    Política de Privacidade
                  </Link>
                  .
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => handleChoice("accepted")}
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:from-cyan-600 hover:to-indigo-600"
                >
                  Aceitar cookies
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => handleChoice("rejected")}
                  className="border-white/15 bg-white/5 text-slate-200 hover:border-white/30 hover:bg-white/10"
                >
                  Recusar
                </Button>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
