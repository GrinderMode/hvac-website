import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function ContactCta() {
  return (
    <section className="bg-paper-50 py-16 md:py-20">
      <div className="container">
        <Card className="overflow-hidden">
          <div className="grid gap-8 p-8 md:grid-cols-12 md:p-10">
            <div className="md:col-span-7">
              <h2 className="text-3xl font-black tracking-tight text-ink-950 md:text-4xl">
                Ready to book?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-950/70">
                Replace with a conversion-focused line: response time, what to expect,
                and how fast you can get someone out.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact" variant="secondary">
                  Request appointment
                </Button>
                <Button href="tel:0000000000" variant="ghost">
                  Call (000) 000-0000
                </Button>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="inline-flex rounded-full border border-ink-950/10 bg-brand-600 px-3 py-1 text-xs font-semibold text-white">Service area</div>
              <p className="mt-2 text-sm text-ink-950/70">
                Replace with your primary city and surrounding communities.
              </p>
              <div className="mt-4 grid gap-2 text-sm text-ink-950/70">
                {[
                  "City A",
                  "City B",
                  "City C",
                  "City D"
                ].map((x) => (
                  <div key={x} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-600/60" />
                    <span>{x}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
