import { motion } from "framer-motion";
import useReveal from "../lib/useReveal";
import { SERVICES } from "../lib/content";

export default function Services() {
  const { ref, inView } = useReveal(0.1);
  return (
    <section
      id="services"
      data-testid="services-section"
      ref={ref}
      className="relative py-24 md:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <p className="overline mb-4">Our Discipline</p>
            <h2 className="font-serif text-4xl md:text-6xl text-ink-primary leading-[1.02] tracking-tight text-balance">
              From a single dovetail to an entire kitchen — held to the same
              quiet standard.
            </h2>
          </div>
          <p className="lg:max-w-sm text-ink-secondary text-pretty">
            We accept a limited number of commissions each year, so each piece
            receives the attention it deserves.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-[320px] gap-1">
          {SERVICES.map((s, i) => (
            <motion.a
              key={s.key}
              href="#contact"
              data-testid={`service-${s.key}`}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.08 * i, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden bg-surface ${s.span || ""} cursor-link`}
            >
              <img
                src={s.img}
                alt={s.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover img-cinema transition-transform duration-[1400ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="absolute inset-0 bg-background/30 group-hover:bg-background/10 transition-colors duration-700" />

              <div className="relative h-full flex flex-col justify-end p-7">
                <p className="overline mb-2">{s.overline}</p>
                <h3 className="font-serif text-2xl md:text-3xl text-ink-primary mb-2 leading-tight">
                  {s.title}
                </h3>
                <p className="text-sm text-ink-secondary max-w-sm leading-relaxed">
                  {s.body}
                </p>
                <div className="mt-4 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-brand opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  Enquire <span aria-hidden>→</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
