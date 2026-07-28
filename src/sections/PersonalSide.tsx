import { memo } from "react";
import { motion } from "framer-motion";
import { Plane, Zap, BookOpen } from "lucide-react";
import { SectionTitle } from "../components/SectionTitle";

const cards = [
  {
    icon: Plane,
    title: "International experiences",
    text: "Global volunteer experience with AIESEC — collaborating across cultures.",
  },
  {
    icon: Zap,
    title: "Hackathons & challenges",
    text: "IA Night Challenge and other events pushing quick, focused problem solving.",
  },
  {
    icon: BookOpen,
    title: "Continuous learning",
    text: "Always exploring new stacks, protocols, and hardware — curiosity as a habit.",
  },
];

function PersonalSideImpl() {
  return (
    <section id="personal" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="Beyond Technology"
          title="The human behind the code"
          description="I believe continuous learning, curiosity, and collaboration are essential for creating meaningful technology solutions."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="glass rounded-2xl p-6"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan">
                <c.icon size={20} />
              </div>
              <h3 className="mt-4 text-base font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {c.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export const PersonalSide = memo(PersonalSideImpl);
