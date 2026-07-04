import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SocialLinks } from "@/components/SocialLinks";
import { navigation } from "@/lib/data/navigation";
import { services } from "@/lib/data/services";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20">
      <div className="container grid gap-10 py-14 lg:grid-cols-[1.3fr_.7fr_.9fr_.7fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
            Noxiqo is a premium digital solutions agency building websites, e-commerce stores,
            marketing systems, branding, and automation for modern businesses.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white">Quick Links</h2>
          <ul className="mt-5 space-y-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link className="text-sm text-slate-300 transition hover:text-cyan" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white">Services</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {services.map((service) => (
              <li key={service.title}>
                <Link className="text-sm text-slate-300 transition hover:text-cyan" href="/services">
                  {service.title.replace(" & Creative Design", "")}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white">Social</h2>
          <div className="mt-5">
            <SocialLinks compact />
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6">
        <div className="container text-sm text-slate-400">© 2026 Noxiqo. All rights reserved.</div>
      </div>
    </footer>
  );
}
