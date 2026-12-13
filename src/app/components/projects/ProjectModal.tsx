import { useEffect, useState } from "react";
import {
  Code2,
  ExternalLink,
  EyeOff,
  FileText,
  FolderKanban,
  Github,
  Globe,
  Image as ImageIcon,
  Link2,
  Star,
  X,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../ui/button";
import {
  projectSchema,
  type ProjectFormData,
} from "../../schemas/project-schema";
import type { Project } from "../../../types/project";

interface ProjectModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: ProjectFormData) => void;
  isSubmitting?: boolean;
  initialData?: Project | null;
}

const inputClass =
  "h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-white/20 focus:border-violet-500/50 focus:bg-white/[0.06] focus:ring-4 focus:ring-violet-500/10";
const textareaClass =
  "w-full resize-y rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-white/20 focus:border-violet-500/50 focus:bg-white/[0.06] focus:ring-4 focus:ring-violet-500/10";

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
      {hint && <p className="mt-1.5 text-[11px] text-slate-500">{hint}</p>}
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
      status: "PUBLISHED",
      thumbnail: undefined,
    },
  });

  const title = watch("title");
  const status = watch("status");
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

  useEffect(() => {
    if (!open) return;

    if (initialData) {
      let techString = "";
      if (Array.isArray(initialData.technologies)) {
        techString = initialData.technologies.join(", ");
      } else if (typeof initialData.technologies === "string") {
        techString = initialData.technologies;
      }

      reset({
        title: initialData.title || "",
        slug: initialData.slug || "",
        description: initialData.description || "",
        content: initialData.content || "",
        gitHubUrl: initialData.gitHubUrl || "",
        demoUrl: initialData.demoUrl || "",
        technologies: techString,
        featured: initialData.featured || false,
        status: initialData.status || "PUBLISHED",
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
        status: "PUBLISHED",
      });
    }
  }, [open, initialData, reset]);

  useEffect(() => {
    if (!isEditing) {
      setValue("slug", title ? slugify(title) : "");
    }
  }, [title, isEditing, setValue]);

  if (!open) return null;

  const displayedPreview = thumbnailPreview || initialData?.thumbnail || null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      <button
        type="button"
        aria-label="Fechar modal"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-sm"
      />

      <div className="relative z-10 flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#24293a] bg-[#10131a] shadow-[0_25px_80px_rgba(0,0,0,0.6)]">
        <div className="pointer-events-none absolute -right-32 -top-32 h-64 w-64 rounded-full bg-violet-500/15 blur-3xl" />

        {/* Header */}
        <div className="relative flex shrink-0 items-center justify-between border-b border-[#1e2230] px-5 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/15">
              <FolderKanban className="h-5 w-5 text-violet-400" />
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-lg font-semibold text-white">
                {isEditing ? "Editar projeto" : "Novo projeto"}
              </h2>
              <p className="mt-0.5 truncate text-xs text-slate-500">
                {isEditing
                  ? "Atualize as informações e visibilidade do projeto."
                  : "Adicione um novo projeto ao seu portfolio."}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="ml-4 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-white/5 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="overflow-y-auto px-5 py-5 sm:px-6">
            <div className="space-y-5">
              {/* Publicação / Status */}
              <div>
                <SectionHeader
                  title="Estado de publicação"
                  description="Escolha se o projeto fica visível no portfólio público ou guardado como rascunho."
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() =>
                      setValue("status", "PUBLISHED", { shouldDirty: true })
                    }
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-left transition ${
                      status === "PUBLISHED"
                        ? "border-emerald-500/40 bg-emerald-500/10 text-white"
                        : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-200"
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        status === "PUBLISHED"
                          ? "bg-emerald-500/20 text-emerald-400"
                          : "bg-white/5 text-slate-500"
                      }`}
                    >
                      <Globe className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium">Publicado</p>
                      <p className="text-xs text-slate-500">
                        Visível no portfólio público
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setValue("status", "DRAFT", { shouldDirty: true })
                    }
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-left transition ${
                      status === "DRAFT"
                        ? "border-amber-500/40 bg-amber-500/10 text-white"
                        : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-200"
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        status === "DRAFT"
                          ? "bg-amber-500/20 text-amber-400"
                          : "bg-white/5 text-slate-500"
                      }`}
                    >
                      <EyeOff className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium">Rascunho</p>
                      <p className="text-xs text-slate-500">
                        Visível apenas no painel admin
                      </p>
                    </div>
                  </button>
                </div>
              </div>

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
                    hint="Identificador único na URL."
                  >
                    <input
                      {...register("slug")}
                      placeholder="e-commerce-platform"
                      className={inputClass}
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
                  rows={5}
                  placeholder="Descreva detalhadamente o projeto, arquitetura e resultados..."
                  className={textareaClass}
                />
              </Field>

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

              {/* Thumbnail */}
              <Field
                label="Thumbnail"
                icon={<ImageIcon className="h-4 w-4" />}
                error={errors.thumbnail?.message}
                hint="JPG, PNG ou WebP. Máximo 5MB."
              >
                <label className="group relative block cursor-pointer overflow-hidden rounded-xl border border-dashed border-white/10 bg-white/[0.03] transition hover:border-violet-500/40 hover:bg-violet-500/[0.04]">
                  {displayedPreview ? (
                    <div className="relative h-52 w-full">
                      <img
                        src={displayedPreview}
                        alt="Preview da thumbnail"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition group-hover:opacity-100">
                        <span className="rounded-lg border border-white/10 bg-black/60 px-4 py-2 text-sm text-white backdrop-blur-sm">
                          Alterar imagem
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex min-h-48 flex-col items-center justify-center px-6 text-center">
                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/15">
                        <ImageIcon className="h-6 w-6 text-violet-400" />
                      </div>
                      <p className="text-sm font-medium text-slate-200">
                        Selecionar imagem
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Clique para escolher uma imagem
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
              <label className="group flex cursor-pointer items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-violet-500/30 hover:bg-violet-500/[0.04]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-500/15">
                  <Star className="h-4 w-4 text-violet-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-200">
                    Projeto em destaque
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Mostrar este projeto com selo de destaque no portfolio.
                  </p>
                </div>
                <input
                  type="checkbox"
                  {...register("featured")}
                  className="h-4 w-4 shrink-0 rounded border-white/20 bg-white/5 text-violet-500 accent-violet-500 focus:ring-violet-500/20"
                />
              </label>
            </div>
          </div>

          {/* Footer */}
          <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-[#1e2230] bg-[#10131a] px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="w-full cursor-pointer border-white/10 bg-transparent text-slate-200 hover:bg-white/5 hover:text-white sm:w-auto"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full cursor-pointer bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-lg shadow-violet-500/15 transition hover:from-violet-600 hover:to-indigo-600 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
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
