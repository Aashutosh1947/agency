import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { services } from "@/lib/data/services";

type Service = (typeof services)[number];

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <article className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] p-6 shadow-card backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-cyan/45 hover:bg-white/[0.065] hover:shadow-glow">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/70 to-transparent opacity-0 transition group-hover:opacity-100" />
      <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-cyan/20 bg-cyan/10 text-cyan">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-xl font-bold text-white">{service.title}</h3>
      <p className="mt-4 min-h-24 text-sm leading-7 text-slate-300">{service.shortDescription}</p>
      <Link
        href="/services"
        className="mt-6 inline-flex items-center text-sm font-semibold text-cyan transition hover:text-white"
      >
        Learn More
        <ArrowUpRight className="ml-1 h-4 w-4" />
      </Link>
    </article>
  );
}
