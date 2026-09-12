export type Project = {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  category: ("Mobile" | "IoT" | "Web" | "AI")[];
  preview?: string;
  demo?: string;
  github?: string;
  caseStudy?: string;
};

export const projects: Project[] = [
  {
    id: "safetrack",
    name: "SafeTrack",
    description:
      "SafeTrack is a smart monitoring and protection mobile application designed to improve user safety through real-time location tracking, emergency alerts, and intelligent assistance features.",
    technologies: ["Flutter", "Node.js", "MongoDB", "AI"],
    category: ["Mobile", "Web", "AI"],
    preview: "/video/SafeTrack%20-%20Google%20Chrome%202026-05-26%2023-08-14.mp4",
    demo: "/video/safetrack-mobile.mp4",
    github: "#",
  },
  {
    id: "lingeconnect",
    name: "Chrita.tn",
    description:
      "LingeConnect is an IoT-based smart laundry system that automatically protects clothes from weather conditions using sensors and connected devices.",
    technologies: [
      "ESP32-S3",
      "React",
      "Node.js",
      "MQTT",
      "MongoDB",
      "DHT22",
      "Rain Sensor",
      "Servo Motor",
    ],
    category: ["IoT", "Web"],
    preview:"/video/chritademo.mp4",
    demo: "https://chrita-tn.vercel.app ",
    github: "https://github.com/Hadil-fk/chrita.tn",
  },
  {
  id: "portfolio",
  name: "Personal Portfolio",
  category: ["Web"],
  preview:"/video/portfolio.mp4",
  description: "A cinematic, circuit-board themed portfolio built with React, TypeScript, and Framer Motion — featuring boot-sequence animations, 3D carousels, and interactive project showcases.",
  technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  demo: "https://portfoliohadil.vercel.app/",
  github: "https://github.com/Hadil-fk/portfolio_hadil",
}
];
