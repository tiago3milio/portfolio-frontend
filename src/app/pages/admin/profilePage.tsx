import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Briefcase,
  Camera,
  CheckCircle2,
  Code2,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Plus,
  Save,
  Sparkles,
  Trash2,
  Upload,
  UserRound,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { useProfileMutations, useUser } from "../../../hooks/useUser";
import { resolveCvUrl } from "../../../api/user";
import { AvatarModal } from "../../components/profile/AvatarModal";
import { ProfileInfoGrid } from "../../components/profile/ProfileInfoGrid";
import {
  updateProfileSchema,
  type UpdateProfileDTO,
} from "../../schemas/user-schema";

const MAX_AVATAR_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_CV_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

const SUGGESTED_STACK = [
  "TypeScript",
  "React",
  "Node.js",
  "Fastify",
  "Prisma",
  "PostgreSQL",
  "Tailwind CSS",
  "Docker",
  "Git",
  "REST APIs",
];

const inputClass =
  "h-11 w-full rounded-xl border border-[#24293a] bg-[#0e1118] px-4 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-[#323850] focus:border-violet-500/60 focus:ring-4 focus:ring-violet-500/10";
const textareaClass =
  "w-full resize-y rounded-xl border border-[#24293a] bg-[#0e1118] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-[#323850] focus:border-violet-500/60 focus:ring-4 focus:ring-violet-500/10";

