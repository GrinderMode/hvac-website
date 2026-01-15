type PageHeaderProps = {
  title: string;
  subtitle?: string;
};

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <section className="border-b border-ink-950/10 bg-paper-50">
      <div className="container pb-12 pt-20">
        <h1 className="text-3xl font-black tracking-tight text-ink-950 md:text-4xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-950/70">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}
