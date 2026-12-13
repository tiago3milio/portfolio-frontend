import { Camera, Check, Loader2, Trash2, UserRound, X } from "lucide-react";

interface AvatarModalProps {
  isOpen: boolean;
  isPending: boolean;
  displayImage?: string | null;
  hasPreview: boolean;
  hasCurrentAvatar: boolean;
  onClose: () => void;
  onSave: () => void;
  onDelete: () => void;
  onOpenFilePicker: () => void;
}

export function AvatarModal({
  isOpen,
  isPending,
  displayImage,
  hasPreview,
  hasCurrentAvatar,
  onClose,
  onSave,
  onDelete,
  onOpenFilePicker,
}: AvatarModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md rounded-3xl border border-[#24293a] bg-[#10131a] p-6 shadow-2xl">
        <button
          type="button"
          disabled={isPending}
          onClick={onClose}
          className="absolute right-4 top-4 cursor-pointer rounded-full bg-white/5 p-2 text-slate-400 transition hover:bg-white/10 hover:text-white disabled:opacity-50"
        >
          <X className="h-5 w-5" />
        </button>

        <h3 className="text-lg font-semibold text-white">
          {hasPreview ? "Confirmar nova foto" : "Foto de perfil"}
        </h3>

        <div className="my-6 flex justify-center">
          <div className="relative flex h-64 w-64 items-center justify-center overflow-hidden rounded-full border-2 border-violet-500/40 bg-[#0c0e13] shadow-2xl sm:h-72 sm:w-72">
            {displayImage ? (
              <img
                src={displayImage}
                alt="Foto de perfil em tamanho grande"
                className="h-full w-full object-cover"
              />
            ) : (
              <UserRound className="h-24 w-24 text-slate-600" />
            )}

            {isPending && (
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                <Loader2 className="h-8 w-8 animate-spin text-violet-400" />
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-center gap-3">
          {hasPreview ? (
            <>
              <button
                type="button"
                disabled={isPending}
                onClick={onClose}
                className="cursor-pointer rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 disabled:opacity-50"
              >
                Cancelar
              </button>

              <button
                type="button"
                disabled={isPending}
                onClick={onSave}
                className="flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-4 py-2 text-sm font-medium text-white transition hover:from-violet-600 hover:to-indigo-600 disabled:opacity-50"
              >
                <Check className="h-4 w-4" />
                Guardar foto
              </button>
            </>
          ) : (
            <>
              {hasCurrentAvatar && (
                <button
                  type="button"
                  disabled={isPending}
                  onClick={onDelete}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/20 disabled:opacity-50"
                >
                  <Trash2 className="h-4 w-4" />
                  Remover
                </button>
              )}

              <button
                type="button"
                disabled={isPending}
                onClick={onOpenFilePicker}
                className="flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-4 py-2 text-sm font-medium text-white transition hover:from-violet-600 hover:to-indigo-600 disabled:opacity-50"
              >
                <Camera className="h-4 w-4" />
                Alterar foto
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
