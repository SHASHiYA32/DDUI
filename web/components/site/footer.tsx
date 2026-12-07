import Link from "next/link";

const footerLinks = {
  Explore: [
    { label: "Components", href: "/components" },
    { label: "Templates", href: "/templates" },
    { label: "Effects", href: "/docs/components/marquee" },
    { label: "Theming", href: "/docs/theming" },
  ],
  Resources: [
    { label: "Documentation", href: "/docs" },
    { label: "Installation", href: "/docs/installation" },
    { label: "GitHub", href: "https://github.com" },
    { label: "Feedback", href: "mailto:devdynamoltd@gmail.com" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-[var(--dd-lo)] bg-[var(--dd-bg)] text-[var(--dd-text)]">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[var(--dd-accent)] opacity-[0.06] blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 pb-8 pt-16 lg:px-8">
        {/* Main footer */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--dd-bg)] text-xl font-black text-[var(--dd-accent-ink)] shadow-[5px_5px_12px_var(--dd-lo),-5px_-5px_12px_var(--dd-hi)]">
                D
              </div>
              <span className="text-2xl font-black tracking-tight">
                DD<span className="text-[var(--dd-accent-ink)]">/</span>UI
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 opacity-65">
              Build beautiful, modern and accessible interfaces without starting
              from scratch. A growing ecosystem of thoughtfully crafted
              components for React and Next.js.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/docs"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 bg-[var(--dd-accent)] text-[var(--dd-accent-ink)] shadow-[4px_4px_10px_var(--dd-lo),-4px_-4px_10px_var(--dd-hi)] hover:-translate-y-0.5"
              >
                Get started <span>↗</span>
              </Link>

              <Link
                href="/components"
                className="inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 bg-[var(--dd-bg)] shadow-[4px_4px_10px_var(--dd-lo),-4px_-4px_10px_var(--dd-hi)] hover:-translate-y-0.5"
              >
                Explore components
              </Link>
            </div>
          </div>

          {/* Navigation */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading} className="lg:col-span-2">
              <h3 className="mb-6 text-sm font-bold tracking-wide">
                {heading}
              </h3>

              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm opacity-60 transition-all duration-200 hover:pl-1 hover:text-[var(--dd-accent-ink)] hover:opacity-100"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Community */}
          <div className="lg:col-span-3">
            <h3 className="mb-6 text-sm font-bold tracking-wide">
              Stay connected
            </h3>

            <p className="mb-5 text-sm leading-6 opacity-60">
              Have an idea or found something to improve? We'd love to hear from
              you.
            </p>

            <Link
              href="mailto:devdynamoltd@gmail.com"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--dd-accent-ink)] transition-opacity hover:opacity-70"
            >
              Get in touch <span>↗</span>
            </Link>

            <div className="mt-7 flex gap-3">
              {[
                { label: "GitHub", icon: "GH", href: "https://github.com" },
                { label: "LinkedIn", icon: "in", href: "https://linkedin.com" },
              ].map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--dd-bg)] text-xs font-bold shadow-[4px_4px_9px_var(--dd-lo),-4px_-4px_9px_var(--dd-hi)] transition-all hover:-translate-y-1 hover:text-[var(--dd-accent-ink)]"
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-16 flex flex-col gap-5 border-t border-[var(--dd-lo)] pt-7 md:flex-row md:items-center md:justify-between">
          <p className="text-xs opacity-50">
            © {new Date().getFullYear()} DD/UI. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5 text-xs opacity-50">
            <Link href="/docs" className="transition hover:opacity-100">
              Documentation
            </Link>
            <Link href="/feedback" className="transition hover:opacity-100">
              Feedback
            </Link>
            <span className="flex items-center gap-2">
              Crafted by DevDynamo
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
