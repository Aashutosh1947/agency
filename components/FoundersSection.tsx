import { founders } from "@/lib/data/founders";
import { FounderCard } from "@/components/FounderCard";
import { SectionHeading } from "@/components/SectionHeading";

type FoundersSectionProps = {
  preview?: boolean;
};

export function FoundersSection({ preview = false }: FoundersSectionProps) {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Leadership"
          title={preview ? "Led by a Vision-Driven Founding Team" : "Meet the Founders Behind Noxiqo"}
          copy={
            preview
              ? "Behind Noxiqo is a focused team building digital solutions with strategy, creativity, and modern technology."
              : "Noxiqo is led by a focused founding team with a shared vision to build premium digital solutions for modern businesses. The team combines strategy, design, technology, marketing, and automation thinking to help brands create a stronger digital presence."
          }
          align="center"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {founders.map((founder) => (
            <FounderCard key={founder.name} {...founder} />
          ))}
        </div>
      </div>
    </section>
  );
}
