import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const steps = [
  {
    title: "Tell us what’s going on",
    body: "Replace with how customers reach you (form/phone) and what info you collect."
  },
  {
    title: "Get a clear plan",
    body: "Replace with how you diagnose, explain options, and confirm pricing."
  },
  {
    title: "Comfort restored",
    body: "Replace with what happens after service (cleanup, walkthrough, follow-up)."
  }
];

export function HowItWorks() {
  return (
    <section className="bg-paper-50 py-16 md:py-20">
      <div className="container">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-ink-950 md:text-4xl">
              A simple service experience
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-950/70">
              Replace this with a brief, practical description of your process.
            </p>
          </div>
          <Button href="/contact" variant="secondary">
            Start the process
          </Button>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((s, idx) => (
            <Card key={s.title} className="p-6">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-ink-950">{s.title}</div>
                <div className="rounded-full border border-ink-950/10 bg-transparent px-2.5 py-1 text-xs font-semibold text-ink-950/70">
                  Step {idx + 1}
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-950/70">{s.body}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
