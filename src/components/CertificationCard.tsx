import { memo } from "react";
import { motion } from "framer-motion";

export type Certification = {
  file: string;
  pdf?: string;
  name: string;
  organization: string;
  date: string;
};

type Props = {
  certification: Certification;
};

function CertificationCardImpl({ certification }: Props) {
  const isPdf = certification.file.toLowerCase().endsWith(".pdf");
  const source = `/certifications/${encodeURI(certification.file)}`;
  const card = (
    <div className="overflow-hidden rounded-2xl border border-cyan/30 bg-background/75 p-2 shadow-[0_28px_80px_-34px_var(--cyan-glow)] backdrop-blur-xl sm:p-3">
      <div className="relative aspect-[1.414/1] overflow-hidden rounded-xl border border-border/70 bg-black/50">
        {isPdf ? (
          <iframe
            src={`${source}#toolbar=0&navpanes=0&scrollbar=0`}
            title={certification.name}
            scrolling="no"
            style={{ overflow: "hidden" }}
            className="pointer-events-none block h-[calc(100%+20px)] w-[calc(100%+20px)] overflow-hidden border-0"
          />
        ) : (
          <img src={source} alt={certification.name} className="h-full w-full object-contain" />
        )}
      </div>

      <div className="px-2 pb-1 pt-4 text-center sm:px-4 sm:pb-2">
        <h3 className="text-base font-semibold text-foreground sm:text-lg">{certification.name}</h3>
        <p className="mt-1 text-sm text-cyan">{certification.organization}</p>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          {certification.date}
        </p>
      </div>
    </div>
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-[min(82vw,380px)] flex-none sm:w-[min(34vw,460px)]"
    >
      {certification.pdf ? (
        <button
          type="button"
          className="w-full cursor-pointer text-left"
          onClick={() => window.open(certification.pdf, "_blank", "noopener,noreferrer")}
        >
          {card}
        </button>
      ) : (
        card
      )}
    </motion.article>
  );
}

export const CertificationCard = memo(CertificationCardImpl);
