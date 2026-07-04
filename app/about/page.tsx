import type { Metadata } from "next";
import { Check, Compass, Gem, Globe2, Target } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { FoundersSection } from "@/components/FoundersSection";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About Noxiqo | Future-Ready Digital Solutions Agency",
  description:
    "Learn about Noxiqo, a premium tech and digital solutions agency helping businesses build scalable websites, brands, marketing systems, and automation workflows.",
  openGraph: {
    title: "About Noxiqo | Future-Ready Digital Solutions Agency",
    description:
      "Learn about Noxiqo, a premium tech and digital solutions agency for scalable websites, brands, marketing systems, and automation workflows.",
    url: "/about"
  }
};

const approach = [
  "Strategy before design",
  "Clean and premium UI",
  "Conversion-focused structure",
  "Mobile-first experience",
  "Scalable technology",
  "Long-term digital growth mindset"
];

const differences = [
  "Premium design direction",
  "Business-first thinking",
  "Clean and scalable development",
  "Growth-focused website structure",
  "Automation mindset",
  "Remote-friendly global process",
  "Honest communication",
  "No fake promises"
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Noxiqo"
        title="We Build Future-Ready Digital Systems for Modern Businesses"
        copy="Noxiqo is a premium tech and digital solutions agency focused on helping businesses create a strong, trusted, and scalable online presence. We combine clean design, modern development, growth strategy, and smart automation to help brands move faster in the digital world."
      />

      <section className="section pt-0">
        <div className="container grid gap-6 lg:grid-cols-3">
          <article className="glass p-6 lg:col-span-1">
            <Target className="mb-5 h-7 w-7 text-cyan" />
            <h2 className="text-2xl font-black text-white">Our Mission</h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Our mission is to help businesses build digital experiences that are not only
              beautiful, but also functional, scalable, and growth-focused.
            </p>
          </article>
          <article className="glass p-6 lg:col-span-2">
            <Compass className="mb-5 h-7 w-7 text-cyan" />
            <h2 className="text-2xl font-black text-white">Our Approach</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {approach.map((item) => (
                <div key={item} className="flex gap-3 text-sm font-semibold text-slate-200">
                  <Check className="h-5 w-5 shrink-0 text-mint" />
                  {item}
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
          <SectionHeading
            eyebrow="Different by design"
            title="What Makes Us Different"
            copy="Noxiqo keeps the process sharp, honest, and focused on the digital assets a business actually needs to look credible and grow online."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {differences.map((item) => (
              <article key={item} className="glass p-5">
                <Gem className="mb-4 h-5 w-5 text-cyan" />
                <h3 className="text-base font-bold text-white">{item}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="glass grid gap-8 p-6 lg:grid-cols-[auto_1fr] lg:items-center lg:p-8">
            <div className="grid h-16 w-16 place-items-center rounded-lg border border-cyan/25 bg-cyan/10 text-cyan">
              <Globe2 className="h-8 w-8" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white">Who We Work With</h2>
              <p className="mt-4 text-base leading-8 text-slate-300">
                Noxiqo works with startups, service businesses, e-commerce brands, local
                businesses, consultants, personal brands, and growth-focused companies that want
                to look professional and scale online.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FoundersSection />
      <CTASection title="Build Your Digital Presence" />
    </>
  );
}
