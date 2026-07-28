import { memo } from "react";
import { motion } from "framer-motion";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

function SectionTitleImpl({ eyebrow, title, description, align = "center" }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={align === "center" ? "text-center" : "text-left"}
    >
      {eyebrow ? (
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface/60 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-cyan">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
          {eyebrow}
        </div>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
        <span className="text-gradient">{title}</span>
      </h2>
      {description ? (
        <p
          className={
            "mt-4 text-base text-muted-foreground sm:text-lg " +
            (align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl")
          }
        >
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}

export const SectionTitle = memo(SectionTitleImpl);
