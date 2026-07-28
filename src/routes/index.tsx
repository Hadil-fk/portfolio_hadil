import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { Navbar } from "../components/Navbar";
import { Hero } from "../sections/Hero";
import { About } from "../sections/About";
import { Journey } from "../sections/Journey";
import { Skills } from "../sections/Skills";

// Below-the-fold sections are code-split to keep initial JS lean.
const Projects = lazy(() =>
  import("../sections/Projects").then((m) => ({ default: m.Projects })),
);
const DevelopmentProcess = lazy(() =>
  import("../sections/DevelopmentProcess").then((m) => ({
    default: m.DevelopmentProcess,
  })),
);
const Achievements = lazy(() =>
  import("../sections/Achievements").then((m) => ({ default: m.Achievements })),
);
const PersonalSide = lazy(() =>
  import("../sections/PersonalSide").then((m) => ({ default: m.PersonalSide })),
);
const Contact = lazy(() =>
  import("../sections/Contact").then((m) => ({ default: m.Contact })),
);
const Footer = lazy(() =>
  import("../components/Footer").then((m) => ({ default: m.Footer })),
);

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
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Journey />
        <Skills />
        <Suspense fallback={sectionFallback}>
          <Projects />
        </Suspense>
        <Suspense fallback={sectionFallback}>
          <DevelopmentProcess />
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
    </div>
  );
}
