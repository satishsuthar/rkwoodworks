import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useReveal from "../lib/useReveal";
import { PORTFOLIO } from "../lib/content";

export default function Portfolio() {
  const { ref, inView } = useReveal(0.05);
  const [active, setActive] = useState(null);

  return (
    <section
      id="portfolio"
      data-testid="portfolio-section"
      ref={ref}
      className="relative py-24 md:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="overline mb-4">Selected Work</p>
            <h2 className="font-serif text-4xl md:text-6xl text-ink-primary leading-[1.02] tracking-tight text-balance max-w-3xl">
              A small archive of pieces we are quietly proud of.
            </h2>
          </div>
          <a
            href="#contact"
            data-testid="portfolio-cta"
            className="text-sm tracking-[0.2em] uppercase text-brand hover:text-brand-soft transition-colors"
          >
            Commission Yours →
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="masonry">
          {PORTFOLIO.map((p, i) => (
            <motion.button
              key={i}
              type="button"
              data-testid={`portfolio-item-${i}`}
              onClick={() => setActive(p)}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.08 * i, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="group relative w-full block overflow-hidden bg-surface text-left cursor-link"
              style={{ aspectRatio: `1 / ${p.h / 400}` }}
            >
              <img
                src={p.src}
                alt={p.label}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover img-cinema transition-transform duration-[1400ms] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <p className="overline">{p.label}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-xl flex items-center justify-center p-6 md:p-12"
            data-testid="portfolio-lightbox"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActive(null)}
                data-testid="lightbox-close"
                className="absolute -top-12 right-0 text-ink-primary hover:text-brand text-sm tracking-[0.2em] uppercase"
              >
                Close ×
              </button>
              <img
                src={active.src}
                alt={active.label}
                className="w-full max-h-[80vh] object-contain"
              />
              <p className="overline mt-6 text-center">{active.label}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
