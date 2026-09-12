import { memo, useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const statusLines = ["DECRYPTING IDENTITY...", "LOADING MODULES...", "SYSTEM READY"];

const codeSnippets = [
  "> AUTH HANDSHAKE :: HADIL_FEKIH",
  "> TRACE /portfolio/kernel",
  "> MODULES.skills.load()",
  "> RESOLVE projects.registry",
  "> STREAM hero.interface",
  "> CYAN BUS ONLINE",
  "> IDENTITY KEY ACCEPTED",
  "> BOOT VECTOR STABLE",
];

type PreloaderProps = {
  onComplete: () => void;
};

function PreloaderImpl({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const radius = 74;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progress / 100) * circumference;

  const repeatedSnippets = useMemo(() => [...codeSnippets, ...codeSnippets], []);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      setStatusIndex(statusLines.length - 1);
      const done = window.setTimeout(onComplete, 220);
      return () => window.clearTimeout(done);
    }

    let value = 0;
    let done = 0;
    const timer = window.setInterval(() => {
      const nextStep = value > 84 ? 1 : value > 58 ? 2 : value > 28 ? 3 : 4;
      value = Math.min(100, value + nextStep);
      setProgress(value);

      if (value >= 100) {
        window.clearInterval(timer);
        setStatusIndex(statusLines.length - 1);
        done = window.setTimeout(onComplete, 520);
      }
    }, 82);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(done);
    };
  }, [onComplete, reducedMotion]);

  useEffect(() => {
    if (progress >= 100 || reducedMotion) return;

    const statusTimer = window.setInterval(() => {
      setStatusIndex((currentStatus) => (currentStatus === 0 ? 1 : 0));
    }, 880);

    return () => window.clearInterval(statusTimer);
  }, [progress, reducedMotion]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex min-h-[100svh] items-center justify-center overflow-hidden bg-background text-foreground"
      initial={{ opacity: 1, scale: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        filter: "blur(10px)",
        transition: { duration: 0.55, ease: "easeInOut" },
      }}
      role="status"
      aria-label={`Loading portfolio ${progress}%`}
    >
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-25" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(120deg, transparent 0%, color-mix(in oklab, var(--cyan) 9%, transparent) 42%, transparent 68%), radial-gradient(circle at 50% 46%, color-mix(in oklab, var(--cyan-glow) 18%, transparent), transparent 34%)",
        }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-cyan/5"
        animate={reducedMotion ? undefined : { y: ["-100%", "100svh"] }}
        transition={{ duration: 5.4, repeat: Infinity, ease: "linear" }}
      />

      <div className="pointer-events-none absolute left-4 top-4 hidden h-44 w-80 overflow-hidden border-l border-cyan/20 pl-4 font-mono text-[10px] uppercase leading-6 text-cyan/35 sm:block">
        <motion.div
          aria-hidden="true"
          animate={reducedMotion ? undefined : { y: ["0%", "-50%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
          {repeatedSnippets.map((line, index) => (
            <div key={`${line}-${index}`}>{line}</div>
          ))}
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-5 right-5 hidden font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground/40 md:block">
        kernel.v
        {Math.max(1, Math.floor(progress / 12))
          .toString()
          .padStart(2, "0")}
      </div>

      <motion.div
        className="relative mx-auto flex w-full max-w-md flex-col items-center px-6 text-center"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <div className="relative flex h-48 w-48 items-center justify-center sm:h-56 sm:w-56">
          <motion.div
            aria-hidden="true"
            className="absolute inset-5 rounded-full bg-cyan/10 blur-2xl"
            animate={
              reducedMotion ? undefined : { opacity: [0.35, 0.7, 0.35], scale: [0.96, 1.04, 0.96] }
            }
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
          <svg
            className="absolute inset-0 h-full w-full -rotate-90"
            viewBox="0 0 180 180"
            aria-hidden="true"
          >
            <circle
              cx="90"
              cy="90"
              r={radius}
              fill="none"
              stroke="color-mix(in oklab, var(--cyan) 16%, transparent)"
              strokeWidth="3"
            />
            <motion.circle
              cx="90"
              cy="90"
              r={radius}
              fill="none"
              stroke="var(--cyan)"
              strokeLinecap="round"
              strokeWidth="4"
              strokeDasharray={circumference}
              animate={{ strokeDashoffset: dashOffset }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              style={{
                filter: "drop-shadow(0 0 10px var(--cyan-glow))",
              }}
            />
            <circle
              cx="90"
              cy="90"
              r="58"
              fill="none"
              stroke="color-mix(in oklab, var(--cyan-glow) 22%, transparent)"
              strokeDasharray="2 10"
              strokeLinecap="round"
              strokeWidth="2"
            />
          </svg>

          <motion.div
            className="glass relative flex h-24 w-24 items-center justify-center rounded-full border-border p-4 shadow-[0_0_36px_var(--cyan-glow)] sm:h-28 sm:w-28"
            animate={reducedMotion ? undefined : { scale: [1, 1.035, 1], opacity: [0.86, 1, 0.86] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <img src="/logo1.png" alt="Hadil Fekih logo" className="h-full w-full object-contain" />
          </motion.div>
        </div>

        <h1 className="mt-4 font-mono text-xl font-semibold uppercase tracking-[0.42em] text-foreground sm:text-2xl">
          HADIL FEKIH
        </h1>

        <div className="mt-8 w-full">
          <div className="mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            <span>boot sequence</span>
            <span className="text-cyan">{progress.toString().padStart(3, "0")}%</span>
          </div>
          <div className="h-px w-full overflow-hidden rounded-full bg-border">
            <motion.div
              className="h-full bg-cyan shadow-[0_0_16px_var(--cyan-glow)]"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.24, ease: "easeOut" }}
            />
          </div>
        </div>

        <p className="mt-5 min-h-6 font-mono text-xs uppercase tracking-[0.18em] text-cyan sm:text-sm">
          {statusLines[statusIndex]}
          <span className="caret" aria-hidden="true" />
        </p>
      </motion.div>
    </motion.div>
  );
}

export const Preloader = memo(PreloaderImpl);
