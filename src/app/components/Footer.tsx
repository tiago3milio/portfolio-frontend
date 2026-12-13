import { motion } from "motion/react";
import { Github, Linkedin, Mail, Heart, ArrowUp } from "lucide-react";
import { Link } from "react-router";
import { usePublicProfile } from "../../hooks/useUser";

export function Footer() {
  const { data: profile } = usePublicProfile();
  const displayName = profile?.name || "Tiago Santos";
  const headline = profile?.headline || "Software Developer";
  const githubUrl = profile?.githubUrl || "https://github.com/tiago3milio";
  const linkedinUrl =
    profile?.linkedinUrl || "https://linkedin.com/in/tiago-santos-LK";
  const contactEmail = profile?.contactEmail || "tiagoemiliodsantos@gmail.com";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openCookieSettings = () => {
    window.dispatchEvent(new CustomEvent("open-cookie-settings"));
  };

  const socialLinks = [
    { icon: Github, href: githubUrl, label: "GitHub" },
    { icon: Linkedin, href: linkedinUrl, label: "LinkedIn" },
    { icon: Mail, href: `mailto:${contactEmail}`, label: "Email" },
  ];

  return (
    <footer className="relative py-16 border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 via-transparent to-transparent" />

      <div className="container mx-auto px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center md:text-left"
            >
              <h3 className="text-2xl font-bold mb-2">
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  {displayName}
                </span>
              </h3>
              <p className="text-gray-500 text-sm font-mono">{headline}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex gap-4"
            >
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 400 }}
                  className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/30 flex items-center justify-center text-gray-400 hover:text-cyan-400 transition-all duration-300 group relative"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5 relative z-10" />
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-purple-500/0 group-hover:from-cyan-500/10 group-hover:to-purple-500/10 rounded-xl transition-all duration-300" />
                </motion.a>
              ))}
            </motion.div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col md:flex-row justify-between items-center gap-4"
          >
            <p className="text-gray-400 text-sm font-mono flex items-center gap-2">
              © 2026 {displayName}. Feito com{" "}
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart className="w-4 h-4 text-blue-500 fill-blue-500" />
              </motion.span>{" "}
              em Portugal
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-gray-400">
              <Link
                to="/privacidade"
                className="transition-colors hover:text-cyan-400"
              >
                Privacidade
              </Link>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <Link
                to="/termos"
                className="transition-colors hover:text-cyan-400"
              >
                Termos de Uso
              </Link>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <button
                type="button"
                onClick={openCookieSettings}
                className="transition-colors hover:text-cyan-400"
              >
                Cookies
              </button>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="group flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors text-sm font-mono"
            >
              <span>Voltar ao topo</span>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 400 }}
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 group-hover:border-cyan-500/30 flex items-center justify-center"
              >
                <ArrowUp className="w-4 h-4" />
              </motion.div>
            </button>
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-8 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 rounded-full origin-left"
          />
        </div>
      </div>
    </footer>
  );
}
