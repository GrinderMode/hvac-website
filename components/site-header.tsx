import Link from "next/link";
import { Button } from "@/components/ui/button";

const nav = [
  { href: "/services", label: "Services", dropdown: true },
  { href: "/maintenance-plan", label: "Comfort Plan", dropdown: true },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50">
      <div className="relative bg-paper-50 text-ink-950">
        <div className="container relative z-10 flex h-[80px] items-center justify-between gap-6 border-b border-ink-950/10 px-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-ink-950/10 bg-paper-50 text-brand-600 shadow-soft">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="#263069">
                <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v13A2.5 2.5 0 0 1 17.5 21h-11A2.5 2.5 0 0 1 4 18.5v-13Zm4 2.5h8a1 1 0 1 0 0-2H8a1 1 0 0 0 0 2H8a1 1 0 0 0 0-2H8a1 1 0 0 0 2Zm0 4h8a1 1 0 1 0 0-2H8a1 1 0 0 0 2Zm0 4h5a1 1 0 1 0 0-2H8a1 1 0 0 0 2Z" />
              </svg>
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[18px] font-black leading-none tracking-tight">YOUR</span>
              <span className="text-[10px] font-semibold leading-none tracking-[0.22em] text-ink-950/60">
                HEATING & AIR
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-950/75 hover:text-ink-950"
              >
                {item.label}
                {item.dropdown ? (
                  <svg viewBox="0 0 24 24" className="h-4 w-4 opacity-60" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                ) : null}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="tel:0000000000"
              className="hidden items-center gap-3 rounded-full border border-ink-950/10 bg-paper-50 px-5 py-2.5 text-ink-950 shadow-soft hover:bg-paper-100 lg:inline-flex"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-50">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.86.3 1.7.54 2.5a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.58-1.06a2 2 0 0 1 2.11-.45c.8.24 1.64.42 2.5.54A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <span className="leading-tight">
                <span className="block text-[10px] font-semibold text-ink-950/60">
                  24/7 Live Answering Service
                </span>
                <span className="block text-sm font-extrabold tracking-tight">(000) 000-0000</span>
              </span>
            </Link>

            <Button
              variant="primary"
              href="/contact"
              className="h-11 rounded-full px-6 text-sm font-extrabold"
            >
              Book Your Service
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
