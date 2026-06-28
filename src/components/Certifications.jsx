import Section from "./Section";
import ScrollFade from "./ScrollFade";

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
          <ScrollFade
            key={cert}
            delay={i * 100}
            className="flex items-center gap-3 bg-card border border-border rounded-xl p-5 font-medium text-text transition-all duration-300 hover:translate-x-1 hover:border-gold"
          >
            <span className="text-xl">📜</span>
            <span>{cert}</span>
          </ScrollFade>
        ))}
      </div>
    </Section>
  );
}
