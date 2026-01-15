import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { getServiceBySlug, services } from "@/lib/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default function ServiceDetailPage({
  params
}: {
  params: { slug: string };
}) {
  const service = getServiceBySlug(params.slug);
  if (!service) return notFound();

  return (
    <div>
      <PageHeader
        title={service.name}
        subtitle="Replace this service description with your approach, typical issues you solve, and what a customer can expect during a visit."
      />

      <section className="bg-paper-50 py-12">
        <div className="container grid gap-6 md:grid-cols-12">
          <div className="md:col-span-8">
            <Card className="p-6">
              <h2 className="text-base font-semibold text-ink-950">What we help with</h2>
              <ul className="mt-4 space-y-2 text-sm text-ink-800">
                {service.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-600/60" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <Card className="p-5 shadow-none">
                  <div className="text-sm font-semibold text-ink-950">Scheduling</div>
                  <p className="mt-2 text-sm text-ink-800">
                    Replace with your availability, response time, and how customers can book.
                  </p>
                </Card>
                <Card className="p-5 shadow-none">
                  <div className="text-sm font-semibold text-ink-950">Estimates</div>
                  <p className="mt-2 text-sm text-ink-800">
                    Replace with how you handle diagnostics, upfront pricing, and approvals.
                  </p>
                </Card>
              </div>
            </Card>
          </div>

          <aside className="md:col-span-4">
            <Card className="p-6">
              <div className="text-sm font-semibold text-ink-950">Request Service</div>
              <p className="mt-2 text-sm text-ink-800">
                Use this panel to funnel visitors to contact.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <Button variant="secondary" href={`/contact?service=${service.slug}`}>
                  Book this service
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
