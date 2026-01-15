import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const points = [
  {
    title: "Right-sized recommendations",
    body: "We match solutions to your home—not a one-size-fits-all checklist."
  },
  {
    title: "Clear, written options",
    body: "You get a straightforward breakdown before work begins."
  },
  {
    title: "Work you can feel",
    body: "Better airflow, consistent temperatures, and quieter operation."
  },
  {
    title: "Install details that matter",
    body: "Proper charging, airflow setup, and verification—not shortcuts."
  }
];

export function QualityMatters() {
  return (
    <section className="bg-paper-50 py-16 md:py-20">
      <div className="container">
        <div className="grid gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-6">
            <div className="inline-flex rounded-full border border-ink-950/10 bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
              Quality matters
            </div>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-ink-950 md:text-4xl">
              Comfort depends on the details.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-950/70">
              The difference between “working” and “working well” is in the setup:
              airflow, charging, controls, and verification. We slow down for the steps
              that keep your system reliable.
            </p>

            <div className="mt-6 grid gap-3">
              {points.map((p) => (
                <Card key={p.title} className="p-5 shadow-none">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-ink-950">{p.title}</div>
                      <p className="mt-1 text-sm leading-relaxed text-ink-950/70">{p.body}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" variant="secondary" className="h-11">
                Get an estimate
              </Button>
              <Button href="/services" variant="ghost" className="h-11">
                Explore services
              </Button>
            </div>
          </div>

          <div className="md:col-span-6">
            <Card className="overflow-hidden">
              <div className="relative aspect-[16/12]">
                <Image
                  src="low-angle-people-working-with-drill.jpg"
                  alt="Technician inspecting HVAC equipment"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/25 via-transparent to-transparent" />
              </div>
              <div className="grid gap-3 p-6 sm:grid-cols-2">
                {[
                  "Written options",
                  "Clean work area",
                  "Performance checks",
                  "Post-service walkthrough"
                ].map((x) => (
                  <div
                    key={x}
                    className="rounded-xl bg-ink-950/5 px-3 py-3 text-xs font-semibold text-ink-950/80"
                  >
                    {x}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
