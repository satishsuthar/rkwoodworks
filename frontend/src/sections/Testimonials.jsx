import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TESTIMONIALS } from "../lib/content";

export default function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      data-testid="testimonials-section"
      className="relative py-24 md:py-32 bg-surface overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center">
        <p className="overline mb-6">In Their Words</p>
        <div className="font-serif text-brand text-7xl leading-none mb-4 select-none">
          ❝
        </div>
        <div className="relative h-[280px] sm:h-[220px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
              data-testid={`testimonial-${i}`}
            >
              <p className="font-serif italic text-2xl md:text-4xl text-ink-primary leading-snug text-balance">
                {TESTIMONIALS[i].quote}
              </p>
              <div className="mt-8 flex flex-col items-center gap-1">
                <span className="overline">{TESTIMONIALS[i].name}</span>
                <span className="text-xs text-ink-muted">
                  {TESTIMONIALS[i].place}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-3 mt-8">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              data-testid={`testimonial-dot-${idx}`}
              onClick={() => setI(idx)}
              className={`h-px w-12 transition-all ${
                idx === i ? "bg-brand" : "bg-surfaceElevated"
              }`}
              aria-label={`Show testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
