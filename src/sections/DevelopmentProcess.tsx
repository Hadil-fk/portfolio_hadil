import { memo } from "react";
import { motion } from "framer-motion";
import { BriefcaseBusiness, Globe2, UsersRound, type LucideIcon } from "lucide-react";
import { SectionTitle } from "../components/SectionTitle";

type Experience = {
  role: string;
  organization: string;
  dates: string;
  logo?: string;
  category: "Professional experience" | "Volunteering" | "Leadership";
  description: string;
  icon: LucideIcon;
};

const experiences: Experience[] = [
  {
    role: "Event Manager",
    organization: "ISITAI Club — ISITCOM",
    dates: "01/10/2026 – Present",
    logo: "/isitailogo.png",
    category: "Leadership",
    description:
      "Experience in event planning, organization, coordination, teamwork, and leadership.",
    icon: UsersRound,
  },
  {
    role: "PFE Intern",
    organization: "SOTUPUB",
    dates: "01/02/2026 – 31/05/2026",
    logo: "/sotupublogo.jpg",
    category: "Professional experience",
    description:
      "Final-year graduation internship with professional development, technical contributions, and real-world project experience.",
    icon: BriefcaseBusiness,
  },
  {
    role: "Web Designer — Volunteer Intern",
    organization: "AIESEC",
    dates: "01/07/2025 – 15/08/2025",
    logo: "/aiseclogo.png",
    category: "Volunteering",
    description:
      "International volunteering experience focused on web design, collaboration, and cross-cultural teamwork.",
    icon: Globe2,
  }
];

function ExperienceImpl() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="Experience"
          title="Experience & Leadership"
          description="Professional, volunteer, and leadership experiences that shaped my work."
        />

        <div className="relative mx-auto mt-12 max-w-4xl">
          <div className="absolute bottom-8 left-5 top-8 w-px bg-gradient-to-b from-cyan/0 via-cyan/40 to-cyan/0 sm:left-7" />
          <div className="space-y-5 sm:space-y-7">
            {experiences.map((experience, index) => {
              const Icon = experience.icon;
              return (
                <motion.article
                  key={experience.organization}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
                  className="group relative pl-12 sm:pl-16"
                >
                  <span className="absolute left-0 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-cyan/40 bg-background text-cyan shadow-[0_0_22px_-8px_var(--cyan-glow)] sm:left-2 sm:h-11 sm:w-11">
                    <Icon size={18} />
                  </span>
                  <div className="glass rounded-2xl border border-border/70 p-5 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-cyan/40 group-hover:shadow-[0_18px_50px_-30px_var(--cyan-glow)] sm:p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-cyan/25 bg-background/70 p-1.5 sm:h-14 sm:w-14">
                          {experience.logo ? (
                            <img
                              src={experience.logo}
                              alt={`${experience.organization} logo`}
                              className="h-full w-full object-contain"
                            />
                          ) : (
                            <span
                              aria-label={`${experience.organization} monogram`}
                              className="px-1 text-center font-mono text-[10px] font-semibold tracking-wide text-cyan sm:text-xs"
                            >
                            </span>
                          )}
                        </div>
                        <div>
                          <span className="inline-flex rounded-full border border-cyan/25 bg-cyan/5 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-cyan sm:text-[10px]">
                            {experience.category}
                          </span>
                          <h3 className="mt-2 text-base font-semibold text-foreground sm:text-lg">
                            {experience.role}
                          </h3>
                          <p className="mt-1 text-sm text-cyan">{experience.organization}</p>
                        </div>
                      </div>
                      <span className="pl-16 font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:pl-0 sm:pt-1">
                        {experience.dates}
                      </span>
                    </div>
                    <p className="mt-4 pl-16 text-sm leading-relaxed text-muted-foreground sm:pl-[4.5rem]">
                      {experience.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export const Experience = memo(ExperienceImpl);
