import { memo } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
  BookOpen,
  Globe2,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { SectionTitle } from "../components/SectionTitle";
import { achievements, type Achievement } from "../data/achievements";

const iconMap: Record<Achievement["icon"], LucideIcon> = {
  GraduationCap,
  Award,
  BookOpen,
  Globe2,
  Trophy,
};

function AchievementsImpl() {
  return (
    <section id="achievements" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="Achievements"
          title="Certifications & recognitions"
          description="A mix of academic credentials, tech certifications, and real-world experiences."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => {
            const Icon = iconMap[a.icon];
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                className="glass flex items-start gap-4 rounded-2xl p-5"
              >
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {a.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {a.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export const Achievements = memo(AchievementsImpl);
