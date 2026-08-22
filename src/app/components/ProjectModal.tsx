import { useEffect, useState } from "react";
import {
  Code2,
  ExternalLink,
  FileText,
  FolderKanban,
  Github,
  Image as ImageIcon,
  Link2,
  Star,
  X,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "./ui/button";
import { projectSchema, type ProjectFormData } from "../schemas/project-schema";
import type { Project } from "../../types/project";

interface ProjectModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: ProjectFormData) => void;
  isSubmitting?: boolean;
  initialData?: Project | null; // Support para edição
}

const inputClass =
  "h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-white/20 focus:border-cyan-500/50 focus:bg-white/[0.06] focus:ring-4 focus:ring-cyan-500/10";

const textareaClass =
  "w-full resize-none overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-white/20 focus:border-cyan-500/50 focus:bg-white/[0.06] focus:ring-4 focus:ring-cyan-500/10";

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function Field({
  label,
  icon,
  error,
  hint,
  children,
  className = "",
}: {
  label: string;
  icon?: React.ReactNode;
  error?: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-200">
        {icon && <span className="text-slate-500">{icon}</span>}
        {label}
      </label>
      {children}
      {hint && <p className="mt-1.5 text-[11px] text-slate-600">{hint}</p>}
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}

function SectionHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-4">
      <h3 className="text-sm font-semibold text-white">{title}</h3>
      <p className="mt-1 text-xs text-slate-500">{description}</p>
    </div>
  );
}

