import { memo, useCallback, useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#expertise", label: "Expertise" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#achievements", label: "Awards" },
  { href: "#personal", label: "Personal Side" },
  { href: "#contact", label: "Contact" },
];

function NavbarImpl() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        raf = 0;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const sectionIds = links.map((link) => link.href.slice(1));
    const observedSections = new Set<HTMLElement>();

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      {
        rootMargin: "-30% 0px -50% 0px",
        threshold: [0.1, 0.35, 0.65],
      },
    );

    const observeAvailableSections = () => {
      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (!section || observedSections.has(section)) return;
        observer.observe(section);
        observedSections.add(section);
      });
    };

    observeAvailableSections();

    const mutationObserver = new MutationObserver(observeAvailableSections);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  const close = useCallback(() => setOpen(false), []);
  const getLinkClass = useCallback(
    (href: string) => {
      const active = activeSection === href.slice(1);
      return (
        "rounded-md px-3 py-2 text-sm transition-colors " +
        (active
          ? "bg-cyan/10 text-cyan"
          : "text-muted-foreground hover:bg-surface hover:text-foreground")
      );
    },
    [activeSection],
  );

  return (
    <header
      className={
        "fixed inset-x-0 top-3 z-50 px-3 transition-all duration-300 " +
        (scrolled ? "translate-y-0" : "")
      }
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-border/70 bg-background/75 px-4 py-2.5 shadow-card backdrop-blur-xl sm:py-3">
        <a href="#home" className="group flex items-center gap-2.5">
          <span className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-cyan/25 bg-surface/80 shadow-[0_0_18px_-8px_var(--cyan-glow)] transition-shadow duration-300 group-hover:shadow-[0_0_24px_-6px_var(--cyan-glow)]">
            <img
              src="/logo2.png"
              alt="Hadil Fekih logo"
              className="h-full w-full object-contain p-1"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-wide text-foreground">
              Hadil<span className="text-cyan"> Fekih</span>
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setActiveSection(l.href.slice(1))}
              className={getLinkClass(l.href)}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden rounded-md border border-cyan/40 bg-cyan/10 px-4 py-2 text-sm font-medium text-cyan transition-colors hover:bg-cyan/20 md:inline-flex"
        >
          Let's talk
        </a>

        <button
          className="inline-flex items-center justify-center rounded-md border border-border bg-surface p-2 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open ? (
        <div className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-border/70 bg-background/95 shadow-card backdrop-blur-xl md:hidden">
          <nav className="flex flex-col px-2 py-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => {
                  setActiveSection(l.href.slice(1));
                  close();
                }}
                className={getLinkClass(l.href) + " py-3"}
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export const Navbar = memo(NavbarImpl);
