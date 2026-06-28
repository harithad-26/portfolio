import Section from "./Section";
import Reveal from "./Reveal";
import { GitHubIcon } from "./Icons";

const PROJECTS = [
  {
    number: "01",
    title: "Nithyeshwar Tours",
    subtitle: "Premium Luxury Travel Booking Platform",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    description:
      "A premium, responsive travel booking platform for pilgrimage, domestic, international, honeymoon and wedding packages. Features immersive landing pages, dynamic package detail pages, itinerary timelines, a sticky booking sidebar, enquiry workflows, and conversion-focused CTAs.",
    link: "https://ntours.sparksai.in",
    linkLabel: "View Live",
  },
  {
    number: "02",
    title: "Field Force Tracker",
    subtitle: "Enterprise SaaS Field Operations Platform",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Shadcn/UI", "Figma"],
    description:
      "A SaaS application built for Podhigai Nursery to digitize field operations. Role-based dashboards for Admin and Field Agents, farmer management, a lead pipeline with Kanban stages, visit logging, follow-up scheduling, live monitoring, and interactive map integration.",
    link: "https://fieldforcedemo.welocalhost.com/",
    linkLabel: "View Live",
  },
  {
    number: "03",
    title: "FragranceFlow",
    subtitle: "Perfume Sales Analytics & Inventory Dashboard",
    tags: ["Power BI", "Figma", "UI/UX", "Data Analysis"],
    description:
      "A Power BI dashboard paired with a Figma-designed UI/UX for analyzing perfume sales and optimizing inventory, giving stakeholders a clear view of sales trends and stock health.",
    link: "https://github.com/harithad-26",
    linkLabel: "View on GitHub",
  },
  {
    number: "04",
    title: "Intern Progress Tracker",
    subtitle: "Full-Stack Internship Management System",
    tags: ["React", "Supabase", "Full-Stack", "Auth"],
    description:
      "A full-stack React + Supabase application for tracking intern attendance, monitoring tasks, and logging performance — built with secure authentication and role-based access.",
    link: "https://github.com/harithad-26",
    linkLabel: "View on GitHub",
  },
];

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-6 md:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <Reveal
            key={project.title}
            delay={i * 100}
            className="relative bg-card border border-border rounded-xl p-6 flex flex-col transition-[border-color,box-shadow] duration-300 hover:border-gold hover:shadow-[0_20px_40px_rgba(196,154,60,0.08)]"
            whileHover={{ y: -6, transition: { duration: 0.2, ease: "easeOut" } }}
            whileTap={{ y: -3, transition: { duration: 0.1 } }}
          >
            <span className="absolute top-4 right-6 font-heading text-5xl font-bold text-border pointer-events-none">
              {project.number}
            </span>

            <h3 className="relative font-heading text-xl font-semibold text-text">
              {project.title}
            </h3>
            <p className="relative text-[13px] text-text-secondary mt-1">
              {project.subtitle}
            </p>

            <div className="flex flex-wrap gap-2 mt-4 mb-4">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-semibold text-gold bg-pill border border-border"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-sm text-text-secondary leading-[1.7] flex-1">
              {project.description}
            </p>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:text-gold-hover transition-colors"
            >
              {project.linkLabel === "View on GitHub" && <GitHubIcon className="w-4 h-4" />}
              {project.linkLabel}
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
