import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function AssessmentCta() {
  return (
    <section className="bg-paper-50 py-16 md:py-20">
      <div className="container">
        <Card className="overflow-hidden">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            <div className="p-8 md:col-span-7 md:p-10">
              <div className="inline-flex rounded-full border border-ink-950/10 bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
                Comfort assessment
              </div>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-ink-950 md:text-4xl">
                Not sure what you need? We’ll assess, explain, and recommend.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-950/70">
                If your home has hot spots, humidity issues, poor airflow, or frequent breakdowns,
                our assessment pinpoints the cause. You’ll get straightforward options and a plan
                that fits your goals.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact" variant="secondary" className="h-11">
                  Book an assessment
                </Button>
                <Button href="/maintenance-plan" variant="ghost" className="h-11">
                  See maintenance plan
                </Button>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  "Airflow & duct checks",
                  "Equipment performance",
                  "Comfort recommendations"
                ].map((x) => (
                  <div
                    key={x}
                    className="rounded-xl bg-brand-50 px-3 py-3 text-xs font-semibold text-ink-950/80"
                  >
                    {x}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative md:col-span-5">
              <div className="relative aspect-[4/5] md:aspect-[3/4]">
                <Image
                  src="work-environment-call-center-office.jpg"
                  alt="HVAC technician performing an inspection"
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
