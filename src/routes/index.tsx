import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FloatingSocialBar } from "../components/FloatingSocialBar";
import { Navbar } from "../components/Navbar";
import { Preloader } from "../components/Preloader";
import { Hero } from "../sections/Hero";
import { About } from "../sections/About";
import { Journey } from "../sections/Journey";
import { Skills } from "../sections/Skills";

// Below-the-fold sections are code-split to keep initial JS lean.
const Projects = lazy(() => import("../sections/Projects").then((m) => ({ default: m.Projects })));
const Experience = lazy(() => import("../sections/DevelopmentProcess").then((m) => ({ default: m.Experience })));
const Achievements = lazy(() =>
  import("../sections/Achievements").then((m) => ({ default: m.Achievements })),
);
const PersonalSide = lazy(() =>
  import("../sections/PersonalSide").then((m) => ({ default: m.PersonalSide })),
);
const Contact = lazy(() => import("../sections/Contact").then((m) => ({ default: m.Contact })));
const Footer = lazy(() => import("../components/Footer").then((m) => ({ default: m.Footer })));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Hadil Fekih — Computer Engineer · IoT & Embedded Systems",
      },
      {
        name: "description",
        content:
          "Portfolio of Hadil Fekih, Computer Engineering graduate specialized in IoT and Embedded Systems. Projects in software, connected devices, and intelligent systems.",
      },
      {
        property: "og:title",
        content: "Hadil Fekih — Computer Engineer · IoT & Embedded Systems",
      },
      {
        property: "og:description",
        content:
          "Digital Technology Lab: software, embedded systems, and connected projects by Hadil Fekih.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

const sectionFallback = <div className="min-h-[40vh]" aria-hidden />;

function Portfolio() {
  const [bootComplete, setBootComplete] = useState(false);
  const completeBoot = useCallback(() => setBootComplete(true), []);

  return (
    <div className="min-h-screen">
      <AnimatePresence mode="wait">
        {!bootComplete ? <Preloader onComplete={completeBoot} /> : null}
      </AnimatePresence>
      {bootComplete ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35 }}
        >
          <Navbar />
          <FloatingSocialBar />
          <main>
            <Hero bootComplete={bootComplete} />
            <About />
            <Journey />
            <Skills />
            <Suspense fallback={sectionFallback}>
              <Projects />
            </Suspense>
            <Suspense fallback={sectionFallback}>
              <Experience />
            </Suspense>
            <Suspense fallback={sectionFallback}>
              <Achievements />
            </Suspense>
            <Suspense fallback={sectionFallback}>
              <PersonalSide />
            </Suspense>
            <Suspense fallback={sectionFallback}>
              <Contact />
            </Suspense>
          </main>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </motion.div>
      ) : null}
    </div>
  );
}
