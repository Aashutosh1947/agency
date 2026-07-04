"use client";

import Link from "next/link";
import { clsx } from "clsx";

type LogoProps = {
  className?: string;
  markOnly?: boolean;
};

export function Logo({ className, markOnly = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={clsx("group inline-flex items-center gap-3 text-white", className)}
      aria-label="Noxiqo home"
    >
      <span className="grid h-9 w-9 place-items-center rounded-lg border border-cyan/35 bg-white/[0.05] text-base font-black shadow-glow">
        <span className="bg-nox-gradient bg-clip-text text-transparent">N</span>
      </span>
      {!markOnly && (
        <span className="text-xl font-black tracking-normal">
          No<span className="bg-nox-gradient bg-clip-text text-transparent">x</span>iqo
        </span>
      )}
    </Link>
  );
}
