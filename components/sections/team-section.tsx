import Image from "next/image";
import { Card } from "@/components/ui/card";

const people = [
  {
    name: "Service Lead",
    role: "Diagnostics & repairs",
    image:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "Install Specialist",
    role: "System replacements",
    image:
      "handsome-young-cheerful-man-with-arms-crossed.jpg"
  },
  {
    name: "Customer Care",
    role: "Scheduling & support",
    image:
      "lifestyle-people-emotions-casual-concept-confident-nice-smiling-asian-woman-cross-arms-chest-confident-ready-help-listening-coworkers-taking-part-conversation.jpg"
  }
];

export function TeamSection() {
  return (
    <section className="bg-paper-50 py-16 md:py-20">
      <div className="container">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-ink-950 md:text-4xl">
            Your locally trusted team
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-950/70">
            You’ll get respectful technicians, clear communication, and work that’s built to last.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {people.map((p) => (
            <Card key={p.role} className="overflow-hidden">
              <div className="relative aspect-[4/3]">
                <Image src={p.image} alt="" fill className="object-cover" />
              </div>
              <div className="p-6">
                <div className="text-sm font-semibold text-ink-950">{p.name}</div>
                <div className="mt-1 text-sm text-ink-950/70">{p.role}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
