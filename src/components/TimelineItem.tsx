import { memo } from "react";
import { motion } from "framer-motion";
import type { TimelineEntry } from "../data/timeline";

type Props = { entry: TimelineEntry; index: number; last?: boolean };

function TimelineItemImpl({ entry, index, last }: Props) {
  const alignLeft = index % 2 === 0;
  return (
    <div className="relative grid grid-cols-[1fr_auto_1fr] items-start gap-4 md:gap-6">
      <div className={alignLeft ? "md:pr-8 md:text-right" : "md:col-start-3 md:pl-8"}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="glass rounded-xl p-4"
        >
          <div className="font-mono text-xs text-cyan">{entry.year}</div>
          <h4 className="mt-1 text-base font-semibold">{entry.title}</h4>
          <p className="mt-1 text-sm text-muted-foreground">{entry.description}</p>
        </motion.div>
      </div>

      <div className="relative flex flex-col items-center">
        <div className="h-3 w-3 rounded-full border-2 border-cyan bg-background glow-ring" />
        {!last ? (
          <div className="w-px flex-1 bg-gradient-to-b from-cyan/60 to-transparent" style={{ minHeight: 60 }} />
        ) : null}
      </div>

      <div className={alignLeft ? "md:col-start-3" : "md:col-start-1"} />
    </div>
  );
}

export const TimelineItem = memo(TimelineItemImpl);
