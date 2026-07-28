import { memo } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { SectionTitle } from "../components/SectionTitle";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: "hadil.fekih@example.com",
    href: "mailto:hadil.fekih@example.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/hadil-fekih",
    href: "https://www.linkedin.com/",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/hadilfekih",
    href: "https://github.com/",
  },
];

function ContactImpl() {
  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-4xl px-4">
        <SectionTitle
          eyebrow="Contact"
          title="Let's build something together"
          description="Interested in collaboration or technology opportunities? Feel free to reach out."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {channels.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="glass group flex flex-col rounded-2xl p-5 transition-transform hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan">
                  <c.icon size={18} />
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-muted-foreground transition-colors group-hover:text-cyan"
                />
              </div>
              <div className="mt-4 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                {c.label}
              </div>
              <div className="mt-1 truncate text-sm font-medium text-foreground">
                {c.value}
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="glass mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl p-6 sm:flex-row"
        >
          <div>
            <div className="font-mono text-xs text-cyan">status</div>
            <div className="text-base font-semibold">
              Open to internships, junior roles & collaborations.
            </div>
          </div>
          <a
            href="mailto:hadil.fekih@example.com"
            className="inline-flex items-center gap-2 rounded-lg bg-cyan px-5 py-2.5 text-sm font-semibold text-primary-foreground glow-ring transition-transform hover:-translate-y-0.5"
          >
            <Mail size={16} /> Say hello
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export const Contact = memo(ContactImpl);
