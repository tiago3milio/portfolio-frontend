// src/components/profile/ProfileInfoGrid.tsx
import { CalendarDays, Mail, ShieldCheck } from "lucide-react";

interface ProfileInfoGridProps {
  email?: string;
  role?: string;
  createdAt?: string;
  updatedAt?: string;
}

export function ProfileInfoGrid({ email, role, createdAt, updatedAt }: ProfileInfoGridProps) {
  const formatDate = (date?: string) => {
    if (!date) return "—";
    return new Intl.DateTimeFormat("pt-PT", { dateStyle: "long" }).format(new Date(date));
  };

  return (
    <div className="p-5 sm:p-7">
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-white">Informações da conta</h3>
        <p className="mt-1 text-xs text-slate-400">
          Informações associadas à sua conta de administrador.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5">
              <Mail className="h-4 w-4 text-slate-400" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-500">Email</p>
              <p className="mt-1 truncate text-sm text-slate-200">{email ?? "—"}</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5">
              <ShieldCheck className="h-4 w-4 text-slate-400" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Função</p>
              <p className="mt-1 text-sm text-slate-200">{role ?? "—"}</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5">
              <CalendarDays className="h-4 w-4 text-slate-400" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Conta criada em</p>
              <p className="mt-1 text-sm text-slate-200">{formatDate(createdAt)}</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5">
              <CalendarDays className="h-4 w-4 text-slate-400" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Última atualização</p>
              <p className="mt-1 text-sm text-slate-200">{formatDate(updatedAt)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}