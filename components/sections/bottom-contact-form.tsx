import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function BottomContactForm() {
  return (
    <section className="bg-paper-50 py-16 md:py-20 text-ink-950">
      <div className="container grid gap-8 md:grid-cols-12 md:items-center">
        <div className="md:col-span-7">
          <div className="inline-flex rounded-full border border-ink-950/10 bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
            Book an appointment
          </div>
          <h2 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">
            Get comfortable again—starting today.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-950/70">
            Tell us what you need and we’ll follow up with the next available options.
            For urgent issues, calling is the fastest route.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-ink-950/10 bg-paper-50 p-5">
              <div className="text-sm font-semibold">Phone</div>
              <div className="mt-2 text-sm text-ink-950/70">(000) 000-0000</div>
            </div>
            <div className="rounded-2xl border border-ink-950/10 bg-paper-50 p-5">
              <div className="text-sm font-semibold">Email</div>
              <div className="mt-2 text-sm text-ink-950/70">info@example.com</div>
            </div>
          </div>
        </div>

        <div className="md:col-span-5">
          <Card className="p-6">
            <div className="text-sm font-semibold text-ink-950">Request service</div>
            <form className="mt-5 grid gap-3">
              <input
                className="h-11 rounded-xl border border-ink-950/15 bg-paper-50 px-3 text-sm outline-none focus:ring-2 focus:ring-brand-600"
                placeholder="Full name"
                name="name"
              />
              <input
                className="h-11 rounded-xl border border-ink-950/15 bg-paper-50 px-3 text-sm outline-none focus:ring-2 focus:ring-brand-600"
                placeholder="Phone"
                name="phone"
              />
              <select
                className="h-11 rounded-xl border border-ink-950/15 bg-paper-50 px-3 text-sm outline-none focus:ring-2 focus:ring-brand-600"
                name="service"
                defaultValue=""
              >
                <option value="" disabled>
                  Select a service
                </option>
                <option value="air-conditioning">Air Conditioning</option>
                <option value="heating">Heating</option>
                <option value="indoor-air-quality">Indoor Air Quality</option>
                <option value="water-heaters">Water Heaters</option>
                <option value="maintenance-plan">Maintenance Plan</option>
              </select>
              <textarea
                className="min-h-[110px] rounded-xl border border-ink-950/15 bg-paper-50 px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-600"
                placeholder="Message"
                name="message"
              />
              <Button type="submit" variant="primary" className="h-11 rounded-full">
                Send request
              </Button>

              <div className="text-xs text-ink-950/70">
                By submitting, you agree to be contacted about your request.
              </div>
            </form>

            <div className="mt-6 overflow-hidden rounded-2xl">
              <div className="relative aspect-[16/9]">
                <Image
                  src="https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=1600&q=80"
                  alt=""
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
