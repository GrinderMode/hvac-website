import Image from "next/image";
import { Card } from "@/components/ui/card";

const areas = [
  "Your City",
  "Nearby Town",
  "Another Area",
  "Neighborhood",
  "Surrounding County",
  "And more"
];

export function ServiceArea() {
  return (
    <section className="bg-paper-50 py-16 md:py-20">
      <div className="container grid gap-6 md:grid-cols-12">
        <div className="md:col-span-6">
          <h2 className="text-3xl font-black tracking-tight text-ink-950 md:text-4xl">
            Serving the area
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-950/70">
            We focus on nearby communities so we can schedule quickly and show up prepared.
          </p>

          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            {areas.map((a) => (
              <div key={a} className="flex items-center gap-2 text-sm text-ink-950/70">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-600/60" />
                <span>{a}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-6">
          <Card className="overflow-hidden">
            <div className="relative aspect-[16/10]">
              <Image
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1600&q=80"
                alt="Map"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
