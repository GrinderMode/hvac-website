export function PartnerLogos() {
  const items = [
    "Trusted local partners",
    "Factory-trained techs",
    "Quality parts",
    "Licensed & insured",
    "Financing available"
  ];

  return (
    <section className="bg-paper-50 py-10">
      <div className="container">
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-5">
          {items.map((x) => (
            <div
              key={x}
              className="flex items-center justify-center rounded-2xl border border-ink-950/10 bg-paper-50 px-4 py-4 text-center text-xs font-semibold text-ink-950/80"
            >
              {x}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
