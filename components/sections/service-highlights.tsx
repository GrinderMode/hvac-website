import Link from "next/link";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/services";

export function ServiceHighlights() {
  const top = services.slice(0, 4);
  const media: Record<string, string> = {
    "air-conditioning":
      "air-conditioner-mounted-white-wall.jpg",
    heating:
      "close-up-heat-pump-outside-home (1).jpg",
    "indoor-air-quality":
      "close-up-heat-pump-outside-home.jpg",
    "water-heaters":
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80"
  };

  const icons: Record<string, JSX.Element> = {
    "air-conditioning": (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4" />
        <path d="M12 18v4" />
        <path d="M2 12h4" />
        <path d="M18 12h4" />
        <path d="M4.6 4.6l2.8 2.8" />
        <path d="M16.6 16.6l2.8 2.8" />
        <path d="M19.4 4.6l-2.8 2.8" />
        <path d="M7.4 16.6l-2.8 2.8" />
      </svg>
    ),
    heating: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 3v18" />
        <path d="M11 3v18" />
        <path d="M15 3v18" />
        <path d="M5 6h14" />
        <path d="M5 18h14" />
        <path d="M19 10c1.5 1.4 1.5 2.6 0 4" />
        <path d="M21 9c2.2 2.2 2.2 3.8 0 6" />
      </svg>
    ),
    "indoor-air-quality": (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2c-4.2 2.2-7 6-7 10.2C5 17.6 8.6 21 13 21c5.4 0 8-4.9 8-10.2C21 6.6 16.9 3.5 12 2Z" />
        <path d="M8.5 13c2.2-1.8 5.4-1.8 7.6 0" />
        <path d="M10 16c1.2-1 2.8-1 4 0" />
      </svg>
    ),
    "water-heaters": (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9h16" />
        <path d="M6 9v-2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" />
        <path d="M12 9v3" />
        <path d="M9 14h6" />
        <path d="M8 18s.5-1 1.5-1 1.5 1 1.5 1-.5 1-1.5 1S8 18 8 18Z" />
        <path d="M14 18s.5-1 1.5-1 1.5 1 1.5 1-.5 1-1.5 1S14 18 14 18Z" />
      </svg>
    )
  };

  return (
    <section className="relative overflow-hidden bg-paper-50">
      <div className="container relative pt-14 md:pt-16 pb-0">
        <div className="flex items-center justify-center">
          <Link href="/services" className="text-xs font-semibold tracking-[0.18em] text-brand-700 hover:text-brand-800">
            Explore Our Services →
          </Link>
        </div>

        <div className="relative z-20 mt-10 grid gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-8 -mb-12 md:-mb-16">
          {top.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="group">
              <Card className="relative overflow-hidden rounded-3xl border border-ink-950/10 bg-white shadow-none transition hover:-translate-y-1 hover:shadow-soft">
                <div className="relative h-28 sm:h-32">
                  <Image
                    src={media[s.slug] ?? "https://images.unsplash.com/photo-1581092334709-1e7a0a2b5d63?auto=format&fit=crop&w=1200&q=80"}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.0)_55%,rgba(0,0,0,0.18)_100%)]" />

                  <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 120" className="h-12 w-full" preserveAspectRatio="none">
                      <path fill="currentColor" className="text-brand-600" d="M0,72 C140,44 260,86 420,80 C560,74 650,52 760,70 C900,92 980,114 1100,92 C1220,70 1330,56 1440,62 L1440,120 L0,120 Z" />
                    </svg>
                  </div>
                </div>

                <div className="relative px-6 pb-7 pt-12 text-center">
                  <div className="absolute -top-8 left-1/2 z-10 -translate-x-1/2">
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white text-brand-600 shadow-soft ring-4 ring-brand-600">
                      {icons[s.slug] ?? (
                        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 2v20" />
                          <path d="M2 12h20" />
                        </svg>
                      )}
                    </div>
                  </div>

                  <div className="text-base font-black tracking-tight text-ink-950">{s.name}</div>
                  <p className="mx-auto mt-2 max-w-[36ch] text-sm leading-relaxed text-ink-950/70">{s.short}</p>
                  <div className="mt-4 text-sm font-semibold text-brand-700 group-hover:text-brand-800">
                    Learn more →
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <div className="relative">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1581091215367-59ab6d1c6fdd?auto=format&fit=crop&w=2400&q=80"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-brand-700" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.14),transparent_55%)]" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-brand-700/0 to-brand-600" />
        </div>

        <div className="absolute left-0 right-0 -top-1">
          <svg viewBox="0 0 1440 160" className="h-20 w-full text-paper-50" preserveAspectRatio="none">
            <path fill="currentColor" d="M0,64 C120,96 240,112 360,96 C480,80 600,32 720,32 C840,32 960,80 1080,96 C1200,112 1320,96 1440,64 L1440,0 L0,0 Z" />
          </svg>
        </div>

        <div className="container relative pt-24 pb-16 md:pt-28 md:pb-20">
          <div className="grid gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-6">
              <div className="text-xs font-extrabold tracking-[0.18em] text-white/80">
                OUR PROCESS
              </div>
              <h3 className="mt-3 text-3xl font-black tracking-tight text-white md:text-5xl">
                HVAC Services Made Simple
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80">
                Tell us what’s happening, we confirm the details, then you get clear options before any work starts.
              </p>

              <div className="mt-7">
                <Button href="/contact" variant="primary">
                  Start the process
                </Button>
              </div>
            </div>

            <div className="md:col-span-6">
              <div className="grid gap-4">
                {[
                  {
                    step: "STEP 1",
                    title: "Schedule an inspection",
                    body: "Reach out online or by phone to lock in your best time.",
                    icon: (
                      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M8 2v3" />
                        <path d="M16 2v3" />
                        <path d="M3 7h18" />
                        <path d="M5 5h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
                        <path d="M7 11h4" />
                        <path d="M7 15h3" />
                      </svg>
                    )
                  },
                  {
                    step: "STEP 2",
                    title: "Explore easy service",
                    body: "We diagnose, explain options, and confirm pricing before work begins.",
                    icon: (
                      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
                        <path d="M7 7H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h1" />
                        <path d="M10.5 12l1.5 1.5 3-3" />
                        <path d="M10.5 16h6" />
                      </svg>
                    )
                  },
                  {
                    step: "STEP 3",
                    title: "Enjoy comfort",
                    body: "Clean finish, walkthrough, and the confidence it’s done right.",
                    icon: (
                      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2l7 4v6c0 5-3 9-7 10-4-1-7-5-7-10V6l7-4Z" />
                        <path d="M9.5 12.5l1.8 1.8 3.2-3.6" />
                      </svg>
                    )
                  }
                ].map((x) => (
                  <div key={x.step} className="flex gap-4 rounded-2xl border border-white/15 bg-white/10 p-5">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-700 shadow-soft">
                      {x.icon}
                    </div>
                    <div>
                      <div className="text-[10px] font-extrabold tracking-[0.18em] text-white/70">{x.step}</div>
                      <div className="mt-1 text-sm font-black text-white">{x.title}</div>
                      <div className="mt-1 text-xs leading-relaxed text-white/80">{x.body}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
