import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

export default function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { damping: 25, stiffness: 300, mass: 0.5 });
  const springY = useSpring(cursorY, { damping: 25, stiffness: 300, mass: 0.5 });

  const active = isFinePointer && !shouldReduceMotion;

  useEffect(() => {
    const query = window.matchMedia("(pointer: fine)");
    setIsFinePointer(query.matches);

    const onChange = (e) => setIsFinePointer(e.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("has-custom-cursor", active);
    return () => document.body.classList.remove("has-custom-cursor");
  }, [active]);

  useEffect(() => {
    if (!active) return;

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    const handleOver = (e) => {
      if (e.target.closest("a, button")) setIsHovering(true);
    };
    const handleOut = (e) => {
      if (e.target.closest("a, button")) setIsHovering(false);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerover", handleOver);
    document.addEventListener("pointerout", handleOut);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerover", handleOver);
      document.removeEventListener("pointerout", handleOut);
    };
  }, [active, cursorX, cursorY]);

  if (!active) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 z-[100] w-4 h-4 -ml-2 -mt-2 rounded-full bg-gold pointer-events-none"
      style={{ x: springX, y: springY }}
      animate={{ scale: isHovering ? 1.8 : 1 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    />
  );
}
