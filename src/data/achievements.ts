export type Achievement = {
  title: string;
  detail: string;
  icon: "GraduationCap" | "Award" | "BookOpen" | "Globe2" | "Trophy";
};

export const achievements: Achievement[] = [
  {
    title: "Bachelor's Degree in Computer Engineering",
    detail: "ISITCom Sousse — IoT & Embedded Systems specialization.",
    icon: "GraduationCap",
  },
  {
    title: "Cisco Networking Basics",
    detail: "Certification covering networking fundamentals.",
    icon: "Award",
  },
  {
    title: "Jupyter Certification",
    detail: "Data science tooling and notebooks.",
    icon: "BookOpen",
  },
  {
    title: "AIESEC Global Volunteer",
    detail: "International volunteer experience.",
    icon: "Globe2",
  },
  {
    title: "IA Night Challenge — 5th Edition",
    detail: "Participation in AI-focused hackathon night.",
    icon: "Trophy",
  },
];
