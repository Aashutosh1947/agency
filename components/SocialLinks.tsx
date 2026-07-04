import { socialLinks } from "@/lib/data/socialLinks";
import { clsx } from "clsx";

type SocialLinksProps = {
  compact?: boolean;
};

export function SocialLinks({ compact = false }: SocialLinksProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {socialLinks.map(({ label, href, ariaLabel, Icon }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          className={clsx(
            "inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 transition duration-300 hover:-translate-y-0.5 hover:border-cyan/45 hover:text-white hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-cyan focus:ring-offset-2 focus:ring-offset-ink",
            compact ? "h-10 w-10" : "h-11 gap-2 px-4"
          )}
        >
          <Icon className="h-4 w-4" />
          {!compact && <span className="text-sm font-medium">{label}</span>}
        </a>
      ))}
    </div>
  );
}
