import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

function cx(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cx(
        "rounded-2xl border border-ink-950/10 bg-white shadow-none",
        className
      )}
    >
      {children}
    </div>
  );
}
