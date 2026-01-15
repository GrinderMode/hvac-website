import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";

const posts = [
  {
    title: "Why airflow problems feel like ‘my AC isn’t working’",
    href: "#",
    image:
      "air-conditioner-mounted-white-wall.jpg",
    excerpt:
      "A quick overview of filters, returns, and the common bottlenecks that limit comfort."
  },
  {
    title: "Heat pump basics: what homeowners should know",
    href: "#",
    image:
      "close-up-heat-pump-outside-home (1).jpg",
    excerpt:
      "How heat pumps heat and cool, what affects efficiency, and when service is needed."
  },
  {
    title: "Maintenance checklist for fewer surprises",
    href: "#",
    image:
      "service-maintenance-worker-repairing.jpg",
    excerpt:
      "Simple steps that protect performance and help you avoid emergency calls."
  }
];

export function BlogPreviews() {
  return (
    <section className="bg-paper-50 py-16 md:py-20">
      <div className="container">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-ink-950 md:text-4xl">
            Helpful resources
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-950/70">
            Quick reads for homeowners. Replace these with your real blog posts later.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {posts.map((p) => (
            <Link key={p.title} href={p.href}>
              <Card className="overflow-hidden transition hover:-translate-y-0.5 hover:shadow-soft">
                <div className="relative aspect-[16/10]">
                  <Image src={p.image} alt="" fill className="object-cover" />
                </div>
                <div className="p-6">
                  <div className="text-base font-semibold text-ink-950">{p.title}</div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-950/70">{p.excerpt}</p>
                  <div className="mt-4 text-sm font-semibold text-ink-950">
                    Read more
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
