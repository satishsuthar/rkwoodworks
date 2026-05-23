import { motion } from "framer-motion";
import useReveal from "../lib/useReveal";
import { PROCESS_STEPS, MEDIA } from "../lib/content";

export default function Process() {
  const { ref, inView } = useReveal(0.1);
  return (
    <section
      id="process"
      data-testid="process-section"
      ref={ref}
      className="relative py-24 md:py-32 bg-surface"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">
          <p className="overline mb-4">The Commission</p>
          <h2 className="font-serif text-4xl md:text-6xl text-ink-primary leading-[1.02] tracking-tight text-balance mb-8">
            Four steps. <em className="italic gold-text not-italic">No surprises.</em>
          </h2>
          <p className="text-ink-secondary mb-10 max-w-md">
            From your first call to final hand polish on site — the same
            craftspeople, from start to finish.
          </p>
          <div className="relative aspect-[4/5] max-w-md overflow-hidden">
            <img
              src={MEDIA.hands}
              alt="Hand-fitted joinery"
              className="w-full h-full object-cover img-cinema"
            />
            <div className="absolute inset-0 ring-1 ring-brand/20" />
          </div>
        </div>

        <div className="lg:col-span-7">
          <ol className="relative border-l border-surfaceElevated pl-10 space-y-14">
            {PROCESS_STEPS.map((s, i) => (
              <motion.li
                key={s.n}
                initial={{ opacity: 0, x: 24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.15 * i, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                data-testid={`process-step-${s.n}`}
                className="relative"
              >
                <span className="absolute -left-[51px] top-2 w-3 h-3 bg-brand" />
                <p className="font-serif text-7xl text-brand/30 leading-none mb-3">
                  {s.n}
                </p>
                <h3 className="font-serif text-3xl text-ink-primary mb-3 tracking-tight">
                  {s.title}
                </h3>
                <p className="text-ink-secondary max-w-lg leading-relaxed">
                  {s.body}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
