import { Facebook, Instagram, Linkedin } from "lucide-react";
import { site, type SocialNetwork } from "@/data/site";

const icons: Record<SocialNetwork, typeof Instagram> = {
  Instagram,
  Facebook,
  LinkedIn: Linkedin,
};

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {site.socials.map(({ label, href }) => {
        const Icon = icons[label];
        return (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} de IISE UNSA (se abre en una pestaña nueva)`}
              title={label}
              className="fx-shine flex h-11 w-11 items-center justify-center rounded-full bg-brand-mid text-white transition hover:-translate-y-1 hover:shadow-[0_0_24px_#d45cff] focus-visible:shadow-[0_0_24px_#d45cff]"
            >
              <Icon className="h-5 w-5" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
