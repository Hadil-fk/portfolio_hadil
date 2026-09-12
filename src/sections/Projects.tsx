import { memo, useCallback, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "../components/SectionTitle";
import { ProjectCard } from "../components/ProjectCard";
import { projects } from "../data/projects";

const filters = ["All", "Mobile", "IoT", "Web", "AI"] as const;
type Filter = (typeof filters)[number];

function ProjectsImpl() {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category.includes(filter))),
    [filter],
  );

  const onFilter = useCallback((f: Filter) => setFilter(f), []);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="Projects"
          title="Selected work from the lab"
          description="Applications and connected systems I've designed, built, and shipped."
        />

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          {filters.map((f) => {
            const active = f === filter;
            return (
              <button
                key={f}
                onClick={() => onFilter(f)}
                className={
                  "rounded-full border px-4 py-1.5 text-xs font-medium transition-colors " +
                  (active
                    ? "border-cyan/60 bg-cyan/15 text-cyan"
                    : "border-border bg-surface text-muted-foreground hover:text-foreground")
                }
              >
                {f}
              </button>
            );
          })}
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export const Projects = memo(ProjectsImpl);
