import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, viewportOnce } from "../lib/motion";

const instant = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { duration: 0 } },
};

export default function Reveal({
  as = "div",
  delay = 0,
  className = "",
  children,
  variants = fadeUp,
  ...props
}) {
  const shouldReduceMotion = useReducedMotion();
  const Tag = motion[as] ?? motion.div;

  const delayedVariants = delay
    ? {
        ...variants,
        visible: {
          ...variants.visible,
          transition: { ...variants.visible.transition, delay: delay / 1000 },
        },
      }
    : variants;

  return (
    <Tag
      className={className}
      initial={shouldReduceMotion ? "visible" : "hidden"}
      whileInView="visible"
      viewport={viewportOnce}
      variants={shouldReduceMotion ? instant : delayedVariants}
      {...props}
    >
      {children}
    </Tag>
  );
}
