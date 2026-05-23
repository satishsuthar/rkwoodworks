export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="relative bg-surface border-t border-surfaceElevated"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <p className="font-serif text-3xl text-ink-primary">R.K. Woodwork</p>
          <p className="overline mt-2">Est. Keysborough · Victoria</p>
          <p className="mt-6 text-sm text-ink-secondary leading-relaxed max-w-xs">
            A small family atelier creating bespoke cabinetry and conserving
            antiques for the homes that deserve quiet craft.
          </p>
        </div>

        <div>
          <p className="overline mb-5">Services</p>
          <ul className="space-y-2 text-sm text-ink-secondary">
            <li>Custom Kitchens</li>
            <li>Wardrobes & Robes</li>
            <li>Vanities</li>
            <li>Dining Tables</li>
            <li>French Polishing</li>
            <li>Antique Restoration</li>
          </ul>
        </div>

        <div>
          <p className="overline mb-5">Visit</p>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Workshop
            <br />
            Keysborough VIC 3173
            <br />
            Australia
          </p>
          <p className="mt-4 text-sm text-ink-secondary">By appointment only</p>
        </div>

        <div>
          <p className="overline mb-5">Connect</p>
          <ul className="space-y-2 text-sm text-ink-secondary">
            <li>
              <a
                href="#contact"
                data-testid="footer-contact-link"
                className="hover:text-brand transition-colors"
              >
                Request a callback
              </a>
            </li>
            <li>
              <a
                href="#ai-studio"
                data-testid="footer-studio-link"
                className="hover:text-brand transition-colors"
              >
                AI Design Studio
              </a>
            </li>
            <li>
              <a
                href="https://www.rkwoodwork.com.au"
                target="_blank"
                rel="noreferrer"
                data-testid="footer-shop-link"
                className="hover:text-brand transition-colors"
              >
                Our Shop ↗
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-surfaceElevated">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-muted">
          <span>© {new Date().getFullYear()} R.K. Woodwork Co. All rights reserved.</span>
          <span className="overline text-[10px]">Crafted in Victoria, Australia</span>
        </div>
      </div>
    </footer>
  );
}
