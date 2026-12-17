import { memo, useState, type CSSProperties, type MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BrainCircuit, Code2, Cpu, Network, type LucideIcon } from "lucide-react";
import { SectionTitle } from "../components/SectionTitle";

type Expertise = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  visual: "stack" | "neural" | "iot" | "system";
  tags: string[];
};

type TiltStyle = {
  transform: string;
  glowX: string;
  glowY: string;
};

const expertise: Expertise[] = [
  {
  number: "01",
  title: "Web & Mobile Development",
  description:
    "Building responsive web and mobile applications, combining intuitive interfaces with robust backend services, REST APIs, authentication, and database integration.",
  icon: Code2,
  visual: "stack",
  tags: ["React", "Flutter", "Node.js"],
  },
  {
    number: "02",
    title: "AI & Intelligent Applications",
    description:
    "Exploring Artificial Intelligence, machine learning, and data analysis through research and experimentation, with an interest in developing intelligent, data-driven applications.",    icon: BrainCircuit,
    visual: "neural",
    tags: ["Machine Learning","Data Analysis","Generative AI"],
  },
  {
    number: "03",
    title: "IoT & Embedded Systems",
    description:
      "Developing connected systems using microcontrollers, sensors, and communication protocols to enable interaction between physical devices and digital applications.",
    icon: Cpu,
    visual: "iot",
    tags: ["ESP32", "MQTT", "Sensors"],
  },
  {
    number: "04",
    title: "System Integration & Architecture",
    description:
      "Bringing software, databases, APIs, AI capabilities, and hardware together to develop cohesive solutions where different technologies work seamlessly.",
    icon: Network,
    visual: "system",
    tags: ["REST APIs", "Databases", "System Integration"],
  },
];

const restingTilt: TiltStyle = {
  transform: "perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)",
  glowX: "50%",
  glowY: "50%",
};

function ExpertiseVisual({ type }: { type: Expertise["visual"] }) {
  if (type === "stack") {
    return (
      <div className="relative h-20 overflow-hidden rounded-xl border border-border/70 bg-background/35 p-3 font-mono text-[10px] text-muted-foreground shadow-inner">
        <div className="mb-2 flex gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-primary/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-foreground/35" />
        </div>
        <div className="space-y-1.5">
          <div className="h-1.5 w-3/4 rounded-full bg-cyan/30" />
          <div className="h-1.5 w-1/2 rounded-full bg-foreground/15" />
          <div className="h-1.5 w-2/3 rounded-full bg-primary/25" />
        </div>
        <div className="absolute bottom-3 right-3 rounded-md border border-cyan/30 bg-cyan/10 px-2 py-1 text-cyan">
          API
        </div>
      </div>
    );
  }

  if (type === "neural") {
    return (
      <div className="relative h-20 overflow-hidden rounded-xl border border-border/70 bg-background/35">
        <div className="absolute left-4 top-4 h-2.5 w-2.5 rounded-full bg-cyan shadow-[0_0_18px_var(--cyan)]" />
        <div className="absolute left-12 top-9 h-2 w-2 rounded-full bg-primary shadow-[0_0_14px_var(--primary)]" />
        <div className="absolute right-12 top-5 h-2.5 w-2.5 rounded-full bg-cyan/80" />
        <div className="absolute bottom-4 right-5 h-2 w-2 rounded-full bg-foreground/60" />
        <div className="absolute left-5 top-5 h-px w-24 rotate-[18deg] bg-cyan/35" />
        <div className="absolute left-14 top-10 h-px w-28 -rotate-[19deg] bg-primary/35" />
        <div className="absolute right-6 top-7 h-px w-20 rotate-[58deg] bg-cyan/25" />
        <div className="absolute inset-x-5 bottom-4 h-px bg-gradient-to-r from-transparent via-cyan/35 to-transparent" />
      </div>
    );
  }

  if (type === "iot") {
    return (
      <div className="relative h-20 overflow-hidden rounded-xl border border-border/70 bg-background/35">
        <div className="absolute left-1/2 top-1/2 h-9 w-12 -translate-x-1/2 -translate-y-1/2 rounded-lg border border-cyan/40 bg-cyan/10 shadow-[0_16px_30px_-18px_var(--cyan)]">
          <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan" />
          <div className="absolute -left-3 top-2 h-px w-3 bg-cyan/40" />
          <div className="absolute -right-3 bottom-2 h-px w-3 bg-cyan/40" />
        </div>
        <div className="absolute left-5 top-5 h-3 w-3 rounded-md border border-primary/45 bg-primary/15" />
        <div className="absolute bottom-5 right-6 h-3 w-3 rounded-md border border-cyan/45 bg-cyan/15" />
        <div className="absolute left-8 top-7 h-px w-24 rotate-[15deg] bg-cyan/30" />
        <div className="absolute right-9 top-11 h-px w-20 -rotate-[16deg] bg-primary/30" />
        <div className="absolute inset-x-10 top-2 h-12 rounded-full border border-cyan/15" />
        <div className="absolute inset-x-6 top-0 h-16 rounded-full border border-cyan/10" />
      </div>
    );
  }

  return (
    <div className="relative h-20 overflow-hidden rounded-xl border border-border/70 bg-background/35 p-3">
      <div className="grid h-full grid-cols-3 items-center gap-2">
        {["UI", "API", "AI"].map((label) => (
          <div
            key={label}
            className="flex h-11 items-center justify-center rounded-lg border border-cyan/25 bg-cyan/10 font-mono text-[10px] text-cyan"
          >
            {label}
          </div>
        ))}
      </div>
      <div className="absolute left-[22%] top-1/2 h-px w-[56%] bg-gradient-to-r from-cyan/10 via-cyan/50 to-cyan/10" />
      <div className="absolute bottom-2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_14px_var(--primary)]" />
    </div>
  );
}

