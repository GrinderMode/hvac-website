import Link from "next/link";

export function ReviewsStrip() {
  return (
    <section className="border-b border-ink-950/10 bg-paper-50 py-4">
      <div className="container flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-ink-950">
          <div className="flex items-center gap-1" aria-label="5 star rating">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg
                key={i}
                viewBox="0 0 24 24"
                className="h-4 w-4 text-ink-950/70"
                fill="currentColor"
              >
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            ))}
          </div>
          <span className="font-extrabold">1,000+ reviews</span>
          <span className="text-ink-950/60">Trusted local HVAC service</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Link
            href="/contact"
            className="rounded-full bg-brand-600 px-4 py-2 font-extrabold text-white shadow-soft hover:bg-brand-700"
          >
            Request service
          </Link>
          <Link
            href="/services"
            className="rounded-full border border-ink-950/15 bg-transparent px-4 py-2 font-semibold text-ink-950/80 hover:bg-ink-950/5"
          >
            View services
          </Link>
        </div>
      </div>
    </section>
  );
}
