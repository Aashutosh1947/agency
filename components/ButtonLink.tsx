import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { clsx } from "clsx";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={clsx(
        "group inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition duration-300 focus:outline-none focus:ring-2 focus:ring-cyan focus:ring-offset-2 focus:ring-offset-ink",
        variant === "primary"
          ? "bg-nox-gradient text-ink shadow-glow hover:-translate-y-0.5"
          : "border border-white/15 bg-white/[0.04] text-white hover:border-cyan/50 hover:bg-white/[0.08]",
        className
      )}
    >
      <span>{children}</span>
      <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}
