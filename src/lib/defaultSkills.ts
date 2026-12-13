import type { SkillsSection } from "../types/skills";

export const DEFAULT_SKILLS_SECTION: SkillsSection = {
  subtitle:
    "Tecnologias e ferramentas que utilizo para criar soluções digitais modernas e escaláveis",
  footerNote: "// Sempre a aprender e a explorar novas tecnologias",
  categories: [
    {
      id: "default-frontend",
      title: "Frontend Development",
      order: 0,
      skills: [
        "TypeScript",
        "JavaScript",
        "React",
        "Tailwind CSS",
        "Bootstrap",
        "Vite",
      ],
    },
    {
      id: "default-backend",
      title: "Backend Development",
      order: 1,
      skills: [
        "Node.js",
        "Express",
        "REST APIs",
        "PHP",
        "Yii2",
        "Microservices",
      ],
    },
    {
      id: "default-database",
      title: "Database & Storage",
      order: 2,
      skills: ["MySQL", "MariaDB", "SQL Server", "MongoDB", "Supabase"],
    },
    {
      id: "default-devops",
      title: "DevOps & Tools",
      order: 3,
      skills: ["Git", "Docker", "CI/CD", "GitHub Actions", "Linux", "Bash"],
    },
    {
      id: "default-cloud",
      title: "Cloud & Infrastructure",
      order: 4,
      skills: ["Vercel", "Netlify", "Digital Ocean", "CDN", "DNS"],
    },
    {
      id: "default-design",
      title: "Design & UX",
      order: 5,
      skills: [
        "Figma",
        "UI/UX Design",
        "Responsive Design",
        "Accessibility",
        "Design Systems",
      ],
    },
  ],
};
