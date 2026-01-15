import { Card } from "@/components/ui/card";

const items = [
  {
    title: "Emergency-ready",
    body: "Replace with your on-call policy.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22a8 8 0 0 0 8-8" />
        <path d="M12 22a8 8 0 0 1-8-8" />
        <path d="M12 2a8 8 0 0 0-8 8" />
        <path d="M12 2a8 8 0 0 1 8 8" />
        <path d="M12 8v5" />
        <path d="M12 16h.01" />
      </svg>
    )
  },
  {
    title: "Scheduling that fits",
    body: "Replace with same-day/week info.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <path d="M3 7h18" />
        <path d="M5 5h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
        <path d="M12 11v4" />
        <path d="M12 15l2 1" />
      </svg>
    )
  },
  {
    title: "Financing options",
    body: "Replace with financing details.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 7h18" />
        <path d="M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
        <path d="M7 15h4" />
        <path d="M14 15h3" />
      </svg>
    )
  },
  {
    title: "Local team",
    body: "Replace with your service area.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s7-4.5 7-12a7 7 0 0 0-14 0c0 7.5 7 12 7 12Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    )
  }
];

export function TrustBar() {
  return (
    <section className="bg-paper-50 py-16 md:py-20">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex rounded-full border border-ink-950/10 bg-brand-600 px-4 py-2 text-xs font-extrabold tracking-[0.12em] text-white">
            IT’S ABOUT YOUR COMFORT
          </div>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-ink-950 md:text-4xl">
            A better HVAC experience from start to finish.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-950/70">
            Fast scheduling, clear options, and technicians who treat your home with respect.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {items.map((x) => (
            <Card key={x.title} className="p-6 text-center">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-950/5 text-ink-950">
                {x.icon}
              </div>

              <div className="mt-4 text-sm font-extrabold text-ink-950">{x.title}</div>
              <p className="mt-2 text-sm leading-relaxed text-ink-950/70">{x.body}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
