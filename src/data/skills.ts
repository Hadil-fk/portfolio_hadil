export type SkillCategory = {
  title: string;
  icon: "Code2" | "Database" | "Wrench";
  skills: string[];
};

export type Tech = {
  name: string;
  kind: string;
  category: string;
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: "Code2",
    skills: ["Python", "HTML", "CSS", "JavaScript", "Java", "PHP", "TypeScript"],
  },
  {
    title: "Frameworks",
    icon: "Code2",
    skills: ["React", "Node.js", "Express", "Tailwind CSS", "Flutter", "Android Studio"],
  },
  {
    title: "Databases",
    icon: "Database",
    skills: ["MongoDB", "MySQL", "SQL", "Oracle"],
  },
  {
    title: "Data & IA",
    icon: "Code2",
    skills: ["NumPy", "Pandas", "Jupyter", "LLMs", "RAG"],
  },
  {
    title: "DevOps",
    icon: "Wrench",
    skills: ["Git", "GitHub", "Docker"],
  },
  {
    title: "Tech & Others",
    icon: "Wrench",
    skills: ["IOT", "Packet Tracer", "Arduino IDE", "Kali Linux", "LaTeX", "StarUML"],
  },
];

export const techCategories = skillCategories.map((category) => category.title);

const uniqueTechnologies = new Map<string, Tech>();

for (const category of skillCategories) {
  for (const name of category.skills) {
    const key = name.trim().toLowerCase();

    if (!uniqueTechnologies.has(key)) {
      uniqueTechnologies.set(key, {
        name,
        kind: category.title,
        category: category.title,
      });
    }
  }
}

export const technologies = [...uniqueTechnologies.values()];