function ExpertiseCard({ item, index }: { item: Expertise; index: number }) {
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState(restingTilt);
  const Icon = item.icon;

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((centerY - y) / centerY) * 5;
    const rotateY = ((x - centerX) / centerX) * 6;

    setTilt({
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-8px) scale(1.015)`,
      glowX: `${(x / rect.width) * 100}%`,
      glowY: `${(y / rect.height) * 100}%`,
    });
  };

  const handleMouseLeave = () => setTilt(restingTilt);

  const cardStyle = {
    transform: shouldReduceMotion ? undefined : tilt.transform,
    "--glow-x": tilt.glowX,
    "--glow-y": tilt.glowY,
  } as CSSProperties;

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      className={index % 2 === 1 ? "lg:translate-y-8" : ""}
    >
      <article
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={cardStyle}
        className="group relative min-h-[300px] overflow-hidden rounded-2xl border border-border/80 bg-surface/55 p-4 shadow-card backdrop-blur-xl transition-[transform,box-shadow,border-color] duration-300 ease-out will-change-transform hover:border-cyan/40 hover:shadow-[0_28px_70px_-28px_var(--cyan-glow)] sm:p-5"
      >
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-20" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_var(--glow-x)_var(--glow-y),oklch(0.82_0.15_210_/_0.20),transparent_34%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-cyan/10 blur-3xl transition-opacity duration-300 group-hover:opacity-90" />
        <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan/70 to-transparent" />

        <div className="relative flex h-full flex-col">
          <div className="flex items-start justify-between gap-3">
            <span className="font-mono text-sm text-cyan">{item.number}</span>
            <div className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan/30 bg-cyan/10 text-cyan shadow-[0_18px_35px_-24px_var(--cyan)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-0.5">
              <Icon size={20} />
              <span className="absolute inset-1 rounded-lg border border-white/5" />
            </div>
          </div>

          <div className="mt-5">
            <h3 className="max-w-xs text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              {item.title}
            </h3>
            <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {item.description}
            </p>
          </div>

          <div className="mt-5">
            <ExpertiseVisual type={item.visual} />
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border bg-background/35 px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors group-hover:border-cyan/25 group-hover:text-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </motion.div>
  );
}

function JourneyImpl() {
  return (
    <section id="expertise" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-20 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan/10 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/30 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="My Expertise"
          title="From Development to Intelligent Technologies"
          description="Exploring the intersection of full stack development, Artificial Intelligence, and IoT to build practical applications and connected solutions."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {expertise.map((item, index) => (
            <ExpertiseCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export const Journey = memo(JourneyImpl);
