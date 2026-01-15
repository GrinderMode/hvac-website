import { PageHeader } from "@/components/ui/page-header";
import { Card } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        title="About"
        subtitle="Replace this with a short, factual company overview: years in business, service area, what you specialize in."
      />

      <section className="py-12">
        <div className="container grid gap-6 md:grid-cols-3">
          <Card className="p-6">
            <div className="text-sm font-semibold text-ink-950">What we do</div>
            <p className="mt-2 text-sm leading-relaxed text-ink-800">
              Replace with core offerings and customer types you serve.
            </p>
          </Card>
          <Card className="p-6">
            <div className="text-sm font-semibold text-ink-950">How we work</div>
            <p className="mt-2 text-sm leading-relaxed text-ink-800">
              Replace with your process and service standards.
            </p>
          </Card>
          <Card className="p-6">
            <div className="text-sm font-semibold text-ink-950">Credentials</div>
            <p className="mt-2 text-sm leading-relaxed text-ink-800">
              Replace with licensing, insurance, and certifications.
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
}
