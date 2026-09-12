import { memo } from "react";
import { motion } from "framer-motion";
import { CinematicHeading } from "./CinematicHeading";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

function SectionTitleImpl({ eyebrow, title, description, align = "center" }: Props) {
  const isCentered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={isCentered ? "text-center" : "text-left"}
    >
      {eyebrow ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={`mb-3 flex items-center gap-3 ${isCentered ? "justify-center" : "justify-start"}`}
        >
          <span className="font-mono text-[10px] uppercase tracking-widest text-primary sm:text-xs sm:tracking-[0.28em]">
            {eyebrow}
          </span>
          <span className="h-px w-16 bg-gradient-to-r from-primary/70 to-transparent" />
        </motion.div>
      ) : null}

      <CinematicHeading
        text={title}
        className={`text-xl leading-tight sm:text-3xl md:text-4xl lg:text-5xl ${
          isCentered ? "" : "max-w-3xl"
        }`}
      />

      {description ? (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className={`mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg ${
            isCentered ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {description}
        </motion.p>
      ) : null}
    </motion.div>
  );
}

export const SectionTitle = memo(SectionTitleImpl);
