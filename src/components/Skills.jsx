import Section from "./Section";
import Reveal from "./Reveal";

const GROUPS = [
  {
    label: "Languages",
    items: ["C", "C++", "HTML", "CSS", "SQL", "JavaScript"],
  },
  {
    label: "Frameworks",
    items: ["ReactJS"],
  },
  {
    label: "Tools",
    items: ["Figma", "PowerBI", "Supabase", "Excel", "Qlik Sense", "Kiro", "Canva"],
  },
];

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-6 md:grid-cols-3">
        {GROUPS.map((group, i) => (
          <Reveal
            key={group.label}
            delay={i * 100}
            className="bg-card border border-border rounded-xl p-6 transition-colors duration-300 hover:border-gold"
            whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
            whileTap={{ y: -2, transition: { duration: 0.1 } }}
          >
            <h3 className="text-xs uppercase tracking-[1px] font-semibold text-gold mb-4">
              {group.label}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="px-3.5 py-1.5 rounded-full text-sm font-medium bg-pill text-gold border border-border transition-colors duration-200 hover:bg-gold hover:text-bg"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
