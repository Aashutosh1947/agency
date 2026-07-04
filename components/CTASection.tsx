import { ButtonLink } from "@/components/ButtonLink";

type CTASectionProps = {
  title?: string;
  copy?: string;
};

export function CTASection({
  title = "Ready to Build Your Digital Growth System?",
  copy = "Whether you need a premium website, an online store, a marketing system, or automation for your business, Noxiqo is ready to help you build smarter and scale faster."
}: CTASectionProps) {
  return (
    <section className="section">
      <div className="container">
        <div className="relative overflow-hidden rounded-lg border border-cyan/20 bg-white/[0.055] p-8 shadow-glow backdrop-blur sm:p-10 lg:p-12">
          <div className="absolute inset-0 bg-grid-fade bg-[length:36px_36px] opacity-20" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan">Start the next move</p>
              <h2 className="mt-4 max-w-3xl text-3xl font-black tracking-normal text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">{copy}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact">Start Your Project</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Contact Us
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
