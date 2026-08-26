// src/components/profile/EditProfileModal.tsx
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, X, User} from "lucide-react";
import { toast } from "sonner";

import {
  updateProfileSchema,
  type UpdateProfileDTO,
} from "../../schemas/user-schema";
import { useProfileMutations } from "../../../hooks/useUser";

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser?: { name: string; email: string };
}

const fieldBase =
  "flex h-11 items-center gap-3 rounded-xl border border-white/10 bg-slate-950/50 px-4 text-slate-300 transition focus-within:border-cyan-500 focus-within:ring-2 focus-within:ring-cyan-500/20";

export function EditProfileModal({ isOpen, onClose, currentUser }: EditProfileModalProps) {
  const [activeTab, setActiveTab] = useState<"profile" | "password">("profile");

  const { updateProfile, isUpdatingProfile } =
    useProfileMutations();

  // Form de Perfil
  const profileForm = useForm<UpdateProfileDTO>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      name: currentUser?.name ?? "",
      email: currentUser?.email ?? "",
    },
  });

  if (!isOpen) return null;

  const handleProfileSubmit = profileForm.handleSubmit(async (data) => {
    try {
      await updateProfile(data);
      toast.success("Perfil atualizado com sucesso!");
      onClose();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro ao atualizar perfil";
      toast.error(message);
    }
  });


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl">
        <button
          type="button"
          disabled={isUpdatingProfile}
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full bg-white/5 p-2 text-slate-400 transition hover:bg-white/10 hover:text-white disabled:opacity-50"
        >
          <X className="h-5 w-5" />
        </button>

        <h3 className="text-xl font-semibold text-white">Editar Conta</h3>
        <p className="mt-1 text-xs text-slate-400">
          Atualize os seus dados pessoais ou credenciais de acesso.
        </p>

        {/* Abas NAVEGAÇÃO */}
        <div className="mt-6 flex border-b border-white/10">
          <button
            type="button"
            onClick={() => setActiveTab("profile")}
            className={`flex items-center gap-2 border-b-2 px-4 py-2 text-sm font-medium transition cursor-pointer ${
              activeTab === "profile"
                ? "border-cyan-500 text-cyan-400"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <User className="h-4 w-4" />
            Perfil
          </button>
        </div>

        {/* CONTEÚDO DA ABA PERFIL */}
        {activeTab === "profile" && (
          <form onSubmit={handleProfileSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-2 block text-xs font-medium text-slate-300">Nome</label>
              <div className={fieldBase}>
                <input
                  type="text"
                  placeholder="Seu nome"
                  className="h-full w-full border-0 bg-transparent text-sm outline-none"
                  {...profileForm.register("name")}
                />
              </div>
              {profileForm.formState.errors.name && (
                <p className="mt-1.5 text-xs text-red-400">
                  {profileForm.formState.errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-xs font-medium text-slate-300">Email</label>
              <div className={fieldBase}>
                <input
                  type="email"
                  placeholder="seu@email.com"
                  className="h-full w-full border-0 bg-transparent text-sm outline-none"
                  {...profileForm.register("email")}
                />
              </div>
              {profileForm.formState.errors.email && (
                <p className="mt-1.5 text-xs text-red-400">
                  {profileForm.formState.errors.email.message}
                </p>
              )}
            </div>

            <div className="mt-6 flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                disabled={isUpdatingProfile}
                className="cursor-pointer rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isUpdatingProfile}
                className="cursor-pointer flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-400 disabled:opacity-50"
              >
                {isUpdatingProfile && <Loader2 className="h-4 w-4 animate-spin" />}
                Guardar alterações
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}