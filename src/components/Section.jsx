import ScrollFade from "./ScrollFade";

export default function Section({ id, title, children }) {
  return (
    <section id={id} className="bg-bg">
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        {title && (
          <ScrollFade
            as="h2"
            className="font-heading text-3xl md:text-4xl font-semibold text-gold mb-12 text-center"
          >
            {title}
          </ScrollFade>
        )}
        {children}
      </div>
    </section>
  );
}
