import { Code2, PenTool, Database, Cpu, Globe, Layers, ChevronDown } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./Icons";

const FLOATING_ICONS = [
  { Icon: Code2, className: "top-[14%] left-[6%]", duration: "4s", delay: "0s" },
  { Icon: PenTool, className: "top-[20%] right-[8%]", duration: "5s", delay: "0.5s" },
  { Icon: Database, className: "top-[50%] left-[3%]", duration: "3.5s", delay: "1s" },
  { Icon: Cpu, className: "top-[55%] right-[4%]", duration: "6s", delay: "1.5s" },
  { Icon: Globe, className: "bottom-[12%] left-[10%]", duration: "4.5s", delay: "2s" },
  { Icon: Layers, className: "bottom-[16%] right-[12%]", duration: "5.5s", delay: "2.5s" },
];

function scrollToAbout() {
  document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  return (
    <section className="relative bg-bg overflow-hidden">
      {FLOATING_ICONS.map(({ Icon, className, duration, delay }, i) => (
        <Icon
          key={i}
          size={24}
          className={`hidden md:block absolute float-icon text-gold/[12%] pointer-events-none ${className}`}
          style={{ animationDuration: duration, animationDelay: delay }}
        />
      ))}

      <div className="relative mx-auto max-w-5xl px-6 pt-32 pb-28 md:pt-40 md:pb-36 grid md:grid-cols-2 items-center gap-12 text-center md:text-left">
        <div>
          <p className="hero-fade hero-fade-name text-text-secondary text-sm uppercase tracking-[2px] font-medium">
            Computer Science Student
          </p>
          <h1 className="hero-fade hero-fade-name font-heading text-4xl sm:text-5xl md:text-[64px] font-bold text-text tracking-tight mt-3 leading-tight">
            HARITHA D
          </h1>
          <p className="hero-fade hero-fade-tagline mt-5 text-lg text-text-secondary">
            Frontend Developer · AI Enthusiast · UI/UX Designer
          </p>

          <div className="hero-fade hero-fade-buttons mt-10 flex flex-wrap items-center justify-center md:justify-start gap-4">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3 rounded-full bg-gold text-bg font-medium hover:bg-gold-hover transition-colors"
            >
              View Resume
            </a>
            <a
              href="#contact"
              className="px-7 py-3 rounded-full border border-gold text-gold font-medium hover:bg-gold hover:text-bg transition-colors"
            >
              Contact Me
            </a>
          </div>

          <div className="hero-fade hero-fade-social mt-10 flex items-center justify-center md:justify-start gap-6">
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
          </div>
        </div>

        <div className="hero-photo hidden md:flex justify-center">
          <div className="relative w-[220px] h-[220px]">
            <div className="absolute -inset-2.5 rounded-full border border-dashed border-gold/40 spin-slow" />
            <div className="w-full h-full rounded-full border-[3px] border-gold bg-card flex items-center justify-center shadow-[0_0_40px_rgba(196,154,60,0.2)]">
              <span className="font-heading text-gold text-[48px]">HD</span>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToAbout}
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex bounce-arrow text-gold hover:text-gold-hover transition-colors"
      >
        <ChevronDown className="w-7 h-7" />
      </button>
    </section>
  );
}
