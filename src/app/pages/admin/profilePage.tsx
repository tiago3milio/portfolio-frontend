// src/pages/ProfilePage.tsx
import { useState, useRef, useEffect } from "react";
import {
  Camera,
  CheckCircle2,
  Loader2,
  Mail,
  UserRound,
  UserCog,
} from "lucide-react";
import { toast } from "sonner";

import { useUser, useProfileMutations } from "../../../hooks/useUser";
import { AvatarModal } from "../../components/profile/AvatarModal";
import { ProfileInfoGrid } from "../../components/profile/ProfileInfoGrid";
import { EditProfileModal } from "../../components/profile/EditProfileModal";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function ProfilePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Estado Local de UI
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Queries e Mutations
  const { data: user, isLoading } = useUser();
  const { uploadAvatar, deleteAvatar, isPending } = useProfileMutations();

  // Limpeza de memória do URL de preview
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleCloseModal = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl(null);
    setIsModalOpen(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleAvatarSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error("Formato inválido. Use JPEG, PNG ou WebP.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      toast.error("O ficheiro deve ter no máximo 5MB.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setIsModalOpen(true);
  };

  const handleSaveAvatar = async () => {
    if (!selectedFile) return;

    try {
      await uploadAvatar({ file: selectedFile });
      toast.success("Foto de perfil atualizada!");
      handleCloseModal();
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
      handleCloseModal();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Erro ao remover imagem";
      toast.error(message);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-cyan-500" />
      </div>
    );
  }

  const displayImage = previewUrl || user?.avatarUrl;

  return (
    <section className="mx-auto w-full max-w-5xl">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.02]">
        {/* Profile Header */}
        <div className="relative border-b border-white/10 px-5 py-6 sm:px-7">
          <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              {/* Avatar Trigger */}
              <div className="group relative h-24 w-24 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="relative h-full w-full cursor-pointer overflow-hidden rounded-2xl border border-cyan-500/20 bg-cyan-500/10 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                >
                  {user?.avatarUrl ? (
                    <img
                      src={user.avatarUrl}
                      alt={user.name ?? "Avatar do utilizador"}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <UserRound className="h-10 w-10 text-cyan-400" />
                    </div>
                  )}

                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-black/50 opacity-0 transition backdrop-blur-xs group-hover:opacity-100">
                    <Camera className="h-4 w-4 text-cyan-400" />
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

              {/* Identity Details */}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-xl font-semibold text-white">
                    {user?.name ?? "Utilizador"}
                  </h2>

                  {user?.role && (
                    <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium text-cyan-400">
                      {user.role}
                    </span>
                  )}
                </div>

                <p className="mt-1 flex items-center gap-2 text-sm text-slate-400">
                  <Mail className="h-4 w-4" />
                  {user?.email ?? "Sem e-mail"}
                </p>

                <div className="mt-3 flex items-center gap-2">
                  <span
                    className={`flex items-center gap-1.5 text-xs font-medium ${"text-emerald-400"}`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {"Conta ativa"}
                  </span>
                </div>
              </div>
            </div>

            {/* Botão de Editar Dados Alinhado no Header */}
            <div>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(true)}
                className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
              >
                <UserCog className="h-4 w-4 text-cyan-400" />
                Editar perfil
              </button>
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <ProfileInfoGrid
          email={user?.email}
          role={user?.role}
          createdAt={user?.createdAt}
          updatedAt={user?.updatedAt}
        />
      </div>

      {/* Modais da Página */}
      <AvatarModal
        isOpen={isModalOpen}
        isPending={isPending}
        displayImage={displayImage}
        hasPreview={!!previewUrl}
        hasCurrentAvatar={!!user?.avatarUrl}
        onClose={handleCloseModal}
        onSave={handleSaveAvatar}
        onDelete={handleDeleteAvatar}
        onOpenFilePicker={() => fileInputRef.current?.click()}
      />

      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        currentUser={user ? { name: user.name, email: user.email } : undefined}
      />
    </section>
  );
}
