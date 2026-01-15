import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const offers = [
  {
    title: "$25 Off",
    body: "Seasonal tune-up for heating or cooling systems.",
    tag: "Tune-up"
  },
  {
    title: "$2,000 Savings",
    body: "Qualified system replacement packages. Ask about eligibility.",
    tag: "Replacement"
  },
  {
    title: "Free Add-on",
    body: "Select add-on with service call (availability varies).",
    tag: "Bonus"
  }
];

export function Offers() {
  return (
    <section className="bg-paper-50 py-16 md:py-20">
      <div className="container">
        <div>
          <div className="inline-flex rounded-full border border-ink-950/10 bg-brand-600 px-3 py-1 text-xs font-extrabold tracking-[0.12em] text-white">
            OFFERS
          </div>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-ink-950 md:text-4xl">
            Current offers
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-950/70">
            Mention these when you call or book online. Availability may vary by season.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {offers.map((o) => (
            <Card key={o.title} className="p-6">
              <div className="inline-flex rounded-full border border-ink-950/10 bg-transparent px-3 py-1 text-[11px] font-extrabold tracking-[0.12em] text-ink-950/70">
                {o.tag}
              </div>
              <div className="mt-4 text-3xl font-black tracking-tight text-ink-950">{o.title}</div>
              <p className="mt-2 text-sm leading-relaxed text-ink-950/70">{o.body}</p>
              <div className="mt-6 border-t border-ink-950/10 pt-5 text-xs font-semibold text-ink-950/60">
                Terms apply. Availability may vary.
              </div>

              <div className="mt-6">
                <Button href="/contact" variant="primary" className="h-11 w-full rounded-full">
                  Claim offer
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
