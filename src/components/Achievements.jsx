import { motion } from "framer-motion";
import Section from "./Section";
import Reveal from "./Reveal";

const ACHIEVEMENTS = [
  {
    title: "Winner — DEXTERO'26",
    detail: "National Level Technical Symposium, R.M.D Engineering College",
  },
  {
    title: "1st Place — RightReach",
    detail: "Blockchain-based ration distribution system",
  },
];

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <div className="grid gap-6 md:grid-cols-2">
        {ACHIEVEMENTS.map((item, i) => (
          <Reveal
            key={item.title}
            delay={i * 100}
            className="bg-card border-l-[3px] border-gold rounded-xl p-6 text-center transition-[border-left-width] duration-300 hover:border-l-4"
            whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
            whileTap={{ y: -2, transition: { duration: 0.1 } }}
          >
            <motion.span
              className="inline-block text-4xl"
              whileHover={{ scale: 1.15, rotate: -6, transition: { duration: 0.45, ease: "easeInOut" } }}
            >
              🏆
            </motion.span>
            <h3 className="font-heading text-lg font-semibold text-text mt-4">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-text-secondary">{item.detail}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
