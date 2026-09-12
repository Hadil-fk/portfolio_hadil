import { memo } from "react";
import { socialLinks } from "../data/socialLinks";

function FloatingSocialBarImpl() {
  return (
    <aside
      aria-label="Social links"
      className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-2xl border border-border/70 bg-background/80 p-2 shadow-card backdrop-blur-xl sm:bottom-auto sm:left-4 sm:top-1/2 sm:-translate-x-0 sm:-translate-y-1/2 sm:flex-col"
    >
      {socialLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target={link.href.startsWith("http") ? "_blank" : undefined}
          rel={link.href.startsWith("http") ? "noreferrer" : undefined}
          aria-label={link.label}
          title={link.label}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 bg-surface/70 text-muted-foreground transition-colors hover:border-cyan/50 hover:bg-cyan/10 hover:text-cyan focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <link.icon size={18} />
        </a>
      ))}
    </aside>
  );
}

export const FloatingSocialBar = memo(FloatingSocialBarImpl);
