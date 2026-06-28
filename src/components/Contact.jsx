import Section from "./Section";
import Reveal from "./Reveal";
import { GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from "./Icons";

const ITEMS = [
  {
    Icon: MailIcon,
    label: "harithad2606@gmail.com",
    href: "mailto:harithad2606@gmail.com",
  },
  {
    Icon: PhoneIcon,
    label: "+91 99411 34255",
    href: "tel:+919941134255",
  },
  {
    Icon: LinkedInIcon,
    label: "linkedin.com/in/haritha-devanathan",
    href: "https://www.linkedin.com/in/haritha-devanathan",
    external: true,
  },
  {
    Icon: GitHubIcon,
    label: "github.com/harithad-26",
    href: "https://github.com/harithad-26",
    external: true,
  },
];

export default function Contact() {
  return (
    <Section id="contact" title="Let's Connect">
      <p className="text-center text-text-secondary -mt-6 mb-10">
        Open to internships, collaborations, and new opportunities
      </p>

      <div className="flex flex-col items-center gap-4">
        {ITEMS.map(({ Icon, label, href, external }, i) => (
          <Reveal
            key={label}
            delay={i * 100}
            as="a"
            href={href}
            className="flex items-center gap-3 text-text transition-colors duration-300 hover:text-gold"
            whileHover={{ x: 4, transition: { duration: 0.2, ease: "easeOut" } }}
            whileTap={{ x: 2, transition: { duration: 0.1 } }}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
          >
            <Icon className="w-5 h-5 text-gold" />
            {label}
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
