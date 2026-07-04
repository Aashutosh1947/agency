"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { clsx } from "clsx";
import { navigation } from "@/lib/data/navigation";
import { Logo } from "@/components/Logo";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/72 backdrop-blur-xl">
      <nav className="container flex h-20 items-center justify-between" aria-label="Main navigation">
        <Logo />
        <div className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "rounded-lg px-4 py-2 text-sm font-semibold transition hover:bg-white/[0.06] hover:text-white",
                pathname === item.href ? "text-cyan" : "text-slate-300"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center rounded-lg bg-nox-gradient px-5 py-3 text-sm font-bold text-ink shadow-glow transition hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-cyan focus:ring-offset-2 focus:ring-offset-ink"
          >
            Start Your Project
          </Link>
        </div>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      <div
        className={clsx(
          "grid overflow-hidden border-t border-white/10 bg-ink/95 transition-[grid-template-rows] duration-300 lg:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="min-h-0">
          <div className="container flex flex-col gap-2 py-4">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={clsx(
                  "rounded-lg px-4 py-3 text-base font-semibold transition hover:bg-white/[0.06]",
                  pathname === item.href ? "text-cyan" : "text-slate-200"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex min-h-11 items-center justify-center rounded-lg bg-nox-gradient px-5 py-3 text-sm font-bold text-ink shadow-glow"
            >
              Start Your Project
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
