import Section from "./Section";
import Reveal from "./Reveal";

const ROLES = [
  {
    title: "Software Development Intern",
    org: "Sparks AI, Chennai",
    period: "Oct 2025 – Present",
    points: [
      "Building the React-based Intern Progress Tracker used to monitor interns end to end.",
      "Designing and integrating a Supabase backend for the application.",
      "Implementing CRUD operations for attendance, tasks, and performance records.",
    ],
  },
  {
    title: "Data Analyst Intern",
    org: "Hyundai Motor India Ltd.",
    period: "Jan 2024 – Feb 2024",
    points: [
      "Analyzed manufacturing workflow data using Python and SQL.",
      "Supported process insights for production efficiency.",
    ],
  },
  {
    title: "AI Intern",
    org: "Corizo",
    period: "Jul 2024 – Sep 2024",
    points: [
      "Worked on core AI concepts and hands-on Python projects.",
      "Strengthened foundations in machine learning workflows.",
    ],
  },
];

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="relative max-w-2xl mx-auto">
        <div className="absolute left-[3px] top-2 bottom-2 w-0.5 bg-gold" />

        <ol className="space-y-12">
          {ROLES.map((role, i) => (
            <Reveal
              key={role.title}
              as="li"
              delay={i * 100}
              className="group relative pl-10"
              whileHover={{ x: 4, transition: { duration: 0.2, ease: "easeOut" } }}
              whileTap={{ x: 2, transition: { duration: 0.1 } }}
            >
              <span className="absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full bg-gold shadow-[0_0_0_3px_#0d1117]" />

              <div className="bg-card border border-border rounded-xl p-6 transition-colors duration-300 group-hover:border-gold">
                <h3 className="font-heading text-lg font-semibold text-gold">
                  {role.org}
                </h3>
                <p className="text-text font-bold mt-1">{role.title}</p>
                <p className="text-text-secondary text-sm mb-3">{role.period}</p>
                <ul className="list-disc list-outside ml-4 space-y-1.5 text-sm text-text-secondary">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
