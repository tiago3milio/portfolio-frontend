import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const outerX = useSpring(mouseX, { stiffness: 500, damping: 28, mass: 0.5 });
  const outerY = useSpring(mouseY, { stiffness: 500, damping: 28, mass: 0.5 });
  const innerX = useSpring(mouseX, { stiffness: 1000, damping: 50 });
  const innerY = useSpring(mouseY, { stiffness: 1000, damping: 50 });
  const outerScale = useSpring(1, { stiffness: 500, damping: 28, mass: 0.5 });
  const innerScale = useSpring(1, { stiffness: 1000, damping: 50 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    const handleMouseMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    const handleMouseOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const isInteractive =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button");

      outerScale.set(isInteractive ? 1.5 : 1);
      innerScale.set(isInteractive ? 0 : 1);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [innerScale, mouseX, mouseY, outerScale]);

  if (!visible) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 hidden w-8 h-8 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[9999] mix-blend-difference md:block"
        style={{ x: outerX, y: outerY, scale: outerScale }}
        aria-hidden="true"
      >
        <div className="w-full h-full rounded-full border-2 border-cyan-400" />
      </motion.div>

      <motion.div
        className="fixed top-0 left-0 hidden w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[9999] mix-blend-difference md:block"
        style={{ x: innerX, y: innerY, scale: innerScale }}
        aria-hidden="true"
      >
        <div className="w-full h-full rounded-full bg-cyan-400" />
      </motion.div>
    </>
  );
}
