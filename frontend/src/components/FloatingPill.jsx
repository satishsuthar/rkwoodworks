import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { submitLead } from "../lib/api";

export default function FloatingPill() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email) {
      toast.error("Please share your name, phone and email.");
      return;
    }
    setLoading(true);
    try {
      await submitLead({ ...form, source: "floating" });
      toast.success("Got it — we'll call you shortly.");
      setOpen(false);
      setForm({ name: "", phone: "", email: "" });
    } catch {
      toast.error("Could not send. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.button
            key="pill"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setOpen(true)}
            data-testid="floating-callback-pill"
            className="fixed bottom-6 right-6 z-40 bg-brand text-background hover:bg-brand-hover rounded-full px-6 py-4 text-sm tracking-[0.2em] uppercase shadow-2xl shadow-black/40 transition-colors flex items-center gap-3"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-background opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-background"></span>
            </span>
            Request Callback
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[70] bg-background/85 backdrop-blur-xl flex items-end sm:items-center justify-center p-4"
            data-testid="callback-modal"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-surface luxury-border p-8"
            >
              <div className="absolute -top-px left-0 w-24 h-px bg-brand" />
              <button
                onClick={() => setOpen(false)}
                data-testid="callback-modal-close"
                className="absolute top-4 right-4 text-ink-secondary hover:text-brand text-2xl leading-none"
                aria-label="Close"
              >
                ×
              </button>
              <p className="overline mb-3">Within 1 business day</p>
              <h3 className="font-serif text-3xl text-ink-primary leading-tight mb-6">
                A craftsman will call you.
              </h3>
              <form onSubmit={submit} className="space-y-4" data-testid="callback-form">
                <input
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  data-testid="callback-name-input"
                  className="w-full bg-transparent border-b border-surfaceElevated focus:border-brand outline-none text-ink-primary placeholder:text-ink-muted py-3 text-base transition-colors"
                />
                <input
                  type="tel"
                  placeholder="Mobile number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  data-testid="callback-phone-input"
                  className="w-full bg-transparent border-b border-surfaceElevated focus:border-brand outline-none text-ink-primary placeholder:text-ink-muted py-3 text-base transition-colors"
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  data-testid="callback-email-input"
                  className="w-full bg-transparent border-b border-surfaceElevated focus:border-brand outline-none text-ink-primary placeholder:text-ink-muted py-3 text-base transition-colors"
                />
                <button
                  type="submit"
                  disabled={loading}
                  data-testid="callback-submit-button"
                  className="w-full bg-brand text-background hover:bg-brand-hover transition-colors py-4 text-sm tracking-[0.2em] uppercase disabled:opacity-60 mt-2"
                >
                  {loading ? "Sending…" : "Request Callback"}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
