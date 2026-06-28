import { motion, useReducedMotion } from "framer-motion";
import { Code2, PenTool, Database, Cpu, Globe, Layers, ChevronDown } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { fadeUp, fadeUpScale, heroContainer } from "../lib/motion";

const FLOATING_ICONS = [
  { Icon: Code2, className: "top-[14%] left-[6%]", duration: 4, delay: 0 },
  { Icon: PenTool, className: "top-[20%] right-[8%]", duration: 5, delay: 0.5 },
  { Icon: Database, className: "top-[50%] left-[3%]", duration: 3.5, delay: 1 },
  { Icon: Cpu, className: "top-[55%] right-[4%]", duration: 6, delay: 1.5 },
  { Icon: Globe, className: "bottom-[12%] left-[10%]", duration: 4.5, delay: 2 },
  { Icon: Layers, className: "bottom-[16%] right-[12%]", duration: 5.5, delay: 2.5 },
];

const heroPhotoVariants = {
  hidden: fadeUpScale.hidden,
  visible: {
    ...fadeUpScale.visible,
    transition: { ...fadeUpScale.visible.transition, delay: 0.2 },
  },
};

function scrollToAbout() {
  document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative bg-bg overflow-hidden">
      {FLOATING_ICONS.map(({ Icon, className, duration, delay }, i) => (
        <motion.div
          key={i}
          className={`hidden md:block absolute pointer-events-none ${className}`}
          animate={shouldReduceMotion ? undefined : { y: [0, -12, 0] }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration, delay, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <Icon
            size={24}
            className="text-gold/30 drop-shadow-[0_0_6px_rgba(196,154,60,0.35)]"
          />
        </motion.div>
      ))}

      <div className="relative mx-auto max-w-5xl px-6 pt-32 pb-28 md:pt-40 md:pb-36 grid md:grid-cols-2 items-center gap-12 text-center md:text-left">
        <motion.div
          variants={heroContainer}
          initial={shouldReduceMotion ? "visible" : "hidden"}
          animate="visible"
        >
          <motion.div variants={fadeUp}>
            <p className="text-text-secondary text-sm uppercase tracking-[2px] font-medium">
              Computer Science Student
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl md:text-[64px] font-bold text-text tracking-tight mt-3 leading-tight">
              HARITHA D
            </h1>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-5 text-lg text-text-secondary">
            Frontend Developer · AI Enthusiast · UI/UX Designer
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center justify-center md:justify-start gap-4"
          >
            <motion.a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3 rounded-full bg-gold text-bg font-medium hover:bg-gold-hover transition-colors"
              whileTap={{ scale: 0.97 }}
            >
              View Resume
            </motion.a>
            <motion.a
              href="#contact"
              className="px-7 py-3 rounded-full border border-gold text-gold font-medium hover:bg-gold hover:text-bg transition-colors"
              whileTap={{ scale: 0.97 }}
            >
              Contact Me
            </motion.a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex items-center justify-center md:justify-start gap-6"
          >
            <a
              href="https://github.com/harithad-26"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-text-secondary hover:text-gold transition-colors"
            >
              <GitHubIcon className="w-6 h-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/haritha-devanathan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-text-secondary hover:text-gold transition-colors"
            >
              <LinkedInIcon className="w-6 h-6" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hidden md:flex justify-center"
          variants={heroPhotoVariants}
          initial={shouldReduceMotion ? "visible" : "hidden"}
          animate="visible"
        >
          <div className="relative w-[290px] h-[290px]">
            <motion.div
              className="absolute -inset-[13px] rounded-full border border-dashed border-gold/40"
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={
                shouldReduceMotion ? undefined : { duration: 8, repeat: Infinity, ease: "linear" }
              }
            />
            <div className="w-full h-full rounded-full border-[4px] border-gold bg-card overflow-hidden shadow-[0_0_50px_rgba(196,154,60,0.2)]">
              <img
                src="/hero.jpeg"
                alt="Haritha D"
                className="w-full h-full object-cover object-[center_25%]"
              />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button
        onClick={scrollToAbout}
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex text-gold hover:text-gold-hover transition-colors"
        animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
        transition={
          shouldReduceMotion ? undefined : { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <ChevronDown className="w-7 h-7" />
      </motion.button>
    </section>
  );
}
