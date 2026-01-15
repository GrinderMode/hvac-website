"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";

type Item = {
  q: string;
  a: string;
};

export function FaqAccordion() {
  const items = useMemo<Item[]>(
    () => [
      {
        q: "Do you offer same-day service?",
        a: "Often, yes. Same-day availability depends on the call volume and the type of service. Contact us and we’ll confirm the earliest appointment window."
      },
      {
        q: "How do you price repairs?",
        a: "We start with diagnostics and then provide clear options before work begins. You’ll know the cost and scope prior to approving the repair."
      },
      {
        q: "Do you provide estimates for replacement systems?",
        a: "Yes. We’ll assess the home and equipment needs, then provide equipment and installation options with efficiency considerations."
      },
      {
        q: "What’s included in a maintenance plan?",
        a: "Typically: scheduled tune-ups, priority scheduling, and member perks. Visit the Maintenance Plan page for details and coverage."
      }
    ],
    []
  );

  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-paper-50 py-16 md:py-20">
      <div className="container">
        <h2 className="text-3xl font-black tracking-tight text-ink-950 md:text-4xl">
          FAQs
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-950/70">
          Quick answers to common questions. If you don’t see what you need, contact us.
        </p>

        <div className="mt-8 grid gap-3">
          {items.map((item, idx) => {
            const isOpen = open === idx;
            return (
              <button
                key={item.q}
                type="button"
                onClick={() => setOpen(isOpen ? null : idx)}
                className="text-left"
              >
                <Card className="p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="text-sm font-semibold text-ink-950">{item.q}</div>
                    <div className="rounded-full border border-ink-950/10 bg-transparent px-2.5 py-1 text-xs font-semibold text-ink-950/70">
                      {isOpen ? "–" : "+"}
                    </div>
                  </div>
                  {isOpen ? (
                    <p className="mt-3 text-sm leading-relaxed text-ink-950/70">{item.a}</p>
                  ) : null}
                </Card>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
