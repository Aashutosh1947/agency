import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { portfolioItems } from "@/lib/data/portfolio";

type PortfolioItem = (typeof portfolioItems)[number];

export function PortfolioCard({ item, index }: { item: PortfolioItem; index: number }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] shadow-card backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-cyan/45 hover:shadow-glow">
      <div className="relative h-48 overflow-hidden bg-panel">
        <div className="absolute inset-0 bg-grid-fade bg-[length:28px_28px] opacity-50" />
        <div className="absolute inset-5 rounded-lg border border-white/10 bg-white/[0.04]" />
        <div className="absolute bottom-8 left-8 right-8 space-y-3">
          <div className="h-3 w-2/3 rounded-full bg-cyan/50" />
          <div className="h-3 w-4/5 rounded-full bg-white/18" />
          <div className="h-3 w-1/2 rounded-full bg-mint/40" />
        </div>
        <div className="absolute right-6 top-6 rounded-lg border border-cyan/25 bg-cyan/10 px-3 py-2 text-xs font-bold text-cyan">
          0{index + 1}
        </div>
      </div>
      <div className="p-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan">{item.category}</p>
        <h3 className="mt-3 text-xl font-bold text-white">{item.title}</h3>
        <p className="mt-4 text-sm leading-7 text-slate-300">{item.description}</p>
        <Link
          href="/work"
          className="mt-6 inline-flex items-center text-sm font-semibold text-cyan transition hover:text-white"
        >
          View Project
          <ArrowUpRight className="ml-1 h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
