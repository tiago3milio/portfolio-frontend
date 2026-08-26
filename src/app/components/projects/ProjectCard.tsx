import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ExternalLink, Github, Star } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import type { Project } from "../../../types/project";

interface ProjectCardProps {
  project: Project;
  index: number;
  admin?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
  onOpenDetails: (project: Project) => void;
}

export const ProjectCard = ({
  project,
  index,
  admin = false,
  onEdit,
  onDelete,
  onOpenDetails,
}: ProjectCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  // Animação 3D Tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
  const rotateX = useTransform(
    mouseYSpring,
    [-0.5, 0.5],
    ["7.5deg", "-7.5deg"],
  );
  const rotateY = useTransform(
    mouseXSpring,
    [-0.5, 0.5],
    ["-7.5deg", "7.5deg"],
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Evita calcular o tilt em ecrãs touch/mobile para poupar processamento
    if (window.innerWidth < 768) return;

    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const hasLinks = Boolean(project.gitHubUrl || project.demoUrl);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{ perspective: "1000px" }}
      className="w-full"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full"
      >
        <Card className="group relative overflow-hidden border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] transition-all duration-300 hover:border-cyan-500/50">
          {/* Glow Effect */}
          <motion.div
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-indigo-500/20 opacity-0 blur-xl"
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            style={{ transform: "translateZ(-20px)" }}
          />

          {/* Tag Featured */}
          {project.featured && (
            <div className="absolute right-3 top-3 z-20 sm:right-4 sm:top-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="flex items-center gap-1.5 rounded-full border border-yellow-500/30 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 px-2.5 py-1 backdrop-blur-sm sm:gap-2 sm:px-3 sm:py-1.5"
              >
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="font-mono text-[10px] font-medium text-yellow-400 sm:text-xs">
                  Featured
                </span>
              </motion.div>
            </div>
          )}

          {/* Imagem do Projeto */}
          <div
            className="relative h-48 overflow-hidden sm:h-56"
            style={{ transform: "translateZ(20px)" }}
          >
            {project.thumbnail ? (
              <img
                src={project.thumbnail}
                alt={project.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950">
                <span className="font-mono text-xs text-slate-500">
                  Sem pré-visualização
                </span>
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

            {/* Desktop Hover Actions (Apenas se existirem links) */}
            {hasLinks && (
              <motion.div
                className="absolute inset-0 hidden items-center justify-center gap-3 md:flex"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
                transition={{ duration: 0.3 }}
              >
                {project.gitHubUrl && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-white/20 bg-black/40 backdrop-blur-md hover:bg-white/20 text-white"
                    asChild
                  >
                    <a
                      href={project.gitHubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="mr-2 h-4 w-4" /> Code
                    </a>
                  </Button>
                )}

                {project.demoUrl && (
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-indigo-600 text-slate-950 font-medium"
                    asChild
                  >
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" /> Demo
                    </a>
                  </Button>
                )}
              </motion.div>
            )}
          </div>

          {/* Mobile Actions (Apenas se existirem links) */}
          {hasLinks && (
            <div className="flex gap-2 border-b border-white/10 bg-black/20 p-3 md:hidden">
              {project.gitHubUrl && (
                <Button
                  size="sm"
                  variant="outline"
                  className="min-w-0 flex-1 border-white/10 bg-white/5 text-white hover:border-cyan-500/40 hover:bg-cyan-500/10"
                  asChild
                >
                  <a
                    href={project.gitHubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="mr-2 h-4 w-4" /> Code
                  </a>
                </Button>
              )}

              {project.demoUrl && (
                <Button
                  size="sm"
                  className="min-w-0 flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-indigo-600 text-slate-950 font-medium"
                  asChild
                >
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" /> Demo
                  </a>
                </Button>
              )}
            </div>
          )}

          {/* Conteúdo */}
          <CardContent
            className="relative z-10 p-4 sm:p-6"
            style={{ transform: "translateZ(40px)" }}
          >
            <h3 className="mb-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-lg font-semibold text-transparent sm:text-xl">
              {project.title}
            </h3>

            {project.description && (
              <p className="mb-4 text-sm leading-relaxed text-gray-400 line-clamp-3">
                {project.description}
              </p>
            )}

            {/* Tecnologias */}
            <div className="flex flex-wrap gap-2">
              {Array.isArray(project.technologies) &&
                project.technologies.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="border-white/10 bg-white/5 text-gray-300 transition-all hover:border-cyan-500/30 hover:bg-white/10"
                  >
                    <span className="font-mono text-[11px]">{tag}</span>
                  </Badge>
                ))}
            </div>

            {/* Botão Saber Mais */}
            <Button
              size="sm"
              type="button"
              variant="ghost"
              onClick={(e) => {
                e.stopPropagation();
                onOpenDetails?.(project);
              }}
              className="relative z-20 mt-3 w-full cursor-pointer text-xs text-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-300"
            >
              Saber mais →
            </Button>

            {/* Ações do Admin */}
            {admin && (
              <div className="mt-5 flex flex-col gap-2 border-t border-white/10 pt-4 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onEdit}
                  className="w-full cursor-pointer border-white/10 text-slate-300 hover:border-cyan-500/40 hover:bg-cyan-500/10 sm:w-auto"
                >
                  Editar
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onDelete}
                  className="w-full cursor-pointer border-red-500/20 text-red-400 hover:border-red-500/40 hover:bg-red-500/10 sm:w-auto"
                >
                  Excluir
                </Button>
              </div>
            )}
          </CardContent>

          {/* Corner Accent */}
          <div className="pointer-events-none absolute right-0 top-0 h-24 w-24 bg-gradient-to-br from-cyan-500/10 to-transparent blur-2xl transition-all duration-300 group-hover:from-cyan-500/20" />
        </Card>
      </motion.div>
    </motion.div>
  );
};
