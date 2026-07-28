import { memo } from "react";
import { SectionTitle } from "../components/SectionTitle";
import { SkillCard } from "../components/SkillCard";
import { skillCategories } from "../data/skills";

function SkillsImpl() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="Skills"
          title="Toolbox for building the whole stack"
          description="From bare-metal firmware to full web and mobile apps — the tech I reach for."
        />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((c, i) => (
            <SkillCard key={c.title} category={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export const Skills = memo(SkillsImpl);
