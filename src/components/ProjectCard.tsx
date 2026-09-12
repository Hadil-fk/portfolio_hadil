import { memo, useEffect, useRef, useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import type { Project } from "../data/projects";

type Props = { project: Project; index: number };

function ProjectCardImpl({ project, index }: Props) {
  const isVideoDemo = project.demo?.toLowerCase().endsWith(".mp4") ?? false;
  const cardRef = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [videoFailed, setVideoFailed] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    const card = cardRef.current;

    return () => {
      card?.classList.remove("project-card-dimmed");
      document.querySelectorAll<HTMLElement>(".project-card-dimmed").forEach((card) => {
        card.classList.remove("project-card-dimmed");
      });
    };
  }, []);

  const handleHoverStart = () => {
    document.querySelectorAll<HTMLElement>(".project-card").forEach((card) => {
      if (card !== cardRef.current) card.classList.add("project-card-dimmed");
    });
  };

  const handleHoverEnd = () => {
    document.querySelectorAll<HTMLElement>(".project-card-dimmed").forEach((card) => {
      card.classList.remove("project-card-dimmed");
    });
    setTilt({ x: 0, y: 0 });
  };

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: Number((y * -4).toFixed(2)), y: Number((x * 4).toFixed(2)) });
  };

  const screenshotSrc = `/projects/${project.id}.png`;
  const videoSrc = project.preview ?? `/video/${project.id}.mp4`;

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -6 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: "easeOut" }}
      animate={{ rotateX: tilt.x, rotateY: tilt.y }}
      onHoverStart={handleHoverStart}
      onHoverEnd={handleHoverEnd}
      onMouseMove={handleMouseMove}
      className="project-card glass group relative flex flex-col overflow-hidden rounded-2xl transition-[opacity,filter,box-shadow] duration-500 [&.project-card-dimmed]:opacity-45 [&.project-card-dimmed]:saturate-50 hover:shadow-[0_24px_70px_-28px_var(--cyan-glow)] [transform-style:preserve-3d]"
    >
      <div
        className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface grid-bg"
        style={{ contain: "layout paint", transform: "translateZ(20px)" }}
      >
        {!videoFailed ? (
          <video
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            aria-label={`${project.name} project preview`}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            onError={() => setVideoFailed(true)}
          />
        ) : !imageFailed ? (
          <img
            src={screenshotSrc}
            alt={`${project.name} project screenshot`}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="font-mono text-6xl font-bold text-cyan/20">
              {project.name.slice(0, 2).toUpperCase()}
            </div>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/75 via-background/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="absolute left-3 top-3 rounded-md border border-border bg-background/70 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-cyan">
          {project.category.join(", ")}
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
            <ExternalLink size={12} /> {isVideoDemo ? "Watch Demo" : "Demo"}
          </a>
          <a
            href={project.github ?? "#"}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-surface-2"
          >
            <Github size={12} /> Code
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export const ProjectCard = memo(ProjectCardImpl);
