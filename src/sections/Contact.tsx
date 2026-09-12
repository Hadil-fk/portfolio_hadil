import { memo } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Send } from "lucide-react";
import { SectionTitle } from "../components/SectionTitle";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { socialLinks } from "../data/socialLinks";

const subjects = [
  "Internship",
  "Alternance",
  "Collaboration",
  "Freelance mission",
  "First role",
  "Other",
];

function ContactImpl() {
  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-4xl px-4">
        <SectionTitle
          eyebrow="Contact"
          title="Let's build something together"
          description="An internship, a work-study program, a first job, or a freelance project? Let's talk—I reply to all messages within 24 hours.
"
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {socialLinks.map((c, i) => (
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
              <div className="mt-1 truncate text-sm font-medium text-foreground">{c.value}</div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="glass mt-8 rounded-2xl p-6"
        >


          <form
            action="https://formsubmit.co/fekihhedil9@gmail.com"
            method="POST"
            className="mt-6 grid grid-cols-1 gap-4"
          >
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_subject" value="New portfolio contact" />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-foreground">
                Name
                <Input
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  className="h-11 bg-background/40"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-foreground">
                Email
                <Input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  className="h-11 bg-background/40"
                />
              </label>
            </div>

            <label className="grid gap-2 text-sm font-medium text-foreground">
              Subject
              <select
                name="subject"
                required
                defaultValue=""
                className="flex h-11 w-full rounded-md border border-input bg-background/40 px-3 py-2 text-sm text-foreground shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="" disabled>
                  Select a subject
                </option>
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 text-sm font-medium text-foreground">
              Message
              <Textarea
                name="message"
                placeholder="Tell me about your opportunity or project..."
                required
                className="min-h-36 resize-y bg-background/40"
              />
            </label>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button
                type="submit"
                className="h-11 bg-cyan px-5 font-semibold text-primary-foreground glow-ring transition-transform hover:-translate-y-0.5 hover:bg-cyan/90"
              >
                <Send size={16} /> Submit
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export const Contact = memo(ContactImpl);
