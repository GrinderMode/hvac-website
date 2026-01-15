import Link from "next/link";

const columns = [
  {
    title: "Services",
    links: [
      { href: "/services/air-conditioning", label: "Air Conditioning" },
      { href: "/services/heating", label: "Heating" },
      { href: "/services/indoor-air-quality", label: "Indoor Air Quality" },
      { href: "/services/water-heaters", label: "Water Heaters" }
    ]
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/maintenance-plan", label: "Maintenance Plan" },
      { href: "/contact", label: "Contact" }
    ]
  }
];

export function SiteFooter() {
  return (
    <footer className="border-t border-ink-950/10 bg-paper-50 text-ink-950">
      <div className="container py-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="text-sm font-semibold text-ink-950">Your HVAC Co.</div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-950/70">
              Replace this text with a short company summary. Keep it practical and
              specific.
            </p>
            <div className="mt-6 text-sm text-ink-950/70">
              <div>Phone: (000) 000-0000</div>
              <div>Email: info@example.com</div>
              <div>Service Area: Your city + nearby towns</div>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 md:col-span-7">
            {columns.map((col) => (
              <div key={col.title}>
                <div className="text-sm font-semibold text-ink-950">{col.title}</div>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-sm text-ink-950/70 hover:text-ink-950"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-ink-950/10 pt-6 text-xs text-ink-950/60 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} Your HVAC Co. All rights reserved.</div>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-ink-950">
              Privacy
            </Link>
            <Link href="#" className="hover:text-ink-950">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
