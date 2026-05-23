import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { submitLead } from "../lib/api";

const PROJECT_TYPES = [
  "Custom Kitchen",
  "Wardrobe",
  "Vanity",
  "Dining Table",
  "Restoration",
  "Other",
];

export default function FinalCTA() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    project_type: "Custom Kitchen",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const change = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) {
      toast.error("Please fill name, email and phone.");
      return;
    }
    setLoading(true);
    try {
      await submitLead({ ...form, source: "final-cta" });
      setDone(true);
      toast.success("Enquiry received. We'll be in touch.");
    } catch {
      toast.error("Something went wrong — please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="final-cta-section"
      className="relative py-24 md:py-32 bg-background overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5">
          <p className="overline mb-4">Commission</p>
          <h2 className="font-serif text-5xl md:text-7xl text-ink-primary leading-[0.98] tracking-tight text-balance">
            Ready to start <em className="italic gold-text not-italic">your piece?</em>
          </h2>
          <p className="mt-8 text-ink-secondary text-lg leading-relaxed max-w-md">
            Leave your details and a short note. A senior craftsman will respond
            personally within one business day with availability and next steps.
          </p>

          <div className="mt-12 space-y-4 text-sm text-ink-secondary">
            <Row label="Workshop">Keysborough, Victoria 3173</Row>
            <Row label="Servicing">Greater Melbourne · VIC enquiries</Row>
            <Row label="Hours">Mon–Fri · By appointment</Row>
          </div>
        </div>

        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative bg-surface luxury-border p-8 md:p-12"
          >
            <div className="absolute -top-px left-0 w-40 h-px bg-brand" />

            {done ? (
              <div data-testid="final-cta-success" className="py-12">
                <p className="overline mb-4">Received with thanks</p>
                <p className="font-serif text-4xl text-ink-primary leading-tight">
                  We have your enquiry. Expect a personal reply within one
                  business day.
                </p>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                className="space-y-6"
                data-testid="final-cta-form"
              >
                <div className="grid sm:grid-cols-2 gap-6">
                  <Input
                    label="Name"
                    testId="cta-name-input"
                    value={form.name}
                    onChange={change("name")}
                  />
                  <Input
                    label="Email"
                    type="email"
                    testId="cta-email-input"
                    value={form.email}
                    onChange={change("email")}
                  />
                  <Input
                    label="Mobile"
                    type="tel"
                    testId="cta-phone-input"
                    value={form.phone}
                    onChange={change("phone")}
                  />
                  <div>
                    <label className="overline block mb-3">Project Type</label>
                    <select
                      value={form.project_type}
                      onChange={change("project_type")}
                      data-testid="cta-project-select"
                      className="w-full bg-transparent border-b border-surfaceElevated focus:border-brand outline-none text-ink-primary py-3 text-base"
                    >
                      {PROJECT_TYPES.map((p) => (
                        <option key={p} value={p} className="bg-surface">
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="overline block mb-3">Brief Note (optional)</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={change("message")}
                    data-testid="cta-message-input"
                    placeholder="Tell us about your home, the room, and what you have in mind."
                    className="w-full bg-transparent border border-surfaceElevated focus:border-brand outline-none text-ink-primary placeholder:text-ink-muted p-4 text-sm resize-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  data-testid="cta-submit-button"
                  className="w-full bg-brand text-background hover:bg-brand-hover transition-colors py-5 text-sm tracking-[0.25em] uppercase disabled:opacity-60"
                >
                  {loading ? "Sending…" : "Request Personal Callback"}
                </button>
                <p className="text-xs text-ink-muted">
                  We respond within one business day. No spam, ever.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Input({ label, testId, ...props }) {
  return (
    <div>
      <label className="overline block mb-3">{label}</label>
      <input
        {...props}
        data-testid={testId}
        className="w-full bg-transparent border-b border-surfaceElevated focus:border-brand outline-none text-ink-primary placeholder:text-ink-muted py-3 text-base transition-colors"
      />
    </div>
  );
}

function Row({ label, children }) {
  return (
    <div className="flex items-baseline gap-6">
      <span className="overline w-28 shrink-0">{label}</span>
      <span className="text-ink-primary">{children}</span>
    </div>
  );
}
