import { memo, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Terminal } from "lucide-react";

const bootLines = [
  "$ initializing portfolio...",
  "$ loading projects... ok",
  "$ loading skills... ok",
  "$ mounting embedded modules... ok",
  "$ system ready ✓",
];

function useTypedBoot() {
  const [lines, setLines] = useState<string[]>([]);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    let i = 0;
    let j = 0;
    let cancelled = false;
    const tick = () => {
      if (cancelled) return;
      if (i >= bootLines.length) return;
      const target = bootLines[i];
      if (j <= target.length) {
        setCurrent(target.slice(0, j));
        j++;
        setTimeout(tick, 22);
      } else {
        setLines((l) => [...l, target]);
        setCurrent("");
        i++;
        j = 0;
        setTimeout(tick, 220);
      }
    };
    const start = setTimeout(tick, 400);
    return () => {
      cancelled = true;
      clearTimeout(start);
    };
  }, []);

  return { lines, current };
}

function HeroImpl() {
  const { lines, current } = useTypedBoot();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24"
    >
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
      <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-cyan/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 top-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface/60 px-3 py-1 font-mono text-xs text-cyan"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" />
            available for opportunities · 2026
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl"
          >
            Hi, I'm <span className="text-gradient">Hadil Fekih</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-4 text-lg text-foreground/90 sm:text-xl"
          >
            Computer Engineering Graduate ·{" "}
            <span className="text-cyan">Specialized in IoT & Embedded Systems</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-4 max-w-xl text-base text-muted-foreground"
          >
            I develop software applications and embedded solutions while exploring
            innovative technologies that bridge code and hardware.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-cyan px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 glow-ring"
            >
              View Projects
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="/cv-hadil-fekih.pdf"
              download
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface-2"
            >
              <Download size={16} /> Download CV
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-transparent px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
            >
              <Mail size={16} /> Contact Me
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass overflow-hidden rounded-2xl"
          style={{ contain: "layout paint" }}
        >
          <div className="flex items-center gap-2 border-b border-border bg-surface/70 px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
            <div className="ml-3 flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <Terminal size={12} /> hadil@lab: ~/portfolio
            </div>
          </div>
          <div className="min-h-[280px] px-5 py-4 font-mono text-sm leading-relaxed">
            {lines.map((l, i) => (
              <div key={i} className="text-foreground/90">
                <span className="text-cyan">{l.split(" ")[0]}</span>{" "}
                {l.substring(l.indexOf(" ") + 1)}
              </div>
            ))}
            {current ? (
              <div className="text-foreground/90">
                <span className="text-cyan">{current.split(" ")[0]}</span>{" "}
                {current.substring(current.indexOf(" ") + 1)}
                <span className="caret" />
              </div>
            ) : (
              <div>
                <span className="text-cyan">$</span> _<span className="caret" />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export const Hero = memo(HeroImpl);
