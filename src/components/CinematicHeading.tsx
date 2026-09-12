import { memo } from "react";
import { motion } from "framer-motion";

export const CinematicHeading = memo(function CinematicHeading({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <h2 className={`max-w-full break-words font-display font-bold tracking-tight ${className}`} aria-label={text}>
      {text.split(" ").map((word, w, words) => {
        const before = words.slice(0, w).join(" ").length + (w ? 1 : 0);
        return (
          <span key={`${word}-${w}`} aria-hidden="true">
            <span className="inline-block whitespace-nowrap">
              {word.split("").map((char, i) => (
                <motion.span
                  key={`${char}-${i}`}
                  className="inline-block"
                  initial={false}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.55,
                    delay: (before + i) * 0.03,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
            {w < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </h2>
  );
});
