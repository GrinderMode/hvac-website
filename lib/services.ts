export type ServiceSlug = "air-conditioning" | "heating" | "indoor-air-quality" | "water-heaters";

export type Service = {
  slug: ServiceSlug;
  name: string;
  short: string;
  bullets: string[];
};

export const services: Service[] = [
  {
    slug: "air-conditioning",
    name: "Air Conditioning",
    short: "Diagnostics, repair, and replacement for efficient cooling.",
    bullets: [
      "No-cool troubleshooting",
      "New system estimates",
      "Seasonal tune-ups"
    ]
  },
  {
    slug: "heating",
    name: "Heating",
    short: "Reliable heat when it matters most—service and installs.",
    bullets: ["No-heat calls", "Heat pump support", "System replacement planning"]
  },
  {
    slug: "indoor-air-quality",
    name: "Indoor Air Quality",
    short: "Cleaner air solutions for comfort-focused homes.",
    bullets: ["Filtration options", "Humidity balancing", "Air cleaning add-ons"]
  },
  {
    slug: "water-heaters",
    name: "Water Heaters",
    short: "Hot water solutions for everyday use—repair and install.",
    bullets: ["Capacity sizing", "Replacement quotes", "Efficiency upgrades"]
  }
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
