import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import iconLogo from "../assets/iconoceiiseweb.svg";
import { site } from "@/data/site";
import { usePointerGlow } from "@/hooks/usePointerGlow";
import { SocialLinks } from "./SocialLinks";
import { ThemeToggle } from "./ThemeToggle";
import { BrandPanel, Waves } from "./BrandPanel";
import logoCeiise from "@/assets/marca/ceiise-blanco.webp";
import logoIise from "@/assets/marca/iise-unsa-blanco.webp";

const navItems = [
  { to: "/", label: "Inicio" },
  { to: "/ediciones", label: "Ediciones" },
  { to: "/sobre", label: "Sobre IISE" },
  { to: "/contacto", label: "Contacto" },
];

const announcementMessages = [
  "CEIISE 2026 culminó con éxito. ¡Gracias por acompañarnos!",
  "CEIISE 2027: próximamente.",
];

export function SiteLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  usePointerGlow();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <div aria-hidden="true" className="aurora" />
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all ${
          scrolled ? "glass-card border-b" : "bg-transparent"
        }`}
      >
        <div className="overflow-hidden border-b border-white/10 gradient-brand">
          <div className="mx-auto max-w-7xl px-6 py-2">
            <div className="flex items-center gap-8 whitespace-nowrap text-sm font-medium text-white/95 animate-marquee">
              {announcementMessages.concat(announcementMessages).map((message, index) => (
                <span key={`${message}-${index}`} className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
                  <span>{message}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg">
              <img src={iconLogo} alt="CEIISE" className="h-8 w-8 rounded-lg object-cover" />
              <span className="gradient-text">CEIISE</span>
            </Link>
          </div>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.to}
                href={item.to}
                aria-current={pathname === item.to ? "page" : undefined}
                className="nav-link px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="/ediciones"
              className="fx-shine hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full gradient-brand text-primary-foreground text-sm font-medium glow hover:scale-105 transition-transform"
            >
              Ver memorias 2026
            </a>
            <button
              className="lg:hidden p-2 rounded-md hover:bg-secondary"
              onClick={() => setOpen(!open)}
              aria-label="Menú"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden glass-card border-t">
            <div className="px-6 py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.to}
                  href={item.to}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 rounded-md text-sm hover:bg-secondary"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/ediciones"
                onClick={() => setOpen(false)}
                className="mt-2 text-center px-4 py-2 rounded-full gradient-brand text-primary-foreground text-sm font-medium"
              >
                Ver memorias 2026
              </a>
            </div>
          </div>
        )}
        <div aria-hidden="true" className="scroll-progress" />
      </header>

      <main className="flex-1 pt-24 md:pt-28">
        <Outlet />
      </main>

      <footer>
        <BrandPanel>
          <Waves side="right" />
          <div className="relative mx-auto max-w-7xl px-6 py-12 grid gap-8 md:grid-cols-3">
            <div>
              <img src={logoCeiise} alt="CEIISE" className="mb-6 w-52" />
              <img src={logoIise} alt="IISE y capítulo estudiantil IISE UNSA" className="w-28" />
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm">Navegación</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {navItems.map((i) => (
                  <li key={i.to}>
                    <a href={i.to} className="hover:text-foreground transition-colors">
                      {i.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm">Contacto</h4>
              <a
                href={`mailto:${site.email}`}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {site.email}
              </a>
              <SocialLinks className="mt-5" />
            </div>
          </div>
          <div className="relative border-t border-white/20 px-6 py-6 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} CEIISE · IISE UNSA. Todos los derechos reservados.
          </div>
        </BrandPanel>
      </footer>
    </div>
  );
}
