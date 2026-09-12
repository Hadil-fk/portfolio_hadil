import { Github, Linkedin, Mail, type LucideIcon } from "lucide-react";

export type SocialLink = {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
};

export const socialLinks: SocialLink[] = [
  {
    icon: Mail,
    label: "Email",
    value: "fekihhedil9@gmail.com",
    href: "mailto:fekihhedil9@gmail.com?subject=Portfolio%20Contact&body=Hi%20Hadil,%0A%0A",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/hadil-fekih",
    href: "https://www.linkedin.com/in/hadil-fekih03",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/Hadil-fk",
    href: "https://github.com/Hadil-fk",
  },
];
