export type Project = {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  category: "Mobile" | "IoT" | "Web";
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
    category: "Mobile",
    demo: "#",
    github: "#",
    caseStudy: "#",
  },
  {
    id: "lingeconnect",
    name: "LingeConnect",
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
    category: "IoT",
    demo: "#",
    github: "#",
    caseStudy: "#",
  },
  {
    id: "memora",
    name: "Memora",
    description:
      "Memora is a web-based flashcard learning platform designed to improve digital learning experiences.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "SQL"],
    category: "Web",
    demo: "#",
    github: "#",
    caseStudy: "#",
  },
];
