import Link from "next/link";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Values", href: "#values" },
  { label: "Message", href: "#message" },
  { label: "Company", href: "#company" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-british-green px-6 py-16 text-porcelain md:px-10 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-6">
            <Link
              href="#top"
              aria-label="Noveria — トップへ"
              className="inline-flex items-baseline gap-2"
            >
              <span
                className="font-display text-3xl text-porcelain md:text-4xl"
                style={{ fontWeight: 600, letterSpacing: "0.04em" }}
              >
                Noveria
              </span>
              <span
                aria-hidden="true"
                className="font-display text-xs tracking-[0.32em] text-brass-soft uppercase md:text-sm"
              >
                Inc.
              </span>
            </Link>
            <p
              className="font-display mt-8 max-w-md text-xl italic text-porcelain/85 md:text-2xl"
              style={{ fontWeight: 500 }}
            >
              Unlock potential and create new growth.
            </p>
          </div>

          <div className="md:col-span-6">
            <div className="flex items-center gap-4">
              <span
                className="hairline"
                style={{ backgroundColor: "var(--color-brass-soft)" }}
                aria-hidden="true"
              />
              <span className="eyebrow text-brass-soft">Sitemap</span>
            </div>
            <nav className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-porcelain/85 transition-colors hover:text-porcelain"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-porcelain/15 pt-8 text-xs text-porcelain/70 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Noveria Inc. All rights reserved.</p>
          <p className="tracking-[0.18em] uppercase text-brass-soft">
            Potential into Growth.
          </p>
        </div>
      </div>
    </footer>
  );
}
