import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  GripVertical,
  Info,
  Layers,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  Type,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { isAxiosError } from "axios";

import { useSkillMutations, useSkills } from "../../../hooks/useSkills";
import {
  skillSectionFormSchema,
  type SkillSectionFormData,
} from "../../schemas/skills-schema";
import type { SkillCategory } from "../../../types/skills";

const inputClass =
  "h-11 w-full rounded-xl border border-[#24293a] bg-[#0e1118] px-4 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-[#323850] focus:border-violet-500/60 focus:ring-4 focus:ring-violet-500/10";
const textareaClass =
  "w-full resize-y rounded-xl border border-[#24293a] bg-[#0e1118] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-[#323850] focus:border-violet-500/60 focus:ring-4 focus:ring-violet-500/10";

function extractErrorMessage(error: unknown, fallback: string) {
  if (isAxiosError<{ message?: unknown }>(error)) {
    const msg = error.response?.data?.message;
    if (typeof msg === "string") return msg;
    if (Array.isArray(msg) && msg[0]?.message) return String(msg[0].message);
  }
  return error instanceof Error ? error.message : fallback;
}

export default function SkillsPage() {
  const { data: section, isLoading, isError, isFetching, refetch } = useSkills();
  const {
    updateSection,
    createCategory,
    updateCategory,
    removeCategory,
    reorderCategories,
  } = useSkillMutations();

  // New category form state
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newSkillsInput, setNewSkillsInput] = useState("");

  // Category drag-and-drop state
  const [draggedCategoryId, setDraggedCategoryId] = useState<string | null>(
    null,
  );
  const [dragOverCategoryId, setDragOverCategoryId] = useState<string | null>(
    null,
  );

  // Section text form
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<SkillSectionFormData>({
    resolver: zodResolver(skillSectionFormSchema),
    defaultValues: {
      subtitle: "",
      footerNote: "",
    },
  });

  useEffect(() => {
    if (!section) return;
    reset({
      subtitle: section.subtitle,
      footerNote: section.footerNote,
    });
  }, [section, reset]);

  const categories = section?.categories ?? [];

  const handleSaveSectionTexts = async (data: SkillSectionFormData) => {
    try {
      await updateSection.mutateAsync(data);
      toast.success("Textos da secção guardados com sucesso!");
    } catch (error) {
      toast.error("Erro ao guardar textos da secção", {
        description: extractErrorMessage(error, "Tente novamente."),
      });
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const title = newTitle.trim();
    if (title.length < 2) {
      toast.error("O título da categoria deve ter pelo menos 2 caracteres.");
      return;
    }

    const parsedSkills = newSkillsInput
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    try {
      await createCategory.mutateAsync({
        title,
        skills: parsedSkills,
      });
      setNewTitle("");
      setNewSkillsInput("");
      setIsCreating(false);
      toast.success(`Categoria "${title}" criada com sucesso!`);
    } catch (error) {
      toast.error("Erro ao criar categoria", {
        description: extractErrorMessage(error, "Tente novamente."),
      });
    }
  };

  const persistCategoryOrder = async (nextCategories: SkillCategory[]) => {
    try {
      await reorderCategories.mutateAsync(nextCategories.map((c) => c.id));
      toast.success("Ordem das categorias atualizada!");
    } catch (error) {
      toast.error("Erro ao reordenar categorias", {
        description: extractErrorMessage(error, "Tente novamente."),
      });
    }
  };

  const handleMoveCategory = async (
    index: number,
    direction: "up" | "down",
  ) => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= categories.length) return;

    const updated = [...categories];
    const [moved] = updated.splice(index, 1);
    updated.splice(targetIndex, 0, moved);
    await persistCategoryOrder(updated);
  };

  const handleDropCategory = async (targetId: string) => {
    if (!draggedCategoryId || draggedCategoryId === targetId) {
      setDraggedCategoryId(null);
      setDragOverCategoryId(null);
      return;
    }

    const fromIndex = categories.findIndex((c) => c.id === draggedCategoryId);
    const toIndex = categories.findIndex((c) => c.id === targetId);
    setDraggedCategoryId(null);
    setDragOverCategoryId(null);

    if (fromIndex === -1 || toIndex === -1) return;

    const updated = [...categories];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, moved);
    await persistCategoryOrder(updated);
  };

  const handleUpdateCategoryTitle = async (
    category: SkillCategory,
    nextTitle: string,
  ) => {
    const trimmed = nextTitle.trim();
    if (trimmed.length < 2) {
      toast.error("O título deve ter pelo menos 2 caracteres.");
      return false;
    }
    if (trimmed === category.title) return true;

    try {
      await updateCategory.mutateAsync({
        id: category.id,
        payload: { title: trimmed },
      });
      toast.success("Título da categoria atualizado!");
      return true;
    } catch (error) {
      toast.error("Erro ao atualizar título", {
        description: extractErrorMessage(error, "Tente novamente."),
      });
      return false;
    }
  };

  const handleUpdateCategorySkills = async (
    category: SkillCategory,
    nextSkills: string[],
    successMessage: string,
  ) => {
    try {
      await updateCategory.mutateAsync({
        id: category.id,
        payload: { skills: nextSkills },
      });
      toast.success(successMessage);
    } catch (error) {
      toast.error("Erro ao atualizar tecnologias", {
        description: extractErrorMessage(error, "Tente novamente."),
      });
    }
  };

  const handleDeleteCategory = async (category: SkillCategory) => {
    if (
      !confirm(
        `Tem a certeza que deseja eliminar a categoria "${category.title}" e todas as suas tecnologias?`,
      )
    ) {
      return;
    }

    try {
      await removeCategory.mutateAsync(category.id);
      toast.success(`Categoria "${category.title}" eliminada!`);
    } catch (error) {
      toast.error("Erro ao eliminar categoria", {
        description: extractErrorMessage(error, "Tente novamente."),
      });
    }
  };

  if (isLoading) {
    return (
      <section className="mx-auto w-full max-w-6xl space-y-6">
        <div className="h-52 animate-pulse rounded-2xl border border-[#1e2230] bg-[#13161e]" />
        <div className="grid gap-4 md:grid-cols-2">
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-48 animate-pulse rounded-2xl border border-[#1e2230] bg-[#13161e]"
            />
          ))}
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="mx-auto w-full max-w-6xl">
        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-red-500/25 bg-red-500/10 p-8 text-center">
          <p className="text-sm text-red-300">
            Não foi possível carregar os dados da secção Stack Tecnológico.
          </p>
          <button
            type="button"
            disabled={isFetching}
            onClick={() => refetch()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-red-400/30 bg-red-500/15 px-4 py-2 text-xs font-medium text-red-200 transition hover:bg-red-500/25 disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isFetching ? "animate-spin" : ""}`}
            />
            {isFetching ? "A tentar novamente..." : "Tentar novamente"}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-6xl space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Stack Tecnológico
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            Gira os textos, categorias e tecnologias exibidas na secção de
            competências do portfólio público.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreating((prev) => !prev)}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-violet-500/15 transition hover:from-violet-600 hover:to-indigo-600 sm:w-auto"
        >
          <Plus className="h-4 w-4" />
          Nova categoria
        </button>
      </div>

      {/* Info callout preserving Stack Principal separation */}
      <div className="flex items-start gap-3 rounded-2xl border border-violet-500/20 bg-violet-500/[0.06] px-4 py-3 text-xs text-slate-300">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
        <p className="leading-relaxed">
          Os ícones, estilos e animações da secção são mantidos automaticamente
          pelo tema do portfólio. A lista{" "}
          <strong className="text-white">Stack Tecnológica Principal</strong>{" "}
          continua independente e editável em{" "}
          <Link
            to="/admin/profile"
            className="font-medium text-violet-300 underline underline-offset-2 hover:text-violet-200"
          >
            Perfil & CV
          </Link>
          .
        </p>
      </div>

      {/* Section Texts Form */}
      <form
        onSubmit={handleSubmit(handleSaveSectionTexts)}
        className="rounded-2xl border border-[#1e2230] bg-[#13161e] p-5 sm:p-6"
      >
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
            <Type className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-white">
              Textos da Secção
            </h2>
            <p className="text-xs text-slate-500">
              Subtítulo apresentado abaixo do cabeçalho e frase final da secção.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="skills-subtitle"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              Subtítulo da secção
            </label>
            <textarea
              id="skills-subtitle"
              rows={2}
              {...register("subtitle")}
              placeholder="Tecnologias e ferramentas que utilizo para criar soluções digitais modernas e escaláveis"
              className={textareaClass}
            />
            {errors.subtitle && (
              <p className="mt-1 text-xs text-red-400">
                {errors.subtitle.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="skills-footer-note"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              Frase no final da secção
            </label>
            <input
              id="skills-footer-note"
              type="text"
              {...register("footerNote")}
              placeholder="// Sempre a aprender e a explorar novas tecnologias"
              className={`${inputClass} font-mono`}
            />
            {errors.footerNote && (
              <p className="mt-1 text-xs text-red-400">
                {errors.footerNote.message}
              </p>
            )}
          </div>

          <div className="flex flex-col-reverse items-stretch justify-between gap-3 border-t border-[#1e2230] pt-4 sm:flex-row sm:items-center">
            <p className="text-xs text-slate-500">
              {isDirty
                ? "Existem alterações nos textos por guardar."
                : "Textos sincronizados com o portfólio público."}
            </p>

            <button
              type="submit"
              disabled={updateSection.isPending || !isDirty}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-5 py-2.5 text-xs font-medium text-white shadow-lg shadow-violet-500/15 transition hover:from-violet-600 hover:to-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {updateSection.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {updateSection.isPending ? "A guardar..." : "Guardar textos"}
            </button>
          </div>
        </div>
      </form>

      {/* Create New Category Card */}
      {isCreating && (
        <form
          onSubmit={handleCreateCategory}
          className="rounded-2xl border border-violet-500/35 bg-[#13161e] p-5 shadow-xl shadow-violet-500/5 sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                <Plus className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-white">
                  Nova categoria de competências
                </h2>
                <p className="text-xs text-slate-500">
                  Defina o título e adicione tecnologias iniciais (opcional).
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsCreating(false)}
              aria-label="Fechar formulário"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/5 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Título da categoria
              </label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Ex.: Mobile & Cross-Platform"
                className={inputClass}
                autoFocus
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Tecnologias iniciais (separadas por vírgula)
              </label>
              <input
                type="text"
                value={newSkillsInput}
                onChange={(e) => setNewSkillsInput(e.target.value)}
                placeholder="Ex.: React Native, Expo, Flutter"
                className={inputClass}
              />
            </div>
          </div>

          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setIsCreating(false);
                setNewTitle("");
                setNewSkillsInput("");
              }}
              className="cursor-pointer rounded-xl border border-[#262b3d] bg-[#181c28] px-4 py-2 text-xs font-medium text-slate-300 transition hover:text-white"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={createCategory.isPending}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-5 py-2 text-xs font-medium text-white transition hover:from-violet-600 hover:to-indigo-600 disabled:opacity-50"
            >
              {createCategory.isPending ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Plus className="h-3.5 w-3.5" />
              )}
              {createCategory.isPending ? "A criar..." : "Criar categoria"}
            </button>
          </div>
        </form>
      )}

      {/* Categories List */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-white">
              Categorias de competências
            </h2>
            <span className="rounded-md border border-[#24293a] bg-[#181c28] px-2 py-0.5 font-mono text-xs text-slate-400">
              {categories.length}
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-500">
            {reorderCategories.isPending && (
              <span className="text-violet-400">A guardar ordem...</span>
            )}
            <span>
              Arraste ou use ↑ / ↓ nas categorias e ← / → nas tecnologias.
            </span>
          </div>
        </div>

        {categories.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#262b3d] bg-[#13161e]/60 px-6 py-14 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
              <Layers className="h-6 w-6" />
            </div>
            <p className="mt-4 text-sm font-medium text-slate-200">
              Nenhuma categoria configurada
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Adicione categorias de competências para personalizar a secção
              Stack Tecnológico.
            </p>
            <button
              type="button"
              onClick={() => setIsCreating(true)}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-4 py-2 text-xs font-medium text-white transition hover:from-violet-600 hover:to-indigo-600"
            >
              <Plus className="h-3.5 w-3.5" />
              Criar primeira categoria
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {categories.map((category, index) => (
              <SkillCategoryEditorCard
                key={category.id}
                category={category}
                index={index}
                total={categories.length}
                isDragging={draggedCategoryId === category.id}
                isDragOver={
                  dragOverCategoryId === category.id &&
                  draggedCategoryId !== category.id
                }
                isBusy={
                  updateCategory.isPending ||
                  removeCategory.isPending ||
                  reorderCategories.isPending
                }
                onDragStart={() => setDraggedCategoryId(category.id)}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOverCategoryId(category.id);
                }}
                onDragLeave={() => setDragOverCategoryId(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  void handleDropCategory(category.id);
                }}
                onDragEnd={() => {
                  setDraggedCategoryId(null);
                  setDragOverCategoryId(null);
                }}
                onMoveUp={() => void handleMoveCategory(index, "up")}
                onMoveDown={() => void handleMoveCategory(index, "down")}
                onSaveTitle={(nextTitle) =>
                  handleUpdateCategoryTitle(category, nextTitle)
                }
                onUpdateSkills={(nextSkills, msg) =>
                  handleUpdateCategorySkills(category, nextSkills, msg)
                }
                onDelete={() => void handleDeleteCategory(category)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

interface SkillCategoryEditorCardProps {
  category: SkillCategory;
  index: number;
  total: number;
  isDragging: boolean;
  isDragOver: boolean;
  isBusy: boolean;
  onDragStart: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: () => void;
  onDrop: (e: React.DragEvent) => void;
  onDragEnd: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onSaveTitle: (title: string) => Promise<boolean>;
  onUpdateSkills: (skills: string[], successMessage: string) => Promise<void>;
  onDelete: () => void;
}

function SkillCategoryEditorCard({
  category,
  index,
  total,
  isDragging,
  isDragOver,
  isBusy,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragEnd,
  onMoveUp,
  onMoveDown,
  onSaveTitle,
  onUpdateSkills,
  onDelete,
}: SkillCategoryEditorCardProps) {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState(category.title);
  const [techInput, setTechInput] = useState("");
  const [draggedSkillIndex, setDraggedSkillIndex] = useState<number | null>(
    null,
  );
  const [dragOverSkillIndex, setDragOverSkillIndex] = useState<number | null>(
    null,
  );

  const handleStartEditTitle = () => {
    setTitleDraft(category.title);
    setIsEditingTitle(true);
  };

  const handleConfirmTitle = async () => {
    const ok = await onSaveTitle(titleDraft);
    if (ok) {
      setIsEditingTitle(false);
    }
  };

  const handleAddSkills = async () => {
    const items = techInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (items.length === 0) return;

    const existingLower = new Set(category.skills.map((s) => s.toLowerCase()));
    const toAdd: string[] = [];
    for (const item of items) {
      const lower = item.toLowerCase();
      if (!existingLower.has(lower)) {
        existingLower.add(lower);
        toAdd.push(item);
      }
    }

    if (toAdd.length === 0) {
      toast.info("Esta tecnologia já existe nesta categoria.");
      setTechInput("");
      return;
    }

    setTechInput("");
    await onUpdateSkills(
      [...category.skills, ...toAdd],
      toAdd.length === 1
        ? `"${toAdd[0]}" adicionada à categoria!`
        : `${toAdd.length} tecnologias adicionadas!`,
    );
  };

  const handleRemoveSkill = async (skillIndex: number) => {
    const removed = category.skills[skillIndex];
    const next = category.skills.filter((_, i) => i !== skillIndex);
    await onUpdateSkills(next, `"${removed}" removida da categoria.`);
  };

  const handleMoveSkill = async (
    skillIndex: number,
    direction: "left" | "right",
  ) => {
    const targetIndex = direction === "left" ? skillIndex - 1 : skillIndex + 1;
    if (targetIndex < 0 || targetIndex >= category.skills.length) return;

    const next = [...category.skills];
    const [moved] = next.splice(skillIndex, 1);
    next.splice(targetIndex, 0, moved);
    await onUpdateSkills(next, "Ordem das tecnologias atualizada!");
  };

  const handleDropSkill = async (targetIndex: number) => {
    if (draggedSkillIndex === null || draggedSkillIndex === targetIndex) {
      setDraggedSkillIndex(null);
      setDragOverSkillIndex(null);
      return;
    }

    const next = [...category.skills];
    const [moved] = next.splice(draggedSkillIndex, 1);
    next.splice(targetIndex, 0, moved);
    setDraggedSkillIndex(null);
    setDragOverSkillIndex(null);
    await onUpdateSkills(next, "Ordem das tecnologias atualizada!");
  };

  return (
    <div
      draggable={!isEditingTitle}
      onDragStart={(e) => {
        if (draggedSkillIndex !== null) return;
        e.dataTransfer.effectAllowed = "move";
        onDragStart();
      }}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      className={`rounded-2xl border bg-[#13161e] p-5 transition ${
        isDragOver
          ? "border-violet-400 bg-violet-500/10"
          : "border-[#1e2230] hover:border-violet-500/30"
      } ${isDragging ? "opacity-50" : "opacity-100"}`}
    >
      {/* Category Header */}
      <div className="flex flex-col gap-3 border-b border-[#1e2230] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <div
            title="Arrastar categoria para reordenar"
            className="flex h-8 w-8 shrink-0 cursor-grab items-center justify-center rounded-lg text-slate-500 hover:bg-white/5 hover:text-slate-300 active:cursor-grabbing"
          >
            <GripVertical className="h-4 w-4" />
          </div>

          <span className="shrink-0 rounded-md bg-[#181c28] px-2 py-0.5 font-mono text-[11px] text-slate-400">
            #{index + 1}
          </span>

          {isEditingTitle ? (
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <input
                type="text"
                value={titleDraft}
                onChange={(e) => setTitleDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    void handleConfirmTitle();
                  } else if (e.key === "Escape") {
                    setIsEditingTitle(false);
                    setTitleDraft(category.title);
                  }
                }}
                className="h-9 min-w-0 flex-1 rounded-xl border border-violet-500/50 bg-[#0e1118] px-3 text-sm font-medium text-white outline-none focus:ring-2 focus:ring-violet-500/20"
                autoFocus
              />
              <button
                type="button"
                disabled={isBusy}
                onClick={() => void handleConfirmTitle()}
                aria-label="Guardar título"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-violet-500/20 text-violet-300 transition hover:bg-violet-500/30 hover:text-white"
              >
                <Check className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsEditingTitle(false);
                  setTitleDraft(category.title);
                }}
                aria-label="Cancelar edição"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#24293a] bg-[#181c28] text-slate-400 transition hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex min-w-0 items-center gap-2">
              <h3 className="truncate text-base font-semibold text-white">
                {category.title}
              </h3>
              <span className="shrink-0 rounded-full bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                {category.skills.length}{" "}
                {category.skills.length === 1 ? "tech" : "techs"}
              </span>
            </div>
          )}
        </div>

        {/* Category Controls */}
        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={index === 0 || isBusy}
            onClick={onMoveUp}
            title="Mover categoria para cima"
            aria-label={`Mover ${category.title} para cima`}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#24293a] bg-[#181c28] text-slate-300 transition hover:border-violet-500/40 hover:bg-violet-500/15 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            disabled={index === total - 1 || isBusy}
            onClick={onMoveDown}
            title="Mover categoria para baixo"
            aria-label={`Mover ${category.title} para baixo`}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#24293a] bg-[#181c28] text-slate-300 transition hover:border-violet-500/40 hover:bg-violet-500/15 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </button>

          {!isEditingTitle && (
            <button
              type="button"
              disabled={isBusy}
              onClick={handleStartEditTitle}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-violet-500/25 bg-violet-500/10 px-2.5 text-xs font-medium text-violet-300 transition hover:bg-violet-500/20 hover:text-white disabled:opacity-50"
            >
              <Pencil className="h-3.5 w-3.5" />
              Editar título
            </button>
          )}

          <button
            type="button"
            disabled={isBusy}
            onClick={onDelete}
            aria-label={`Eliminar categoria ${category.title}`}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-red-500/25 bg-red-500/10 px-2.5 text-xs font-medium text-red-400 transition hover:bg-red-500/20 hover:text-red-300 disabled:opacity-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Remover
          </button>
        </div>
      </div>

      {/* Technologies List */}
      <div className="mt-4 space-y-4">
        {category.skills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {category.skills.map((skill, skillIdx) => (
              <div
                key={`${category.id}-${skill}`}
                draggable
                onDragStart={(e) => {
                  e.stopPropagation();
                  setDraggedSkillIndex(skillIdx);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setDragOverSkillIndex(skillIdx);
                }}
                onDragLeave={(e) => {
                  e.stopPropagation();
                  setDragOverSkillIndex(null);
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  void handleDropSkill(skillIdx);
                }}
                onDragEnd={(e) => {
                  e.stopPropagation();
                  setDraggedSkillIndex(null);
                  setDragOverSkillIndex(null);
                }}
                className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 font-mono text-xs transition ${
                  dragOverSkillIndex === skillIdx &&
                  draggedSkillIndex !== skillIdx
                    ? "border-violet-400 bg-violet-500/25 text-white"
                    : "border-[#262b3d] bg-[#0e1118] text-slate-200 hover:border-violet-500/40"
                } ${draggedSkillIndex === skillIdx ? "opacity-40" : ""}`}
              >
                <span className="cursor-grab px-0.5 text-slate-500 active:cursor-grabbing">
                  <GripVertical className="h-3 w-3" />
                </span>

                <span className="px-1">{skill}</span>

                <div className="ml-0.5 flex items-center border-l border-[#24293a] pl-1">
                  <button
                    type="button"
                    disabled={skillIdx === 0 || isBusy}
                    onClick={() => void handleMoveSkill(skillIdx, "left")}
                    title="Mover para a esquerda"
                    aria-label={`Mover ${skill} para a esquerda`}
                    className="cursor-pointer rounded p-0.5 text-slate-500 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
                  >
                    <ArrowLeft className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    disabled={skillIdx === category.skills.length - 1 || isBusy}
                    onClick={() => void handleMoveSkill(skillIdx, "right")}
                    title="Mover para a direita"
                    aria-label={`Mover ${skill} para a direita`}
                    className="cursor-pointer rounded p-0.5 text-slate-500 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
                  >
                    <ArrowRight className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => void handleRemoveSkill(skillIdx)}
                    title="Remover tecnologia"
                    aria-label={`Remover ${skill}`}
                    className="ml-0.5 cursor-pointer rounded p-0.5 text-slate-500 transition hover:bg-red-500/20 hover:text-red-300 disabled:opacity-30"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-500">
            Ainda não existem tecnologias nesta categoria. Adicione abaixo.
          </p>
        )}

        {/* Add technology input */}
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                void handleAddSkills();
              }
            }}
            placeholder="Adicionar tecnologia (use vírgulas para adicionar várias)..."
            className="h-10 w-full rounded-xl border border-[#24293a] bg-[#0e1118] px-3.5 text-xs text-white outline-none transition placeholder:text-slate-600 focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/15"
          />
          <button
            type="button"
            disabled={isBusy || !techInput.trim()}
            onClick={() => void handleAddSkills()}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-violet-500/30 bg-violet-500/15 px-4 text-xs font-medium text-violet-300 transition hover:bg-violet-500/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus className="h-3.5 w-3.5" />
            Adicionar
          </button>
        </div>
      </div>
    </div>
  );
}
