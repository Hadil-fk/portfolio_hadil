import { memo, useCallback, useEffect, useRef } from "react";
import { animate, motion, useMotionValue } from "framer-motion";
import { SectionTitle } from "../components/SectionTitle";
import { CertificationCard, type Certification } from "../components/CertificationCard";

const certifications: Certification[] = [
  {
    file: "claude101certif.png",
    pdf: "/certifications/claude101certif.pdf",
    name: "Claude 101 Certification",
    organization: "Anthropic",
    date: "Aug. 31, 2026",
  },
  {
    file: "claudeCodeCertif.png",
    pdf: "/certifications/claudeCodeCertif.pdf",
    name: "Claude Code Certification",
    organization: "Anthropic",
    date: "Sept. 2, 2026",
  },
  {
    file: "ianight certif.jpg",
    name: "IA Night Challenge",
    organization: "IA Night",
    date: "Feb. 27, 2026",
  },
  {
    file: "networking certif.jpg",
    name: "Networking Certification",
    organization: "Cisco",
    date: "Mar. 26, 2025",
  },
  {
    file: "volunteer certif.jpg",
    name: "Global Volunteer Certificate",
    organization: "AIESEC",
    date: "Aug. 12, 2025",
  },
  {
    file: "nvidiacertif.png",
    pdf: "/certifications/nvidiacertif.pdf",
    name: "Fundamentals of Deep Learning",
    organization: "NVIDIA",
    date: "Nov. 14, 2026",
  },

];

function AchievementsImpl() {
  const trackRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<ReturnType<typeof animate> | null>(null);
  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);
  const hasStartedRef = useRef(false);
  const x = useMotionValue(0);
  const certificationSets = [certifications, certifications];

  const startMarquee = useCallback(() => {
    const loopDistance = trackRef.current?.firstElementChild?.getBoundingClientRect().width;
    if (!loopDistance) return;

    animationRef.current?.stop();
    if (!hasStartedRef.current) {
      x.set(-loopDistance);
      hasStartedRef.current = true;
    }
    const currentX = x.get();
    animationRef.current = animate(x, [currentX, currentX + loopDistance], {
      duration: 32,
      ease: "linear",
      repeat: Infinity,
    });
  }, [x]);

  const pauseMarquee = () => animationRef.current?.stop();

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const resizeObserver = new ResizeObserver(() => {
      if (!isHoveredRef.current && !isFocusedRef.current) startMarquee();
    });
    resizeObserver.observe(track);
    const frame = window.requestAnimationFrame(startMarquee);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      animationRef.current?.stop();
    };
  }, [startMarquee]);

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
    pauseMarquee();
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    if (!isFocusedRef.current) startMarquee();
  };

  const handleFocus = () => {
    isFocusedRef.current = true;
    pauseMarquee();
  };

  const handleBlur = () => {
    isFocusedRef.current = false;
    if (!isHoveredRef.current) startMarquee();
  };

  return (
    <section id="achievements" className="relative overflow-hidden py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <SectionTitle
          eyebrow="Certifications"
          title="Certifications & Credentials"
          description="Continuous learning, verified skills, and technical certifications."
        />

        <div
          className="relative mx-auto mt-14 w-full max-w-[1500px] overflow-hidden py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
          tabIndex={0}
          aria-label="Certifications marquee"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onFocus={handleFocus}
          onBlur={handleBlur}
        >
          <motion.div ref={trackRef} style={{ x }} className="flex w-max">
            {certificationSets.map((certificationSet, setIndex) => (
              <div key={setIndex} className="flex gap-5 pr-5 sm:gap-7 sm:pr-7">
                {certificationSet.map((certification, cardIndex) => (
                  <CertificationCard
                    key={`${certification.file}-${setIndex}-${cardIndex}`}
                    certification={certification}
                  />
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export const Achievements = memo(AchievementsImpl);
