import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  href?: string;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
};

function cx(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

export function Button({
  href,
  variant = "primary",
  children,
  className,
  type = "button",
  onClick
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-paper-50";

  const styles: Record<ButtonVariant, string> = {
    primary: "bg-brand-600 text-white shadow-soft hover:bg-brand-700",
    secondary:
      "border border-ink-950/15 bg-paper-50 text-ink-950 shadow-soft hover:bg-paper-100",
    ghost: "bg-transparent text-ink-950 hover:bg-ink-950/5"
  };

  const cls = cx(base, styles[variant], className);

  if (href) {
    return (
      <Link className={cls} href={href}>
        {children}
      </Link>
    );
  }

  return (
    <button className={cls} type={type} onClick={onClick}>
      {children}
    </button>
  );
}
