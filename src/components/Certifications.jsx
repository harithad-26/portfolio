import Section from "./Section";
import Reveal from "./Reveal";

const CERTS = [
  "Megathil AI Interview Prep Program",
  "Corizo Certified AI Intern",
  "LinkedIn — Microsoft Excel",
  "Pearson Mepro Level 7 & 8",
];

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto">
        {CERTS.map((cert, i) => (
          <Reveal
            key={cert}
            delay={i * 100}
            className="flex items-center gap-3 bg-card border border-border rounded-xl p-5 font-medium text-text transition-colors duration-300 hover:border-gold"
            whileHover={{ x: 4, transition: { duration: 0.2, ease: "easeOut" } }}
            whileTap={{ x: 2, transition: { duration: 0.1 } }}
          >
            <span className="text-xl">📜</span>
            <span>{cert}</span>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
