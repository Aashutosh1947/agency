import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { SocialLinks } from "@/components/SocialLinks";

export const metadata: Metadata = {
  title: "Contact Noxiqo | Start Your Digital Project",
  description:
    "Contact Noxiqo to start your website, e-commerce, digital marketing, branding, or business automation project.",
  openGraph: {
    title: "Contact Noxiqo | Start Your Digital Project",
    description:
      "Contact Noxiqo to start your website, e-commerce, digital marketing, branding, or business automation project.",
    url: "/contact"
  }
};

const contactCards = [
  {
    label: "Email",
    value: "hello@noxiqo.com",
    Icon: Mail
  },
  {
    label: "WhatsApp",
    value: "Placeholder",
    Icon: MessageCircle
  },
  {
    label: "Location",
    value: "Remote / Global",
    Icon: MapPin
  }
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Tell us about your project"
        copy="Tell us about your project and we'll help you choose the right digital solution for your business."
      />
      <section className="section pt-0">
        <div className="container grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
          <ContactForm />
          <aside className="space-y-5">
            {contactCards.map(({ label, value, Icon }) => (
              <article key={label} className="glass p-5">
                <Icon className="mb-4 h-6 w-6 text-cyan" />
                <h2 className="text-lg font-bold text-white">{label}</h2>
                <p className="mt-2 text-sm text-slate-300">{value}</p>
              </article>
            ))}
          </aside>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="glass p-6 sm:p-8">
            <SectionHeading
              eyebrow="Social"
              title="Connect With Noxiqo"
              copy="Follow Noxiqo on social media for updates, digital ideas, and brand growth inspiration."
            />
            <div className="mt-8">
              <SocialLinks />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
