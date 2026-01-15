import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";

export default function ContactPage({
  searchParams
}: {
  searchParams?: { service?: string };
}) {
  const service = searchParams?.service ?? "";

  return (
    <div>
      <PageHeader
        title="Contact"
        subtitle="Replace with your preferred booking method and typical response time."
      />

      <section className="bg-paper-50 py-12">
        <div className="container grid gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <Card className="p-6">
              <div className="text-sm font-semibold text-ink-950">Request service</div>
              <p className="mt-2 text-sm text-ink-950/70">
                This is placeholder form UI only. Wire it to your backend/form provider
                later.
              </p>

              <form className="mt-6 grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    className="h-11 rounded-xl border border-ink-950/15 bg-paper-50 px-3 text-sm outline-none focus:ring-2 focus:ring-brand-600"
                    placeholder="Full name"
                    name="name"
                  />
                  <input
                    className="h-11 rounded-xl border border-ink-950/15 bg-paper-50 px-3 text-sm outline-none focus:ring-2 focus:ring-brand-600"
                    placeholder="Email"
                    name="email"
                    type="email"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    className="h-11 rounded-xl border border-ink-950/15 bg-paper-50 px-3 text-sm outline-none focus:ring-2 focus:ring-brand-600"
                    placeholder="Phone"
                    name="phone"
                  />
                  <input
                    className="h-11 rounded-xl border border-ink-950/15 bg-paper-50 px-3 text-sm outline-none focus:ring-2 focus:ring-brand-600"
                    placeholder="Address"
                    name="address"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    className="h-11 rounded-xl border border-ink-950/15 bg-paper-50 px-3 text-sm outline-none focus:ring-2 focus:ring-brand-600"
                    placeholder="ZIP"
                    name="zip"
                  />
                  <select
                    className="h-11 rounded-xl border border-ink-950/15 bg-paper-50 px-3 text-sm outline-none focus:ring-2 focus:ring-brand-600"
                    name="service"
                    defaultValue={service}
                  >
                    <option value="">Select service</option>
                    <option value="air-conditioning">Air Conditioning</option>
                    <option value="heating">Heating</option>
                    <option value="indoor-air-quality">Indoor Air Quality</option>
                    <option value="water-heaters">Water Heaters</option>
                    <option value="maintenance-plan">Maintenance Plan</option>
                  </select>
                </div>

                <textarea
                  className="min-h-[120px] rounded-xl border border-ink-950/15 bg-paper-50 px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-600"
                  placeholder="Message"
                  name="message"
                />

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-xs text-ink-950/70">
                    Replace with your consent statement / terms.
                  </div>
                  <Button type="submit" variant="primary" className="h-11 rounded-full px-6">
                    Submit request
                  </Button>
                </div>
              </form>
            </Card>
          </div>

          <aside className="md:col-span-5">
            <Card className="p-6">
              <div className="text-sm font-semibold text-ink-950">Contact info</div>
              <div className="mt-4 grid gap-3 text-sm text-ink-950/70">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-ink-950/60">
                    Phone
                  </div>
                  <div>(000) 000-0000</div>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-ink-950/60">
                    Email
                  </div>
                  <div>info@example.com</div>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-ink-950/60">
                    Address
                  </div>
                  <div>Replace with your office address</div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-ink-950/10 bg-brand-50 p-5">
                <div className="text-sm font-semibold text-ink-950">
                  Hours
                </div>
                <div className="mt-2 text-sm text-ink-950/70">
                  Replace with your business hours.
                </div>
              </div>

              <div className="mt-4">
                <Button href="tel:0000000000" variant="secondary" className="h-11 w-full rounded-full">
                  Call now
                </Button>
              </div>
            </Card>
          </aside>
        </div>
      </section>
    </div>
  );
}