export default function ProjectModal({
  open,
  onClose,
  onSubmit,
  isSubmitting = false,
  initialData,
}: ProjectModalProps) {
  const isEditing = Boolean(initialData);
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: "",
      slug: "",
      description: "",
      content: "",
      gitHubUrl: "",
      demoUrl: "",
      technologies: "",
      featured: false,
      thumbnail: undefined,
    },
  });

  const title = watch("title");

  const thumbnail = watch("thumbnail");

  const thumbnailFile =
    thumbnail instanceof FileList && thumbnail.length > 0 ? thumbnail[0] : null;

  useEffect(() => {
    if (!thumbnailFile) {
      setThumbnailPreview(null);
      return;
    }

    const url = URL.createObjectURL(thumbnailFile);
    setThumbnailPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [thumbnailFile]);

  // Atualiza os campos ao abrir o modal para editar ou criar
  useEffect(() => {
    if (open) {
      if (initialData) {
        reset({
          title: initialData.title || "",
          slug: initialData.slug || "",
          description: initialData.description || "",
          content: initialData.content || "",
          gitHubUrl: initialData.gitHubUrl || "",
          demoUrl: initialData.demoUrl || "",
          // Converte o array de tecnologias volta para string separada por vírgula
          technologies: Array.isArray(initialData.technologies)
            ? initialData.technologies.join(", ")
            : "",
          featured: initialData.featured || false,
        });
      } else {
        reset({
          title: "",
          slug: "",
          description: "",
          content: "",
          gitHubUrl: "",
          demoUrl: "",
          technologies: "",
          featured: false,
        });
      }
    }
  }, [open, initialData, reset]);

  // Gera o slug automaticamente com base no título
  useEffect(() => {
    setValue("slug", title ? slugify(title) : "");
  }, [title, setValue]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      <button
        type="button"
        aria-label="Fechar modal"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-sm"
      />

      <div className="relative z-10 flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#10131a] shadow-[0_25px_80px_rgba(0,0,0,0.55)]">
        <div className="pointer-events-none absolute -right-32 -top-32 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />

        {/* Header Dinâmico */}
        <div className="relative flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10">
              <FolderKanban className="h-5 w-5 text-cyan-400" />
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-lg font-semibold text-white">
                {isEditing ? "Editar projeto" : "Novo projeto"}
              </h2>
              <p className="mt-0.5 truncate text-xs text-slate-500">
                {isEditing
                  ? "Atualize as informações do projeto."
                  : "Adicione um novo projeto ao seu portfolio."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="ml-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-white/5 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="overflow-y-auto px-5 py-5 sm:px-6">
            <div className="space-y-5">
              {/* Informações */}
              <div>
                <SectionHeader
                  title="Informações do projeto"
                  description="Informações principais que serão apresentadas no portfolio."
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="Título"
                    icon={<FileText className="h-4 w-4" />}
                    error={errors.title?.message}
                  >
                    <input
                      {...register("title")}
                      placeholder="E-Commerce Platform"
                      className={inputClass}
                    />
                  </Field>

                  <Field
                    label="Slug"
                    icon={<Link2 className="h-4 w-4" />}
                    error={errors.slug?.message}
                    hint="Gerado automaticamente a partir do título."
                  >
                    <input
                      {...register("slug")}
                      readOnly
                      placeholder="e-commerce-platform"
                      className={`${inputClass} cursor-not-allowed text-slate-500`}
                    />
                  </Field>
                </div>
              </div>

              <Field
                label="Descrição"
                icon={<FileText className="h-4 w-4" />}
                error={errors.description?.message}
              >
                <textarea
                  {...register("description")}
                  rows={3}
                  placeholder="Descreva brevemente o projeto..."
                  className={textareaClass}
                />
              </Field>

              <Field
                label="Conteúdo"
                icon={<Code2 className="h-4 w-4" />}
                error={errors.content?.message}
              >
                <textarea
                  {...register("content")}
                  rows={6}
                  placeholder="Descreva detalhadamente o projeto, funcionalidades, arquitetura, desafios..."
                  className={textareaClass}
                />
              </Field>

              {/* Links */}
              <div>
                <SectionHeader
                  title="Links"
                  description="Adicione os links externos do projeto."
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="GitHub"
                    icon={<Github className="h-4 w-4" />}
                    error={errors.gitHubUrl?.message}
                  >
                    <input
                      type="url"
                      {...register("gitHubUrl")}
                      placeholder="https://github.com/..."
                      className={inputClass}
                    />
                  </Field>

                  <Field
                    label="Demo"
                    icon={<ExternalLink className="h-4 w-4" />}
                    error={errors.demoUrl?.message}
                  >
                    <input
                      type="url"
                      {...register("demoUrl")}
                      placeholder="https://..."
                      className={inputClass}
                    />
                  </Field>
                </div>
              </div>

              <Field
                label="Tecnologias"
                icon={<Code2 className="h-4 w-4" />}
                error={errors.technologies?.message}
                hint="Separe as tecnologias por vírgulas."
              >
                <input
                  {...register("technologies")}
                  placeholder="React, Node.js, PostgreSQL"
                  className={inputClass}
                />
              </Field>

              {/*Componente para upload de thumbnail */}
              <Field
                label="Thumbnail"
                icon={<ImageIcon className="h-4 w-4" />}
                error={errors.thumbnail?.message}
                hint="JPG, PNG ou WebP. Máximo 5MB."
              >
                <label className="group relative block cursor-pointer overflow-hidden rounded-xl border border-dashed border-white/10 bg-white/[0.03] transition hover:border-cyan-500/40 hover:bg-cyan-500/[0.03]">
                  {thumbnailPreview ? (
                    <div className="relative h-52 w-full">
                      <img
                        src={thumbnailPreview}
                        alt="Preview da thumbnail"
                        className="h-full w-full object-cover"
                      />

                      <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition group-hover:opacity-100">
                        <span className="rounded-lg border border-white/10 bg-black/40 px-4 py-2 text-sm text-white backdrop-blur-sm">
                          Alterar imagem
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex min-h-52 flex-col items-center justify-center px-6 text-center">
                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10">
                        <ImageIcon className="h-6 w-6 text-cyan-400" />
                      </div>

                      <p className="text-sm font-medium text-slate-200">
                        Selecionar imagem
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        Clique para escolher uma imagem
                      </p>

                      <p className="mt-2 text-[11px] text-slate-600">
                        JPG, PNG ou WebP · Máx. 5MB
                      </p>
                    </div>
                  )}

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    {...register("thumbnail")}
                    className="sr-only"
                  />
                </label>
              </Field>

              {/* Featured */}
              <label className="group flex cursor-pointer items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-yellow-500/20 hover:bg-yellow-500/[0.03]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-yellow-500/10">
                  <Star className="h-4 w-4 text-yellow-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-200">
                    Projeto em destaque
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Mostrar este projeto como destaque no portfolio.
                  </p>
                </div>
                <input
                  type="checkbox"
                  {...register("featured")}
                  className="h-4 w-4 shrink-0 rounded border-white/20 bg-white/5 text-cyan-500 accent-cyan-500 focus:ring-cyan-500/20"
                />
              </label>
            </div>
          </div>

          {/* Footer Dinâmico */}
          <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-white/10 bg-[#10131a] px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="w-full border-white/10 bg-transparent text-slate-200 hover:bg-white/5 hover:text-white sm:w-auto"
            >
              Cancelar
            </Button>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 shadow-lg shadow-cyan-500/10 transition hover:from-cyan-600 hover:to-indigo-600 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {isSubmitting
                ? isEditing
                  ? "A guardar..."
                  : "A criar..."
                : isEditing
                  ? "Guardar alterações"
                  : "Criar projeto"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
