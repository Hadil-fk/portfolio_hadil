import { memo } from "react";
import { CalendarDays, GraduationCap, MapPin, Sparkles, BrainCircuit } from "lucide-react";
import { motion } from "framer-motion";
import { SectionTitle } from "../components/SectionTitle";

const facts = [
  { icon: GraduationCap, label: "Education", value: "Licence in Computer Systems" },
  { icon: MapPin, label: "Institution", value: "ISITCom Sousse" },
  { icon: CalendarDays, label: "Graduation", value: "2025 / 2026" },
  {
    icon: BrainCircuit,
    label: "Current Focus",
    value: "AI & Data Analysis Research",
  },
];

function AboutImpl() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-28">
      <div className="pointer-events-none absolute -left-24 top-24 h-64 w-64 rounded-full bg-cyan/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-1/2 h-px w-1/2 bg-gradient-to-r from-cyan/25 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="About Me"
          title="Curious Mind. Creative Approach. Continuous Growth."
          description="With a background in Computer Systems, I combine hands on development experience with a growing research interest in Artificial Intelligence and Data Analysis."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="glass relative overflow-hidden rounded-2xl p-6 sm:p-8"
          >
            <div className="pointer-events-none absolute inset-0 grid-bg opacity-20" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-cyan/10 blur-3xl" />
            <div className="relative">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan/30 bg-cyan/10 text-cyan">
                <Sparkles size={19} />
              </div>
                <p className="mt-6 max-w-2xl text-base font-medium leading-relaxed text-foreground sm:text-lg">
                  My journey in technology is driven by curiosity and a
                  passion for continuous learning. From developing web and
                  mobile applications to exploring IoT and embedded systems,
                  I enjoy turning ideas into practical solutions.
                </p>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                  Currently, I'm expanding my knowledge through research
                  in Artificial Intelligence and Data Analysis, exploring
                  how intelligent technologies can solve real-world
                  problems and create meaningful impact.
                </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {["Development", "Research", "Innovation"].map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-border bg-background/35 px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-muted-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {facts.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass flex items-start gap-4 rounded-2xl p-5 transition-transform hover:-translate-y-1"
               >
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan">
                  <f.icon size={18} />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                    {f.label}
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-foreground">
                    {f.value}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export const About = memo(AboutImpl);
