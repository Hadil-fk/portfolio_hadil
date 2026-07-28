import { memo } from "react";
import { Github, Linkedin, Mail, Heart } from "lucide-react";

function FooterImpl() {
  return (
    <footer className="border-t border-border/60 bg-background/60 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row">
        <p className="font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} Hadil Fekih — built with{" "}
          <Heart className="inline text-cyan" size={12} /> using React & TypeScript
        </p>
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/"
            aria-label="GitHub"
            className="rounded-md border border-border bg-surface p-2 text-muted-foreground transition-colors hover:text-cyan"
          >
            <Github size={16} />
          </a>
          <a
            href="https://www.linkedin.com/"
            aria-label="LinkedIn"
            className="rounded-md border border-border bg-surface p-2 text-muted-foreground transition-colors hover:text-cyan"
          >
            <Linkedin size={16} />
          </a>
          <a
            href="mailto:hadil.fekih@example.com"
            aria-label="Email"
            className="rounded-md border border-border bg-surface p-2 text-muted-foreground transition-colors hover:text-cyan"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export const Footer = memo(FooterImpl);
