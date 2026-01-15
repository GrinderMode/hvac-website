import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { services } from "@/lib/services";

export default function ServicesPage() {
  return (
    <div>
      <section className="bg-brand-600 text-white">
        <div className="container py-12 md:py-16">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-extrabold tracking-[0.12em]">
                CLEAR OPTIONS. FAST SCHEDULING.
              </div>
              <h2 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">
                Choose the service you need.
                <br />
                We’ll handle the rest.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80">
                Pick a category below, see what’s included, then book online or call. You’ll get a clear plan before any work starts.
              </p>
            </div>

            <div className="md:col-span-4">
              <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
                <Button
                  href="/contact"
                  variant="primary"
                  className="h-11 rounded-full bg-white text-brand-700 shadow-soft hover:bg-white/90"
                >
                  Book now
                </Button>
                <Button
                  href="tel:0000000000"
                  variant="secondary"
                  className="h-11 rounded-full border border-white/25 bg-transparent text-white hover:bg-white/10"
                >
                  Call (000) 000-0000
                </Button>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-white/15 bg-white/10 p-4">
                <div>
                  <div className="text-[10px] font-semibold tracking-[0.18em] text-white/70">RESPONSE</div>
                  <div className="mt-1 text-xs font-semibold">Same-day</div>
                </div>
                <div>
                  <div className="text-[10px] font-semibold tracking-[0.18em] text-white/70">PRICING</div>
                  <div className="mt-1 text-xs font-semibold">Upfront</div>
                </div>
                <div>
                  <div className="text-[10px] font-semibold tracking-[0.18em] text-white/70">CARE</div>
                  <div className="mt-1 text-xs font-semibold">Respectful</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper-50 py-12">
        <div className="container">
          <div className="grid gap-8">
            <div>
              <div className="grid gap-6">
                {services.map((service) => (
                  <Card key={service.slug} className="p-6 transition hover:-translate-y-0.5 hover:shadow-soft">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-xl font-black tracking-tight text-ink-950">
                          {service.name}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-ink-950/70">
                          {service.short}
                        </p>
                      </div>
                    </div>

                    <ul className="mt-5 grid gap-2 text-sm text-ink-950/80 sm:grid-cols-2">
                      {service.bullets.map((b) => (
                        <li key={b} className="flex gap-2">
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-600/60" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <Button href={`/services/${service.slug}`} variant="secondary" className="h-11 rounded-full px-6">
                        View details
                      </Button>
                      <Button href={`/contact?service=${service.slug}`} variant="primary" className="h-11 rounded-full px-6">
                        Book this service
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
