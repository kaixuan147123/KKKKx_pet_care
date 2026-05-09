import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function ButtonLink({ href, children, variant = "secondary" }: ButtonLinkProps) {
  const styles =
    variant === "primary"
      ? "bg-coral text-white shadow-button hover:bg-coral-dark hover:shadow-[0_16px_28px_rgba(255,123,114,0.3)]"
      : "bg-white text-ink shadow-[inset_0_0_0_1px_var(--line)] hover:shadow-[inset_0_0_0_1px_rgba(37,50,56,0.22),0_12px_26px_rgba(37,50,56,0.12)]";

  return (
    <a
      href={href}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-[18px] font-extrabold transition hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-mint/25 ${styles}`}
    >
      {children}
    </a>
  );
}
