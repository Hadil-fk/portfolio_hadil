import { memo } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  Smartphone,
  Cpu,
  Database,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { SkillCategory } from "../data/skills";

const iconMap: Record<SkillCategory["icon"], LucideIcon> = {
  Code2,
  Globe,
  Smartphone,
  Cpu,
  Database,
  Wrench,
};

type Props = { category: SkillCategory; index: number };

function SkillCardImpl({ category, index }: Props) {
  const Icon = iconMap[category.icon];
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: (index % 6) * 0.05, ease: "easeOut" }}
      className="glass rounded-2xl p-5 transition-transform hover:-translate-y-1"
    >
      <div className="flex items-center gap-3">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan">
          <Icon size={18} />
        </div>
        <h3 className="text-base font-semibold">{category.title}</h3>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {category.skills.map((s) => (
          <span
            key={s}
            className="rounded-md border border-border bg-surface/60 px-2.5 py-1 font-mono text-xs text-muted-foreground"
          >
            {s}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export const SkillCard = memo(SkillCardImpl);
