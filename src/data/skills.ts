export type SkillCategory = {
  title: string;
  icon: "Code2" | "Globe" | "Smartphone" | "Cpu" | "Database" | "Wrench";
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    icon: "Code2",
    skills: ["C", "Python", "Java", "JavaScript", "TypeScript"],
  },
  {
    title: "Web Development",
    icon: "Globe",
    skills: ["React", "Node.js", "Express", "HTML/CSS", "Tailwind CSS"],
  },
  {
    title: "Mobile Development",
    icon: "Smartphone",
    skills: ["Flutter", "Android Studio"],
  },
  {
    title: "Embedded Systems",
    icon: "Cpu",
    skills: ["Arduino", "ESP32", "Raspberry Pi", "Sensors", "MQTT"],
  },
  {
    title: "Databases",
    icon: "Database",
    skills: ["MongoDB", "MySQL", "SQL", "Oracle"],
  },
  {
    title: "Tools",
    icon: "Wrench",
    skills: ["Git", "GitHub", "Packet Tracer", "Arduino IDE"],
  },
];
