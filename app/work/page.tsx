import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { PageHeader } from "@/components/PageHeader";
import { PortfolioCard } from "@/components/PortfolioCard";
import { portfolioItems } from "@/lib/data/portfolio";

export const metadata: Metadata = {
  title: "Work | Noxiqo",
  description:
    "Explore Noxiqo's sample digital solutions, website concepts, e-commerce concepts, branding systems, landing pages, and automation workflows.",
  openGraph: {
    title: "Work | Noxiqo",
    description:
      "Explore Noxiqo sample digital solutions, website concepts, e-commerce concepts, branding systems, landing pages, and automation workflows.",
    url: "/work"
  }
};

const categories = [
  "Website Development",
  "E-commerce",
  "Branding",
  "Automation",
  "Digital Marketing",
  "Landing Pages"
];

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Work / Portfolio"
        title="Sample digital concepts shaped for premium brands"
        copy="These concepts show the type of digital experiences Noxiqo can design and build. They are presented as selected sample work and demo directions, not client case study claims."
      />
      <section className="section pt-0">
        <div className="container">
          <div className="mb-10 flex flex-wrap gap-3">
            {categories.map((category) => (
              <span
                key={category}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-slate-200"
              >
                {category}
              </span>
            ))}
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {portfolioItems.map((item, index) => (
              <PortfolioCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>
      <CTASection title="Talk to Noxiqo" />
    </>
  );
}
