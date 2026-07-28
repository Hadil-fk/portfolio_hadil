import { memo } from "react";
import { motion } from "framer-motion";
import {
  Lightbulb,
  LayoutTemplate,
  Code,
  TestTube2,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { SectionTitle } from "../components/SectionTitle";

type Step = { title: string; description: string; icon: LucideIcon };

const steps: Step[] = [
  { title: "Idea & Research", description: "Frame the problem, study constraints, sketch the concept.", icon: Lightbulb },
  { title: "System Design", description: "Architecture, data flow, hardware & software boundaries.", icon: LayoutTemplate },
  { title: "Development", description: "Write clean, typed, testable code — firmware to UI.", icon: Code },
  { title: "Testing", description: "Real-world validation, edge cases, performance checks.", icon: TestTube2 },
  { title: "Improvement", description: "Iterate on feedback, refactor, harden and ship.", icon: Sparkles },
];

function DevelopmentProcessImpl() {
  return (
    <section id="process" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="Process"
          title="How I take an idea to a working system"
          description="A repeatable loop between design, code, and validation."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-5">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="glass relative rounded-2xl p-5"
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan">
                  <s.icon size={18} />
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-4 text-sm font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {s.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export const DevelopmentProcess = memo(DevelopmentProcessImpl);
