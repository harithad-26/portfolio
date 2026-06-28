import Section from "./Section";
import ScrollFade from "./ScrollFade";

const STATS = [
  { value: "3+", label: "Internships" },
  { value: "4+", label: "Projects" },
  { value: "2027", label: "Graduating" },
];

export default function About() {
  return (
    <Section id="about" title="About Me">
      <p className="text-center text-lg leading-[1.8] text-text-secondary max-w-[680px] mx-auto">
        I'm a motivated Computer Science Engineering student (2023–2027) at{" "}
        <span className="text-text font-medium">SA Engineering College</span>,
        passionate about building thoughtful, user-friendly software. I'm
        currently working as a Software Development Intern at{" "}
        <span className="text-text font-medium">Sparks AI, Chennai</span>,
        where I build full-stack applications with React and Supabase. I love
        the intersection of clean engineering and good design — combining AI,
        frontend development, and UI/UX to create products that feel as good
        as they work.
      </p>

      <div className="flex flex-wrap justify-center gap-6 mt-12">
        {STATS.map((stat, i) => (
          <ScrollFade
            key={stat.label}
            delay={i * 100}
            className="text-center bg-card border border-border rounded-xl px-8 py-5 transition-colors duration-200 hover:border-gold"
          >
            <p className="font-heading text-3xl font-bold text-gold">{stat.value}</p>
            <p className="text-xs text-text-secondary mt-1">{stat.label}</p>
          </ScrollFade>
        ))}
      </div>
    </Section>
  );
}
