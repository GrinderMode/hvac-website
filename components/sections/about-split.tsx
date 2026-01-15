import Image from "next/image";
import { Button } from "@/components/ui/button";

export function AboutSplit() {
  return (
    <section className="bg-brand-600 py-16 md:py-20 text-white">
      <div className="container grid gap-8 md:grid-cols-12 md:items-center">
        <div className="md:col-span-6">
          <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
            Local, licensed, and responsive
          </div>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-white md:text-4xl">
            We handle the tough stuff so your home stays comfortable.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80">
            When your system is acting up, you don’t need guesswork—you need clear options.
            Our technicians start with a thorough check, explain what we find in plain language,
            and help you choose the right fix for your budget and timeline.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href="/about" variant="secondary">
              Meet the team
            </Button>
            <Button href="/contact" variant="primary">
              Schedule an appointment
            </Button>
          </div>
        </div>

        <div className="md:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/10 shadow-none">
            <div className="relative aspect-[16/11]">
              <Image
                src="close-up-heat-pump-outside-home.jpg"
                alt="Technician working in a home"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
                priority
              />
            </div>
            <div className="grid gap-3 p-5 sm:grid-cols-3">
              {["Fast scheduling", "Upfront pricing", "Respectful cleanup"].map((x) => (
                <div key={x} className="rounded-xl bg-white/10 px-3 py-3 text-xs font-semibold text-white/80">
                  {x}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
