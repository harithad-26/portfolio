import Section from "./Section";
import ScrollFade from "./ScrollFade";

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
          <ScrollFade
            key={item.title}
            delay={i * 100}
            className="achievement-card bg-card border-l-[3px] border-gold rounded-xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-l-4"
          >
            <span className="trophy-icon inline-block text-4xl">🏆</span>
            <h3 className="font-heading text-lg font-semibold text-text mt-4">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-text-secondary">{item.detail}</p>
          </ScrollFade>
        ))}
      </div>
    </Section>
  );
}
