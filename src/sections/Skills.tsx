import { memo, useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { motion } from "framer-motion";
import { CinematicHeading } from "@/components/CinematicHeading";
import { techCategories, technologies, type Tech } from "@/data/skills";

const VISIBLE = 2;
const CARD_STEP = 250;
const FLICK_VELOCITY = 0.8;

const skillLogos: Record<string, string> = {
  Python: "/skills/python.svg",
  HTML: "/skills/HTML.png",
  CSS: "/skills/css.svg",
  JavaScript: "/skills/js.svg",
  Java: "/skills/java.png",
  PHP: "/skills/php.svg",
  TypeScript: "/skills/ts.svg",
  React: "/skills/react.svg",
  "Node.js": "/skills/nodejs.svg",
  Express: "/skills/express.png",
  "Tailwind CSS": "/skills/tailwind.svg",
  Flutter: "/skills/flutter.png",
  "Android Studio": "/skills/android.png",
  MongoDB: "/skills/mongo.svg",
  MySQL: "/skills/mysql.svg",
  SQL: "/skills/sql.png",
  Oracle: "/skills/oracle.png",
  NumPy: "/skills/numpy.svg",
  Pandas: "/skills/pandas.png",
  Jupyter: "/skills/jupyter.png",
  LLMs: "/skills/LLM.svg",
  RAG: "/skills/Rag.png",
  Git: "/skills/git.png",
  GitHub: "/skills/github.png",
  Docker: "/skills/docker.svg",
  IOT: "/skills/iot.png",
  "Packet Tracer": "/skills/packet.png",
  "Arduino IDE": "/skills/arduino.svg",
  "Kali Linux": "/skills/kali.png",
  LaTeX: "/skills/latex.svg",
  StarUML: "/skills/staruml.png",
};

function getSkillInitials(name: string) {
  return name
    .replace(/[^A-Za-z0-9]/g, "")
    .slice(0, 2)
    .toUpperCase();
}

function CardFace({ tech, active }: { tech: Tech; active: boolean }) {
  return (
    <div
      className={`group relative flex h-[300px] w-[240px] flex-col items-center justify-center gap-6 overflow-hidden rounded-2xl border p-6 text-center transition-colors duration-500 ${
        active
          ? "border-primary/40 bg-surface/70 shadow-[0_0_70px_-20px_var(--cyan)]"
          : "border-border bg-surface/40"
      }`}
      style={{ backdropFilter: "blur(18px)" }}
    >
      {skillLogos[tech.name] ? (
        <img
          src={skillLogos[tech.name]}
          alt={`${tech.name} logo`}
          className="h-16 w-16 object-contain"
          onError={(event) => {
            event.currentTarget.hidden = true;
            event.currentTarget.nextElementSibling?.removeAttribute("hidden");
          }}
        />
      ) : null}
      <span
        hidden={Boolean(skillLogos[tech.name])}
        className={`font-display text-3xl font-bold ${active ? "text-gradient" : "text-foreground/70"}`}
      >
        {getSkillInitials(tech.name)}
      </span>
      <div className="relative">
        <h3 className="font-display text-lg font-semibold tracking-tight">{tech.name}</h3>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          {tech.kind}
        </p>
      </div>
    </div>
  );
}

export const Skills = memo(function Skills() {
  const [category, setCategory] = useState<string>("All");
  const [index, setIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragStartX = useRef<number | null>(null);
  const dragStartTime = useRef<number | null>(null);
  const didDrag = useRef(false);
  const lastPointerX = useRef<number | null>(null);
  const lastEdgeMove = useRef(0);

  const list = useMemo(
    () =>
      category === "All" ? technologies : technologies.filter((tech) => tech.category === category),
    [category],
  );

  useEffect(() => {
    lastPointerX.current = null;
    setIndex(0);
  }, [category]);

  useEffect(() => {
    setIndex((currentIndex) => (list.length ? currentIndex % list.length : 0));
  }, [list.length]);

  const move = (dir: number) => {
    if (list.length < 2) return;
    setDragOffset(0);
    setIndex((i) => (i + dir + list.length) % list.length);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage || list.length < 2) return;

    if (dragStartX.current !== null) {
      const offset = event.clientX - dragStartX.current;
      setDragOffset(offset);
      didDrag.current = offset !== 0;
      return;
    }

    if (event.pointerType !== "mouse") return;

    const rect = stage.getBoundingClientRect();
    const previousX = lastPointerX.current;
    lastPointerX.current = event.clientX;
    if (previousX === null) return;

    const edgeZone = Math.min(160, rect.width * 0.2);
    const movingRight = event.clientX > previousX;
    const nearLeftEdge = event.clientX - rect.left < edgeZone;
    const nearRightEdge = rect.right - event.clientX < edgeZone;
    const now = performance.now();

    if (now - lastEdgeMove.current < 260) return;
    if (nearLeftEdge && !movingRight) {
      lastEdgeMove.current = now;
      move(-1);
    } else if (nearRightEdge && movingRight) {
      lastEdgeMove.current = now;
      move(1);
    }
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (list.length < 2) return;
      if (event.key === "ArrowLeft") {
        setDragOffset(0);
        setIndex((currentIndex) => (currentIndex - 1 + list.length) % list.length);
      }
      if (event.key === "ArrowRight") {
        setDragOffset(0);
        setIndex((currentIndex) => (currentIndex + 1) % list.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [list.length]);

  const slots: Array<{ key: string; tech: Tech; target: number; offset: number }> = [];
  for (let o = -VISIBLE; o <= VISIBLE; o++) {
    const i = (index + o + list.length * 10) % list.length;
    const tech = list[i];
    if (!tech || slots.some((slot) => slot.target === i)) continue;
    slots.push({
      key: tech.name,
      tech,
      target: i,
      offset: o,
    });
  }

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative overflow-hidden border-t border-border py-24 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center justify-center gap-3"
        >
          <span className="font-mono text-xs uppercase tracking-[0.28em] text-primary">Skills</span>
          <span className="h-px w-16 bg-gradient-to-r from-primary/70 to-transparent" />
        </motion.div>

        <CinematicHeading
          text="The Technologies Behind My Work"
          className="mt-5 text-4xl leading-[1.05] sm:text-5xl"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground"
        >
          From development to AI and IoT, these technologies power the solutions I build
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            onClick={() => setCategory("All")}
            className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-all ${
              category === "All"
                ? "border-primary/50 bg-primary/12 text-primary"
                : "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
            }`}
          >
            All
          </button>
          {techCategories.map((categoryName, categoryIndex) => (
            <button
              key={categoryName}
              type="button"
              onClick={() => setCategory(categoryName)}
              className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-all ${
                category === categoryName
                  ? "border-primary/50 bg-primary/12 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
              }`}
            >
              {`${String(categoryIndex + 1).padStart(2, "0")} — ${categoryName}`}
            </button>
          ))}
        </motion.div>
      </div>

      <div
        ref={stageRef}
        className="relative mt-16 h-[420px] w-full select-none [perspective:1000px]"
        onPointerMove={handlePointerMove}
        onPointerLeave={() => {
          lastPointerX.current = null;
        }}
        onPointerDown={(event) => {
          dragStartX.current = event.clientX;
          dragStartTime.current = performance.now();
          setDragOffset(0);
          didDrag.current = false;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerUp={(event) => {
          if (dragStartX.current === null) return;
          const dx = event.clientX - dragStartX.current;
          const elapsed = Math.max(
            performance.now() - (dragStartTime.current ?? performance.now()),
            1,
          );
          const velocity = dx / elapsed;
          let snapOffset = Math.round(-dx / CARD_STEP);

          if (Math.abs(velocity) >= FLICK_VELOCITY && snapOffset === 0) {
            snapOffset = velocity < 0 ? 1 : -1;
          }

          dragStartX.current = null;
          dragStartTime.current = null;
          setDragOffset(0);
          if (snapOffset !== 0) {
            setIndex((currentIndex) => {
              const nextIndex = (currentIndex + snapOffset) % list.length;
              return nextIndex < 0 ? nextIndex + list.length : nextIndex;
            });
          }
          event.currentTarget.releasePointerCapture(event.pointerId);
        }}
        onPointerCancel={() => {
          dragStartX.current = null;
          dragStartTime.current = null;
          setDragOffset(0);
        }}
        style={{ touchAction: "pan-y" }}
      >
        <motion.div
          className="absolute inset-0 [transform-style:preserve-3d]"
          animate={{ x: dragOffset }}
          transition={
            dragOffset === 0
              ? { type: "spring", stiffness: 220, damping: 24, mass: 0.8 }
              : { duration: 0 }
          }
        >
          {slots.map((s) => (
            <motion.button
              key={s.key}
              type="button"
              initial={{ opacity: 0, y: 24, scale: 0.92 }}
              animate={{
                x: s.offset * CARD_STEP,
                y: s.offset * s.offset * 12 - 150,
                z: -Math.abs(s.offset) * 90,
                scale: 1 - Math.abs(s.offset) * 0.08,
                rotateY: -s.offset * 18,
                rotateZ: s.offset * 2.5,
                opacity: 1 - Math.abs(s.offset) * 0.22,
              }}
              transition={{
                type: "spring",
                stiffness: 180,
                damping: 22,
                mass: 0.8,
              }}
              onClick={() => {
                if (didDrag.current) {
                  didDrag.current = false;
                  return;
                }
                setIndex(s.target);
              }}
              aria-label={s.tech.name}
              className="absolute left-1/2 top-1/2 h-[300px] w-[min(78vw,240px)] cursor-pointer [transform-style:preserve-3d]"
              style={{ marginLeft: "calc(min(39vw, 120px) * -1)" }}
            >
              <CardFace tech={s.tech} active={s.offset === 0} />
            </motion.button>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
});