export default function ProfilePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cvInputRef = useRef<HTMLInputElement>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [techInput, setTechInput] = useState("");

  const { data: user, isLoading } = useUser();
  const {
    uploadAvatar,
    deleteAvatar,
    uploadCv,
    deleteCv,
    updateProfile,
    isPending,
    isUploadingCv,
    isDeletingCv,
    isUpdatingProfile,
  } = useProfileMutations();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isDirty },
  } = useForm<UpdateProfileDTO>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      name: "",
      email: "",
      headline: "Software Developer",
      bio: "",
      about: "",
      availabilityActive: true,
      availabilityLabel: "Disponível para estágio / oportunidades",
      githubUrl: "",
      linkedinUrl: "",
      contactEmail: "",
      phone: "",
      location: "",
      cvUrl: "",
      techStack: [],
    },
  });

  useEffect(() => {
    if (!user) return;
    reset({
      name: user.name ?? "",
      email: user.email ?? "",
      headline: user.headline ?? "Software Developer",
      bio: user.bio ?? "",
      about: user.about ?? "",
      availabilityActive: user.availabilityActive ?? true,
      availabilityLabel:
        user.availabilityLabel ?? "Disponível para estágio / oportunidades",
      githubUrl: user.githubUrl ?? "",
      linkedinUrl: user.linkedinUrl ?? "",
      contactEmail: user.contactEmail ?? user.email ?? "",
      phone: user.phone ?? "",
      location: user.location ?? "",
      cvUrl: user.cvUrl ?? "",
      techStack: user.techStack ?? [],
    });
  }, [user, reset]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const availabilityActive = watch("availabilityActive");
  const availabilityLabel = watch("availabilityLabel");
  const techStack = watch("techStack") ?? [];
  const cvUrl = watch("cvUrl");

  const handleCloseAvatarModal = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl(null);
    setIsAvatarModalOpen(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleAvatarSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      toast.error("Formato inválido. Use JPEG, PNG ou WebP.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    if (file.size > MAX_AVATAR_SIZE) {
      toast.error("A imagem deve ter no máximo 5MB.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setIsAvatarModalOpen(true);
  };

  const handleSaveAvatar = async () => {
    if (!selectedFile) return;

    try {
      await uploadAvatar({ file: selectedFile });
      toast.success("Foto de perfil atualizada!");
      handleCloseAvatarModal();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Erro ao carregar imagem";
      toast.error(message);
    }
  };

  const handleDeleteAvatar = async () => {
    try {
      await deleteAvatar();
      toast.success("Foto de perfil removida!");
      handleCloseAvatarModal();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Erro ao remover imagem";
      toast.error(message);
    }
  };

  const handleCvFileSelect = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      toast.error("Selecione um ficheiro PDF válido.");
      if (cvInputRef.current) cvInputRef.current.value = "";
      return;
    }

    if (file.size > MAX_CV_SIZE) {
      toast.error("O currículo PDF deve ter no máximo 10MB.");
      if (cvInputRef.current) cvInputRef.current.value = "";
      return;
    }

    try {
      const updated = await uploadCv({ file });
      if (updated?.cvUrl) {
        setValue("cvUrl", updated.cvUrl, { shouldDirty: false });
      }
      toast.success("Currículo PDF carregado com sucesso!");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Erro ao carregar currículo",
      );
    } finally {
      if (cvInputRef.current) cvInputRef.current.value = "";
    }
  };

  const handleRemoveCv = async () => {
    if (!confirm("Tem a certeza que deseja remover o currículo atual?")) return;
    try {
      await deleteCv();
      setValue("cvUrl", "", { shouldDirty: false });
      toast.success("Currículo removido com sucesso!");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Erro ao remover currículo",
      );
    }
  };

  const handleAddTech = (value?: string) => {
    const cleaned = (value ?? techInput).trim();
    if (!cleaned) return;
    const exists = techStack.some(
      (item) => item.toLowerCase() === cleaned.toLowerCase(),
    );
    if (exists) {
      setTechInput("");
      return;
    }
    setValue("techStack", [...techStack, cleaned], { shouldDirty: true });
    setTechInput("");
  };

  const handleRemoveTech = (itemToRemove: string) => {
    setValue(
      "techStack",
      techStack.filter((item) => item !== itemToRemove),
      { shouldDirty: true },
    );
  };

  const onSubmit = async (data: UpdateProfileDTO) => {
    try {
      await updateProfile(data);
      toast.success("Perfil e informações públicas guardados!");
    } catch (error) {
      toast.error("Erro ao guardar perfil", {
        description:
          error instanceof Error ? error.message : "Tente novamente.",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-violet-500" />
      </div>
    );
  }

  const displayImage = previewUrl || user?.avatarUrl;

  return (
    <section className="mx-auto w-full max-w-5xl space-y-6">
      {/* Header Card */}
      <div className="relative overflow-hidden rounded-2xl border border-[#1e2230] bg-[#13161e] px-5 py-6 sm:px-7">
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-violet-500/15 blur-3xl" />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            {/* Avatar Trigger */}
            <div className="group relative h-24 w-24 shrink-0">
              <button
                type="button"
                onClick={() => setIsAvatarModalOpen(true)}
                className="relative h-full w-full cursor-pointer overflow-hidden rounded-2xl border border-violet-500/30 bg-violet-500/10 focus:outline-none focus:ring-2 focus:ring-violet-500/50"
              >
                {user?.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.name ?? "Avatar do utilizador"}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <UserRound className="h-10 w-10 text-violet-400" />
                  </div>
                )}

                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-black/55 opacity-0 backdrop-blur-xs transition group-hover:opacity-100">
                  <Camera className="h-4 w-4 text-violet-300" />
                  <span className="text-[10px] font-medium text-white">
                    Ver / Editar
                  </span>
                </div>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleAvatarSelect}
                className="hidden"
              />
            </div>

            {/* Identity */}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl font-semibold text-white">
                  {user?.name ?? "Utilizador"}
                </h2>

                {user?.role && (
                  <span className="rounded-md border border-violet-500/30 bg-violet-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-violet-300">
                    {user.role}
                  </span>
                )}
              </div>

              <p className="mt-1 text-sm text-slate-400">
                {user?.headline || "Software Developer"}
              </p>

              <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Conta ativa
                </span>

                {availabilityActive && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    {availabilityLabel || "Disponível"}
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex cursor-pointer items-center justify-center gap-2 self-start rounded-xl border border-[#262b3d] bg-[#181c28] px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-violet-500/40 hover:text-white sm:self-center"
          >
            <Camera className="h-4 w-4 text-violet-400" />
            Alterar fotografia
          </button>
        </div>
      </div>

      {/* Main Profile Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Identidade & Biografia */}
        <div className="rounded-2xl border border-[#1e2230] bg-[#13161e] p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
              <UserRound className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-white">
                Identidade & Biografia
              </h3>
              <p className="text-xs text-slate-500">
                Informações apresentadas no Hero e na secção "Sobre Mim" do
                portfólio público.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Nome completo
                </label>
                <input
                  {...register("name")}
                  placeholder="Tiago Emílio"
                  className={inputClass}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-400">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Título profissional / Headline
                </label>
                <input
                  {...register("headline")}
                  placeholder="Software Developer · Full-Stack Engineer"
                  className={inputClass}
                />
                {errors.headline && (
                  <p className="mt-1 text-xs text-red-400">
                    {errors.headline.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Email da conta (login)
              </label>
              <input
                type="email"
                {...register("email")}
                placeholder="seu@email.com"
                className={inputClass}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Introdução curta (Hero)
              </label>
              <textarea
                rows={3}
                {...register("bio")}
                placeholder="Desenvolvedor de software especializado em conceber e desenvolver soluções web modernas..."
                className={textareaClass}
              />
              {errors.bio && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.bio.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Sobre mim (Biografia completa)
              </label>
              <textarea
                rows={5}
                {...register("about")}
                placeholder="Conte a sua história, percurso académico/profissional e paixão por engenharia de software..."
                className={textareaClass}
              />
              {errors.about && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.about.message}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Disponibilidade */}
        <div className="rounded-2xl border border-[#1e2230] bg-[#13161e] p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <Briefcase className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-white">
                Badge de Disponibilidade
              </h3>
              <p className="text-xs text-slate-500">
                Informe recrutadores e clientes se está disponível para novas
                oportunidades.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-[#24293a] bg-[#0e1118] p-4">
              <div>
                <p className="text-sm font-medium text-white">
                  Exibir badge de disponibilidade no portfólio
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Quando ativo, aparece um indicador verde em destaque no Hero e
                  na secção Sobre Mim.
                </p>
              </div>
              <input
                type="checkbox"
                {...register("availabilityActive")}
                className="h-5 w-5 shrink-0 cursor-pointer rounded accent-violet-500"
              />
            </label>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Texto da badge
              </label>
              <input
                {...register("availabilityLabel")}
                placeholder="Disponível para estágio / oportunidades"
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Links Profissionais & Contacto */}
        <div className="rounded-2xl border border-[#1e2230] bg-[#13161e] p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-white">
                Links Profissionais & Contacto
              </h3>
              <p className="text-xs text-slate-500">
                Links exibidos no cabeçalho, rodapé e secção de contacto do
                portfólio público.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 flex items-center gap-2 text-xs font-medium text-slate-300">
                <Github className="h-3.5 w-3.5 text-slate-500" />
                GitHub
              </label>
              <input
                type="url"
                {...register("githubUrl")}
                placeholder="https://github.com/tiago3milio"
                className={inputClass}
              />
              {errors.githubUrl && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.githubUrl.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-2 text-xs font-medium text-slate-300">
                <Linkedin className="h-3.5 w-3.5 text-slate-500" />
                LinkedIn
              </label>
              <input
                type="url"
                {...register("linkedinUrl")}
                placeholder="https://linkedin.com/in/..."
                className={inputClass}
              />
              {errors.linkedinUrl && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.linkedinUrl.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-2 text-xs font-medium text-slate-300">
                <Mail className="h-3.5 w-3.5 text-slate-500" />
                Email público de contacto
              </label>
              <input
                type="email"
                {...register("contactEmail")}
                placeholder="tiagoemiliodsantos@gmail.com"
                className={inputClass}
              />
              {errors.contactEmail && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.contactEmail.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-2 text-xs font-medium text-slate-300">
                <Phone className="h-3.5 w-3.5 text-slate-500" />
                Telefone
              </label>
              <input
                {...register("phone")}
                placeholder="+351 965 555 021"
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 flex items-center gap-2 text-xs font-medium text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-slate-500" />
                Localização
              </label>
              <input
                {...register("location")}
                placeholder="Bragança, Portugal"
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Currículo (PDF) */}
        <div className="rounded-2xl border border-[#1e2230] bg-[#13161e] p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-white">
                Currículo (PDF)
              </h3>
              <p className="text-xs text-slate-500">
                Faça upload do seu currículo em PDF ou cole um link externo
                (Google Drive, Dropbox, etc.).
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-col gap-3 rounded-xl border border-dashed border-[#2c3348] bg-[#0e1118] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-200">
                  {cvUrl ? "Currículo configurado" : "Nenhum PDF carregado"}
                </p>
                <p className="mt-0.5 truncate text-xs text-slate-500">
                  {cvUrl || "Carregue um ficheiro PDF (máx. 10MB)"}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                {cvUrl && (
                  <a
                    href={
                      resolveCvUrl(cvUrl, { cacheKey: user?.updatedAt }) ||
                      cvUrl
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#262b3d] bg-[#181c28] px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-violet-500/40 hover:text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Abrir PDF
                  </a>
                )}

                <button
                  type="button"
                  disabled={isUploadingCv}
                  onClick={() => cvInputRef.current?.click()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-violet-500/15 px-3.5 py-2 text-xs font-medium text-violet-300 transition hover:bg-violet-500/25 hover:text-white disabled:opacity-50"
                >
                  {isUploadingCv ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Upload className="h-3.5 w-3.5" />
                  )}
                  {isUploadingCv ? "A enviar..." : "Carregar PDF"}
                </button>

                {cvUrl && (
                  <button
                    type="button"
                    disabled={isDeletingCv}
                    onClick={handleRemoveCv}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-red-500/25 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-400 transition hover:bg-red-500/20 disabled:opacity-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remover
                  </button>
                )}
              </div>

              <input
                ref={cvInputRef}
                type="file"
                accept="application/pdf"
                onChange={handleCvFileSelect}
                className="hidden"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Ou informe um URL direto do currículo
              </label>
              <input
                type="url"
                {...register("cvUrl")}
                placeholder="https://..."
                className={inputClass}
              />
              {errors.cvUrl && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.cvUrl.message}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Stack Tecnológica */}
        <div className="rounded-2xl border border-[#1e2230] bg-[#13161e] p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
              <Code2 className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-white">
                Stack Tecnológica Principal
              </h3>
              <p className="text-xs text-slate-500">
                Adicione as tecnologias em destaque exibidas no portfólio
                público.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddTech();
                  }
                }}
                placeholder="Ex.: TypeScript, React, Fastify..."
                className={inputClass}
              />
              <button
                type="button"
                onClick={() => handleAddTech()}
                className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-violet-500/30 bg-violet-500/15 px-4 text-sm font-medium text-violet-300 transition hover:bg-violet-500/25 hover:text-white"
              >
                <Plus className="h-4 w-4" />
                Adicionar
              </button>
            </div>

            {/* Active tags */}
            {techStack.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/25 bg-violet-500/10 px-3 py-1.5 font-mono text-xs text-violet-200"
                  >
                    {tech}
                    <button
                      type="button"
                      onClick={() => handleRemoveTech(tech)}
                      aria-label={`Remover ${tech}`}
                      className="cursor-pointer rounded-full p-0.5 text-violet-300/70 transition hover:bg-violet-500/25 hover:text-white"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500">
                Nenhuma tecnologia personalizada adicionada ainda (o portfólio
                público usará a lista padrão até adicionar tecnologias aqui).
              </p>
            )}

            {/* Quick suggestions */}
            <div className="border-t border-[#1e2230] pt-3">
              <p className="mb-2 text-[11px] text-slate-500">
                Sugestões rápidas:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTED_STACK.filter(
                  (s) =>
                    !techStack.some(
                      (t) => t.toLowerCase() === s.toLowerCase(),
                    ),
                ).map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => handleAddTech(suggestion)}
                    className="cursor-pointer rounded-lg border border-[#24293a] bg-[#0e1118] px-2.5 py-1 font-mono text-[11px] text-slate-400 transition hover:border-violet-500/40 hover:text-violet-300"
                  >
                    + {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sticky/Bottom Save Bar */}
        <div className="flex flex-col-reverse items-stretch justify-between gap-3 rounded-2xl border border-[#1e2230] bg-[#13161e] p-4 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-400">
            {isDirty
              ? "Existem alterações por guardar."
              : "Todas as alterações estão sincronizadas."}
          </p>

          <button
            type="submit"
            disabled={isUpdatingProfile}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-violet-500/15 transition hover:from-violet-600 hover:to-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isUpdatingProfile ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {isUpdatingProfile ? "A guardar..." : "Guardar perfil"}
          </button>
        </div>
      </form>

      {/* Account Info */}
      <ProfileInfoGrid
        email={user?.email}
        role={user?.role}
        createdAt={user?.createdAt}
        updatedAt={user?.updatedAt}
      />

      {/* Avatar Modal */}
      <AvatarModal
        isOpen={isAvatarModalOpen}
        isPending={isPending}
        displayImage={displayImage}
        hasPreview={!!previewUrl}
        hasCurrentAvatar={!!user?.avatarUrl}
        onClose={handleCloseAvatarModal}
        onSave={handleSaveAvatar}
        onDelete={handleDeleteAvatar}
        onOpenFilePicker={() => fileInputRef.current?.click()}
      />
    </section>
  );
}
