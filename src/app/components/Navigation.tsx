import { motion, useScroll, useSpring } from "motion/react";

export function Navigation() {
  const { scrollYProgress } = useScroll();

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.nav
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="fixed left-8 top-1/2 -translate-y-1/2 z-50 hidden lg:block"
    >
      <div className="relative h-80">
        <motion.div
          className="absolute left-0 top-0 w-0.5 h-full origin-top bg-gradient-to-b from-cyan-500 via-blue-500 to-indigo-500"
          style={{ scaleY }}
        />
      </div>
    </motion.nav>
  );
}