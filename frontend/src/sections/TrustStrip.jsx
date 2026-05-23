const ITEMS = [
  "Family-Owned Atelier",
  "Keysborough · Victoria",
  "Antique Conservation",
  "French Polishing",
  "Custom Cabinetry",
  "Hand-Finished",
  "Since 1998",
  "Servicing Greater Melbourne",
];

export default function TrustStrip() {
  return (
    <section
      data-testid="trust-strip"
      className="relative border-y border-surfaceElevated bg-surface/40 py-5 overflow-hidden"
    >
      <div className="marquee">
        {[0, 1].map((k) => (
          <div className="marquee__track" key={k} aria-hidden={k === 1}>
            {ITEMS.map((it, i) => (
              <span
                key={`${k}-${i}`}
                className="overline whitespace-nowrap text-ink-secondary"
              >
                <span className="text-brand mr-4">✦</span>
                {it}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
