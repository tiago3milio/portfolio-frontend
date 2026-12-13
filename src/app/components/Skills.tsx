import { motion } from "motion/react";
import { Badge } from "./ui/badge";
import {
  Layers,
  Server,
  Wrench,
  Database,
  Cloud,
  Sparkles,
  Code2,
} from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { usePublicProfile } from "../../hooks/useUser";

export function Skills() {
  const { data: profile } = usePublicProfile();
  const featuredStack = profile?.techStack ?? [];

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: Layers,
      color: "cyan",
      gradient: "from-cyan-500 to-blue-500",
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
      title: "Backend Development",
      icon: Server,
      color: "purple",
      gradient: "from-blue-500 to-indigo-500",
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
      title: "Database & Storage",
      icon: Database,
      color: "blue",
      gradient: "from-blue-500 to-cyan-500",
      skills: ["MySQL", "MariaDB", "SQL Server", "MongoDB", "Supabase"],
    },
    {
      title: "DevOps & Tools",
      icon: Wrench,
      color: "amber",
      gradient: "from-amber-500 to-orange-500",
      skills: ["Git", "Docker", "CI/CD", "GitHub Actions", "Linux", "Bash"],
    },
    {
      title: "Cloud & Infrastructure",
      icon: Cloud,
      color: "indigo",
      gradient: "from-indigo-500 to-purple-500",
      skills: ["Vercel", "Netlify", "Digital Ocean", "CDN", "DNS"],
    },
    {
      title: "Design & UX",
      icon: Sparkles,
      color: "violet",
      gradient: "from-indigo-500 to-blue-500",
      skills: [
        "Figma",
        "UI/UX Design",
        "Responsive Design",
        "Accessibility",
        "Design Systems",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 lg:py-32 relative px-4 sm:px-6 md:px-12 lg:px-24"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(168,85,247,0.05),transparent_50%)]" />

      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="text-cyan-400 font-mono text-sm">02.</span>
            <div className="h-px bg-gradient-to-r from-cyan-500/50 to-transparent flex-1" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-4xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Stack
            </span>{" "}
            Tecnológico
          </h2>
          <p className="text-gray-400 text-base max-w-2xl">
            Tecnologias e ferramentas que utilizo para criar soluções digitais
            modernas e escaláveis
          </p>
        </motion.div>

        {/* Custom Stack Highlight from CMS */}
        {featuredStack.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 max-w-6xl mx-auto rounded-2xl border border-cyan-500/20 bg-white/[0.03] p-6"
          >
            <div className="mb-4 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400">
              <Code2 className="h-4 w-4" />
              Stack Principal
            </div>
            <div className="flex flex-wrap gap-2">
              {featuredStack.map((tech) => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className="border-cyan-500/25 bg-cyan-500/10 text-cyan-200 px-3 py-1"
                >
                  <span className="font-mono text-xs">{tech}</span>
                </Badge>
              ))}
            </div>
          </motion.div>
        )}

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card className="bg-gradient-to-br from-white/5 to-white/[0.02] border-white/10 hover:border-cyan-500/30 transition-all duration-300 h-full group relative overflow-hidden">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                    />

                    <CardContent className="p-6 relative">
                      <div className="flex items-center gap-4 mb-6">
                        <motion.div
                          className={`w-12 h-12 bg-gradient-to-br ${category.gradient} rounded-xl flex items-center justify-center`}
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.6 }}
                        >
                          <Icon className="w-6 h-6 text-white" />
                        </motion.div>
                        <h3 className="font-semibold text-lg group-hover:text-cyan-400 transition-colors">
                          {category.title}
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill, skillIndex) => (
                          <motion.div
                            key={skill}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{
                              delay: index * 0.1 + skillIndex * 0.05,
                            }}
                            whileHover={{ scale: 1.1, y: -2 }}
                          >
                            <Badge
                              variant="secondary"
                              className="bg-white/5 hover:bg-white/10 border-white/10 hover:border-cyan-500/30 text-gray-300 hover:text-cyan-400 transition-all duration-300"
                            >
                              <span className="font-mono text-xs">{skill}</span>
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>

                    <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-cyan-500/5 to-transparent group-hover:from-cyan-500/10 transition-colors duration-300" />
                  </Card>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-500 font-mono text-sm">
            // Sempre a aprender e a explorar novas tecnologias
          </p>
        </motion.div>
      </div>
    </section>
  );
}
