import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { toast } from "sonner";
import { submitLead } from "../lib/api";
import { MEDIA } from "../lib/content";

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0.4]);

  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) {
      toast.error("Please fill name, email and phone.");
      return;
    }
    setLoading(true);
    try {
      await submitLead({ ...form, source: "hero" });
      setSubmitted(true);
      toast.success("We will be in touch within one business day.");
      setForm({ name: "", email: "", phone: "" });
    } catch (err) {
      toast.error("Could not submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative min-h-screen w-full overflow-hidden bg-background"
    >
      {/* Parallax background */}
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 -z-10"
      >
        <img
          src={MEDIA.hero_bg}
          alt=""
          className="w-full h-full object-cover img-cinema"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/70 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,0,0,0)_0%,_rgba(12,10,9,0.85)_75%)]" />
      </motion.div>
      <div className="grain-overlay" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 pt-40 md:pt-44 pb-20 grid lg:grid-cols-12 gap-12 items-center min-h-screen">
        {/* LEFT — Headline */}
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 1 }}
            className="overline mb-6"
            data-testid="hero-overline"
          >
            Est. Keysborough · Victoria · Family-Owned
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl sm:text-6xl lg:text-[5.5rem] leading-[0.95] tracking-tight text-ink-primary text-balance"
            data-testid="hero-headline"
          >
            Heirloom <em className="italic gold-text not-italic font-light">cabinetry</em>,
            <br />
            crafted by hand.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-8 max-w-xl text-lg text-ink-secondary leading-relaxed text-pretty"
            data-testid="hero-subtitle"
          >
            Bespoke kitchens, wardrobes and furniture — built in our Victorian
            workshop, finished by traditional French polish. A quiet, considered
            commission for the homes that deserve it.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85, duration: 0.8 }}
            className="mt-10 flex flex-wrap gap-4 items-center"
          >
            <a
              href="#contact"
              data-testid="hero-cta-primary"
              className="bg-brand text-background hover:bg-brand-hover transition-colors px-8 py-4 text-sm tracking-wider uppercase"
            >
              Start a Project
            </a>
            <a
              href="#portfolio"
              data-testid="hero-cta-secondary"
              className="border border-surfaceElevated text-ink-primary hover:border-brand hover:text-brand transition-colors px-8 py-4 text-sm tracking-wider uppercase"
            >
              View Our Work
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="mt-14 flex flex-wrap items-center gap-10 text-xs text-ink-muted uppercase tracking-[0.25em]"
          >
            <span>Antique Conservation</span>
            <span className="hidden sm:inline">·</span>
            <span>French Polishing</span>
            <span className="hidden sm:inline">·</span>
            <span>Custom Joinery</span>
          </motion.div>
        </div>

        {/* RIGHT — Sticky lead capture */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="lg:col-span-5"
        >
          <div className="relative bg-surface/80 backdrop-blur-md luxury-border p-8 md:p-10">
            <div className="absolute -top-px left-0 w-24 h-px bg-brand" />
            <p className="overline mb-3">Free · No obligation</p>
            <h3 className="font-serif text-3xl text-ink-primary mb-2 leading-tight">
              Request your private consult
            </h3>
            <p className="text-sm text-ink-secondary mb-7">
              Leave your details — we respond within one business day with
              available dates and a preliminary brief.
            </p>

            {submitted ? (
              <div data-testid="hero-form-success" className="py-8">
                <p className="overline mb-3">Received</p>
                <p className="font-serif text-2xl text-ink-primary leading-snug">
                  Thank you. We'll be in touch shortly with next steps.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4" data-testid="hero-lead-form">
                <Field
                  testId="hero-name-input"
                  name="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={onChange}
                />
                <Field
                  testId="hero-email-input"
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={onChange}
                />
                <Field
                  testId="hero-phone-input"
                  type="tel"
                  name="phone"
                  placeholder="Mobile number"
                  value={form.phone}
                  onChange={onChange}
                />
                <button
                  type="submit"
                  disabled={loading}
                  data-testid="hero-submit-button"
                  className="w-full bg-brand text-background hover:bg-brand-hover disabled:opacity-60 transition-colors py-4 text-sm tracking-[0.2em] uppercase mt-2"
                >
                  {loading ? "Sending…" : "Request Callback"}
                </button>
                <p className="text-xs text-ink-muted leading-relaxed mt-3">
                  By submitting, you agree to be contacted by R.K. Woodwork Co.
                  No spam. Ever.
                </p>
              </form>
            )}
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-3"
      >
        <span className="overline text-[10px]">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-brand to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}

function Field({ testId, ...props }) {
  return (
    <input
      {...props}
      data-testid={testId}
      className="w-full bg-transparent border-b border-surfaceElevated focus:border-brand outline-none text-ink-primary placeholder:text-ink-muted py-3 text-base transition-colors"
    />
  );
}
