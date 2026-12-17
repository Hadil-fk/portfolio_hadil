import { memo, useRef, useState, type MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";

type HeroProps = {
  bootComplete?: boolean;
};

const flickerVariants = {
  hidden: { opacity: 0.9 },
  visible: {
    opacity: [0.9, 1, 0.92, 1],
    transition: { duration: 0.9, ease: "easeOut" },
  },
};

const nameVariants = {
  hidden: { clipPath: "inset(0 100% 0 0)", opacity: 0.8 },
  visible: {
    clipPath: "inset(0 0% 0 0)",
    opacity: 1,
    textShadow: ["0 0 0 transparent", "0 0 18px var(--cyan-glow)", "0 0 0 transparent"],
    transition: {
      clipPath: { duration: 0.8, delay: 0.2, ease: "easeOut" },
      opacity: { duration: 0.8, delay: 0.2, ease: "easeOut" },
      textShadow: { duration: 0.55, delay: 0.8, ease: "easeOut" },
    },
  },
};

const descriptionVariants = {
  hidden: {},
  visible: {
    transition: { delayChildren: 0.9, staggerChildren: 0.06 },
  },
};

const wordVariants = {
  hidden: { opacity: 0, filter: "blur(8px)", y: 4 },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const photoVariants = {
  hidden: { clipPath: "circle(0% at 50% 50%)", opacity: 0 },
  visible: {
    clipPath: "circle(75% at 50% 50%)",
    opacity: 1,
    boxShadow: "var(--shadow-glow)",
    transition: {
      clipPath: { duration: 0.9, delay: 1.0, ease: "easeOut" },
      opacity: { duration: 0.6, delay: 1.0, ease: "easeOut" },
      boxShadow: { duration: 0.9, delay: 1.0, ease: "easeOut" },
    },
  },
};

const ctaVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 1.45, ease: "easeOut" } },
};

function WordReveal({ text, className = "" }: { text: string; className?: string }) {
  return (
    <motion.span className={className} variants={wordVariants}>
      {text}
    </motion.span>
  );
}

function HeroImpl({ bootComplete: bootCompleteProp = true }: HeroProps) {
  const reducedMotion = useReducedMotion();
  const bootComplete = Boolean(reducedMotion || bootCompleteProp);
  const photoRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const photo = photoRef.current;
    if (!photo || reducedMotion) return;

    const rect = photo.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: Number((y * -4).toFixed(2)), y: Number((x * 4).toFixed(2)) });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const simpleReveal = reducedMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.2 } },
      }
    : undefined;

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 sm:pt-24"
    >
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
      <motion.div
        className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-cyan/20 blur-3xl"
        animate={{ opacity: bootComplete ? 1 : 0.1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />
      <motion.div
        className="pointer-events-none absolute -right-16 top-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl"
        animate={{ opacity: bootComplete ? 1 : 0.1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />

      <motion.div
        variants={flickerVariants}
        initial="hidden"
        animate={bootComplete ? "visible" : "hidden"}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12"
      >
        <div>
          <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <motion.h1
                variants={simpleReveal ?? nameVariants}
                initial="hidden"
                animate={bootComplete ? "visible" : "hidden"}
                className="relative text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl"
              >
                Hi, I'm <span className="text-gradient">Hadil Fekih</span>
                {!reducedMotion && (
                  <motion.span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-px bg-cyan shadow-[0_0_12px_var(--cyan-glow)]"
                    initial={{ opacity: 0, x: "0%" }}
                    animate={
                      bootComplete ? { opacity: [0, 1, 0], x: ["0%", "100%"] } : { opacity: 0 }
                    }
                    transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
                  />
                )}
              </motion.h1>

              <motion.p
                variants={simpleReveal ?? descriptionVariants}
                initial="hidden"
                animate={bootComplete ? "visible" : "hidden"}
                className="mt-4 text-lg text-foreground/90 sm:text-xl"
              >
                <WordReveal text="Full-Stack" /> <WordReveal text="Developer" /> {" · "}
                <WordReveal text="IoT" className="text-cyan" />{" "}
                <WordReveal text="&" className="text-cyan" />{" "}
                <WordReveal text="Embedded" className="text-cyan" />{" "}
                <WordReveal text="Systems" className="text-cyan" />
                <br />
                <WordReveal text="AI " className="text-cyan" />{" "}
                <WordReveal text="&" className="text-cyan" />{" "}
                <WordReveal text="Data Analysis Research Student" className="text-cyan" />  
              </motion.p>

              <motion.p
                variants={simpleReveal ?? descriptionVariants}
                initial="hidden"
                animate={bootComplete ? "visible" : "hidden"}
                className="mt-4 max-w-xl text-base text-muted-foreground"
              >
                {"I transform ideas into practical digital solutions, developing web and mobile applications while exploring IoT, embedded systems, and Artificial Intelligence. Driven by curiosity and innovation, I enjoy connecting software, hardware, and data to create meaningful real world experiences."
                  .split(" ")
                  .map((word, index) => (
                    <span key={`${word}-${index}`}>
                      <WordReveal text={word} />{" "}
                    </span>
                  ))}
              </motion.p>
            </div>
          </div>

          <motion.div
            variants={simpleReveal ?? ctaVariants}
            initial="hidden"
            animate={bootComplete ? "visible" : "hidden"}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-cyan px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 glow-ring"
            >
              View Projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="/CV_Hadil_Fekih.pdf"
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

        <div className="flex items-center justify-center lg:justify-self-center lg:self-center [perspective:1000px]">
          <motion.div
            ref={photoRef}
            variants={simpleReveal ?? photoVariants}
            initial="hidden"
            animate={[bootComplete ? "visible" : "hidden", { rotateX: tilt.x, rotateY: tilt.y }]}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative flex h-56 w-56 shrink-0 items-center justify-center overflow-hidden rounded-full border border-cyan/30 bg-surface shadow-card glow-ring [transform-style:preserve-3d] sm:h-64 sm:w-64 lg:h-72 lg:w-72"
          >
            <img
              src="/hadilph.png"
              alt="Hadil Fekih"
              className="h-full w-full object-cover object-center"
              loading="eager"
            />
            {!reducedMotion && (
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full border-2 border-transparent border-r-cyan border-t-cyan"
                initial={{ opacity: 0, rotate: -45 }}
                animate={bootComplete ? { opacity: [0, 1, 0], rotate: 315 } : { opacity: 0 }}
                transition={{ duration: 0.55, delay: 0.7, ease: "easeOut" }}
              />
            )}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export const Hero = memo(HeroImpl);
