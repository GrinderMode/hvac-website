import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function PlanCta() {
  return (
    <section className="bg-paper-50 py-16 md:py-20">
      <div className="container">
        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,0,0,0.06),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(0,0,0,0.04),transparent_50%)]" />
          <div className="relative grid gap-6 p-8 md:grid-cols-12 md:items-center md:p-10">
            <div className="md:col-span-8">
              <div className="inline-flex rounded-full border border-ink-950/10 bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
                Maintenance plan
              </div>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-ink-950 md:text-4xl">
                Fewer breakdowns. More comfort. Priority scheduling.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-950/70">
                Membership keeps your system running efficiently and helps catch problems early.
                You’ll get scheduled tune-ups, member perks, and faster access when you need service.
              </p>
            </div>
            <div className="md:col-span-4">
              <div className="flex flex-col gap-3">
                <Button href="/maintenance-plan" variant="secondary" className="h-11">
                  View plan details
                </Button>
                <Button href="/contact?service=maintenance-plan" variant="primary" className="h-11">
                  Sign up
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
