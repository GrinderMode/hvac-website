import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";

export default function MaintenancePlanPage() {
  return (
    <div>
      <PageHeader
        title="Maintenance Plan"
        subtitle="Replace with what your plan includes (visits per year, priority scheduling, discounts, and what equipment is covered)."
      />

      <section className="bg-paper-50 py-12">
        <div className="container grid gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <Card className="p-6">
              <h2 className="text-base font-semibold text-ink-950">Plan highlights</h2>
              <ul className="mt-4 space-y-2 text-sm text-ink-800">
                {[
                  "Seasonal tune-ups (replace with details)",
                  "Priority scheduling (replace with policy)",
                  "Discounted repairs (replace with percentage)",
                  "Written equipment condition notes"
                ].map((x) => (
                  <li key={x} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-600/60" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <aside className="md:col-span-5">
            <Card className="p-6">
              <div className="text-sm font-semibold text-ink-950">Get started</div>
              <p className="mt-2 text-sm text-ink-800">
                Use this box to drive sign-ups via phone or contact.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <Button variant="secondary" href="/contact?service=maintenance-plan">
                  Request plan details
                </Button>
                <Button variant="ghost" href="tel:0000000000">
                  Call (000) 000-0000
                </Button>
              </div>
            </Card>
          </aside>
        </div>
      </section>
    </div>
  );
}
