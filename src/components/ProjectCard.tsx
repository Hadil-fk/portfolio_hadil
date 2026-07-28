import { memo } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, FileText } from "lucide-react";
import type { Project } from "../data/projects";

type Props = { project: Project; index: number };

function ProjectCardImpl({ project, index }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: "easeOut" }}
      className="glass group relative flex flex-col overflow-hidden rounded-2xl"
    >
      <div
        className="relative aspect-[16/10] w-full overflow-hidden border-b border-border grid-bg"
        style={{ contain: "layout paint" }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="font-mono text-6xl font-bold text-cyan/20 transition-transform duration-500 group-hover:scale-110">
            {project.name.slice(0, 2).toUpperCase()}
          </div>
        </div>
        <div className="absolute left-3 top-3 rounded-md border border-border bg-background/70 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-cyan">
          {project.category}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-foreground">{project.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((t) => (
            <span
              key={t}
              className="rounded-md border border-border bg-surface/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <a
            href={project.demo ?? "#"}
            className="inline-flex items-center gap-1.5 rounded-md border border-cyan/40 bg-cyan/10 px-3 py-1.5 text-xs font-medium text-cyan transition-colors hover:bg-cyan/20"
          >
            <ExternalLink size={12} /> Demo
          </a>
          <a
            href={project.github ?? "#"}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-surface-2"
          >
            <Github size={12} /> Code
          </a>
          <a
            href={project.caseStudy ?? "#"}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <FileText size={12} /> Case study
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export const ProjectCard = memo(ProjectCardImpl);
