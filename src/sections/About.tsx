import { memo } from "react";
import { GraduationCap, MapPin, CalendarDays } from "lucide-react";
import { motion } from "framer-motion";
import { SectionTitle } from "../components/SectionTitle";

const facts = [
  { icon: GraduationCap, label: "Education", value: "Bachelor's in Computer Engineering" },
  { icon: MapPin, label: "Institution", value: "ISITCom Sousse" },
  { icon: CalendarDays, label: "Graduation", value: "2025 / 2026" },
];

function AboutImpl() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="About"
          title="Where code meets hardware"
          description="A Computer Engineering graduate blending software craft with the physical world."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl p-6 sm:p-8"
          >
            <p className="text-base leading-relaxed text-foreground/90 sm:text-lg">
              I am a Computer Engineering graduate from{" "}
              <span className="text-cyan">ISITCom Sousse</span>, specialized in{" "}
              IoT and Embedded Systems.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              I enjoy developing software applications, embedded solutions, and
              technology-driven projects that solve real-world problems — from
              full-stack apps to sensor-driven devices talking over MQTT.
            </p>

            <blockquote className="mt-6 rounded-xl border-l-2 border-cyan/60 bg-surface/60 px-4 py-3 font-mono text-sm text-foreground/90">
              "I build software solutions and intelligent systems by combining
              programming, embedded technologies, and innovative ideas."
            </blockquote>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {facts.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass flex items-start gap-4 rounded-2xl p-5"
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
