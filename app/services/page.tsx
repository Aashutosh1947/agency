import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CTASection } from "@/components/CTASection";
import { PageHeader } from "@/components/PageHeader";
import { services } from "@/lib/data/services";

export const metadata: Metadata = {
  title: "Services | Noxiqo",
  description:
    "Explore Noxiqo's website development, e-commerce, digital marketing, social media management, branding, and business automation services.",
  openGraph: {
    title: "Services | Noxiqo",
    description:
      "Explore Noxiqo's premium website development, e-commerce, digital marketing, social media management, branding, and automation services.",
    url: "/services"
  }
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Premium digital solutions for every stage of online growth"
        copy="Noxiqo connects strategy, design, development, marketing, branding, and automation into clean systems for modern businesses."
      />
      <section className="section pt-0">
        <div className="container space-y-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="grid gap-8 rounded-lg border border-white/10 bg-white/[0.045] p-6 shadow-card backdrop-blur lg:grid-cols-[.8fr_1.2fr] lg:p-8"
              >
                <div>
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-cyan/20 bg-cyan/10 text-cyan">
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan">
                    Service 0{index + 1}
                  </p>
                  <h2 className="mt-3 text-3xl font-black text-white">{service.title}</h2>
                  <p className="mt-5 text-base leading-8 text-slate-300">{service.description}</p>
                  <ButtonLink href="/contact" className="mt-7">
                    Get Free Consultation
                  </ButtonLink>
                </div>
                <div className="grid gap-6 xl:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white">
                      Sub-services
                    </h3>
                    <div className="mt-4 grid gap-3">
                      {service.subServices.map((item) => (
                        <div key={item} className="flex gap-3 text-sm leading-6 text-slate-300">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white">
                      Best for
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {service.bestFor.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <CTASection title="Let's Build Something Powerful" />
    </>
  );
}
