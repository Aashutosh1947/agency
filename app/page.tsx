import { Check, Layers3, Rocket, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { FoundersSection } from "@/components/FoundersSection";
import { PortfolioCard } from "@/components/PortfolioCard";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { industries } from "@/lib/data/industries";
import { portfolioItems } from "@/lib/data/portfolio";
import { processSteps, services, whyChooseNoxiqo } from "@/lib/data/services";

const trustBadges = ["Web Development", "E-commerce", "Digital Marketing", "Automation", "Branding"];

const values = [
  {
    title: "Future-ready design",
    description: "Premium interfaces built to feel modern, sharp, and credible across every screen.",
    Icon: Sparkles
  },
  {
    title: "Business-focused strategy",
    description: "Every page, section, and interaction is planned around clarity and customer action.",
    Icon: ShieldCheck
  },
  {
    title: "Scalable digital systems",
    description: "Websites, stores, marketing, and workflows designed to support long-term growth.",
    Icon: Layers3
  }
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:min-h-screen lg:pb-20">
        <div className="container grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div className="animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-lg border border-cyan/20 bg-cyan/10 px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan">
              <Zap className="h-4 w-4" />
              Future-ready agency
            </div>
            <h1 className="max-w-5xl text-4xl font-black tracking-normal text-white sm:text-6xl lg:text-7xl">
              Premium Digital Solutions for Modern Businesses
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Noxiqo builds modern websites, high-converting e-commerce stores, growth-focused
              marketing systems, premium brand identities, and smart automation solutions for
              businesses ready to scale online.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Start Your Project</ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                Explore Services
              </ButtonLink>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {trustBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-200"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-up lg:pl-8">
            <div className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] p-4 shadow-card backdrop-blur">
              <div className="absolute inset-0 bg-grid-fade bg-[length:34px_34px] opacity-25" />
              <div className="relative rounded-lg border border-cyan/20 bg-black/30 p-4">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan">
                      Noxiqo system
                    </p>
                    <h2 className="mt-2 text-xl font-black text-white">Digital Growth Console</h2>
                  </div>
                  <Rocket className="h-7 w-7 text-mint" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {["Website", "Store", "Brand", "Automation"].map((item, index) => (
                    <div
                      key={item}
                      className="rounded-lg border border-white/10 bg-white/[0.05] p-4"
                      style={{ animationDelay: `${index * 120}ms` }}
                    >
                      <div className="mb-4 h-2 w-16 rounded-full bg-cyan/60" />
                      <p className="text-sm font-bold text-white">{item}</p>
                      <p className="mt-2 text-xs leading-5 text-slate-400">
                        Strategy, design, build, optimize.
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-lg border border-cyan/20 bg-cyan/10 p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-2 flex-1 rounded-full bg-white/10">
                      <div className="h-2 w-3/4 rounded-full bg-nox-gradient" />
                    </div>
                    <span className="text-xs font-bold text-cyan">Scale-ready</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Services"
            title="Digital systems built for presence, sales, and scale"
            copy="Choose the core solution your business needs now, then expand into a connected digital ecosystem as you grow."
            align="center"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow="About Noxiqo"
            title="Built for Brands That Want to Move Faster"
            copy="Noxiqo is a futuristic tech and digital solutions agency helping startups, brands, and businesses create a powerful digital presence. We combine strategy, design, development, marketing, and automation to build digital systems that look premium, perform smoothly, and support real business growth."
          />
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {values.map(({ title, description, Icon }) => (
              <article key={title} className="glass p-5">
                <Icon className="mb-4 h-6 w-6 text-cyan" />
                <h3 className="text-lg font-bold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FoundersSection preview />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Why Noxiqo"
            title="We build digital systems, not just isolated pages"
            copy="We don't just build websites. We build digital systems that help businesses look professional, attract customers, and grow online."
            align="center"
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseNoxiqo.map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-4">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-mint" />
                <span className="text-sm font-semibold text-slate-200">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Process"
            title="A clear path from idea to launch"
            copy="Noxiqo keeps projects structured with strategy, design, development, testing, and support working together."
            align="center"
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <article key={step.title} className="glass p-5">
                <span className="text-xs font-bold text-cyan">Step {index + 1}</span>
                <h3 className="mt-4 text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Industries"
            title="Built for modern businesses across markets"
            copy="Noxiqo supports teams and founders who need a premium digital presence with a remote-friendly global process."
            align="center"
          />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {industries.map((industry) => (
              <span key={industry} className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-slate-200">
                {industry}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Sample Work"
              title="Premium concepts for real digital needs"
              copy="Explore sample digital solutions and concept directions. These are presented as demo projects, not client claims."
            />
            <ButtonLink href="/work" variant="secondary" className="self-start lg:self-auto">
              Explore Work
            </ButtonLink>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {portfolioItems.slice(0, 6).map((item, index) => (
              <PortfolioCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="FAQ"
            title="Clear answers before you start"
            copy="A quick look at the digital services, project types, and global collaboration process Noxiqo supports."
            align="center"
          />
          <FAQAccordion />
        </div>
      </section>

      <CTASection />
    </>
  );
}
