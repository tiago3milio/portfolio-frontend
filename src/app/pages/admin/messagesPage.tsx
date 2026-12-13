import { useMemo, useState } from "react";
import {
  Check,
  Clock,
  Inbox,
  Mail,
  MailOpen,
  Reply,
  Search,
  Trash2,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";
import { useMessageMutations, useMessages } from "../../../hooks/useMessages";
import type { ContactMessage } from "../../../types/contact";

type MessageFilter = "ALL" | "UNREAD" | "READ";

function formatDateTime(dateStr: string) {
  return new Intl.DateTimeFormat("pt-PT", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(dateStr));
}

export default function MessagesPage() {
  const [filter, setFilter] = useState<MessageFilter>("ALL");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const { data: messages = [], isLoading, isError } = useMessages();
  const { toggleRead, remove } = useMessageMutations();

  const counts = useMemo(
    () => ({
      ALL: messages.length,
      UNREAD: messages.filter((m) => !m.read).length,
      READ: messages.filter((m) => m.read).length,
    }),
    [messages],
  );

  const filteredMessages = useMemo(() => {
    const query = search.trim().toLowerCase();
    return messages.filter((msg) => {
      if (filter === "UNREAD" && msg.read) return false;
      if (filter === "READ" && !msg.read) return false;
      if (!query) return true;
      return (
        msg.name.toLowerCase().includes(query) ||
        msg.email.toLowerCase().includes(query) ||
        msg.subject.toLowerCase().includes(query) ||
        msg.message.toLowerCase().includes(query)
      );
    });
  }, [messages, filter, search]);

  const selectedMessage: ContactMessage | null = useMemo(() => {
    if (!filteredMessages.length) return null;
    if (selectedId) {
      const found = filteredMessages.find((m) => m.id === selectedId);
      if (found) return found;
    }
    return filteredMessages[0];
  }, [filteredMessages, selectedId]);

  const handleSelectMessage = (msg: ContactMessage) => {
    setSelectedId(msg.id);
    if (!msg.read) {
      toggleRead.mutate(
        { id: msg.id, read: true },
        {
          onError: () => {
            toast.error("Não foi possível atualizar o estado da mensagem.");
          },
        },
      );
    }
  };

  const handleToggleRead = async (msg: ContactMessage) => {
    const nextRead = !msg.read;
    try {
      await toggleRead.mutateAsync({ id: msg.id, read: nextRead });
      toast.success(
        nextRead
          ? "Mensagem marcada como lida."
          : "Mensagem marcada como não lida.",
      );
    } catch (error) {
      toast.error("Erro ao atualizar mensagem", {
        description: error instanceof Error ? error.message : undefined,
      });
    }
  };

  const handleDelete = async (msg: ContactMessage) => {
    if (
      !confirm(
        `Tem a certeza que deseja eliminar a mensagem de "${msg.name}"?`,
      )
    ) {
      return;
    }

    try {
      await remove.mutateAsync(msg.id);
      if (selectedId === msg.id) setSelectedId(null);
      toast.success("Mensagem eliminada com sucesso!");
    } catch (error) {
      toast.error("Erro ao eliminar mensagem", {
        description: error instanceof Error ? error.message : undefined,
      });
    }
  };

  const FILTER_TABS: { key: MessageFilter; label: string }[] = [
    { key: "ALL", label: "Todas" },
    { key: "UNREAD", label: "Não lidas" },
    { key: "READ", label: "Lidas" },
  ];

  return (
    <section className="mx-auto w-full max-w-7xl space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Mensagens de Contacto
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            Visualize, responda e gira as mensagens enviadas pelo formulário do
            portfólio público.
          </p>
        </div>

        {counts.UNREAD > 0 && (
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/15 px-3.5 py-1.5 text-xs font-medium text-violet-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-violet-400" />
            {counts.UNREAD}{" "}
            {counts.UNREAD === 1 ? "mensagem não lida" : "mensagens não lidas"}
          </span>
        )}
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#1e2230] bg-[#13161e] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                  active
                    ? "border border-violet-500/30 bg-violet-500/15 text-violet-300"
                    : "border border-transparent bg-[#181b26] text-slate-400 hover:text-slate-200"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                    active
                      ? "bg-violet-500/25 text-violet-200"
                      : "bg-white/5 text-slate-500"
                  }`}
                >
                  {counts[tab.key]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Pesquisar remetente ou assunto..."
            className="h-10 w-full rounded-xl border border-[#24293a] bg-[#0e1118] pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/15"
          />
        </div>
      </div>

      {/* States */}
      {isLoading ? (
        <div className="grid gap-4 lg:grid-cols-[360px_minmax(0,1fr)]">
          <div className="space-y-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-24 animate-pulse rounded-2xl border border-[#1e2230] bg-[#13161e]"
              />
            ))}
          </div>
          <div className="h-80 animate-pulse rounded-2xl border border-[#1e2230] bg-[#13161e]" />
        </div>
      ) : isError ? (
        <div className="rounded-2xl border border-red-500/25 bg-red-500/10 p-6 text-sm text-red-300">
          Não foi possível carregar as mensagens.
        </div>
      ) : filteredMessages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#262b3d] bg-[#13161e]/60 px-6 py-16 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
            <Inbox className="h-6 w-6" />
          </div>
          <p className="mt-4 text-sm font-medium text-slate-200">
            {messages.length === 0
              ? "Ainda não recebeu nenhuma mensagem."
              : "Nenhuma mensagem corresponde ao filtro atual."}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {messages.length === 0
              ? "Quando um visitante enviar uma mensagem pelo formulário de contacto, ela aparecerá aqui."
              : "Experimente limpar a pesquisa ou selecionar 'Todas'."}
          </p>
        </div>
      ) : (
        <div className="grid min-w-0 gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
          {/* Message List */}
          <div className="space-y-2.5">
            {filteredMessages.map((msg) => {
              const isSelected = selectedMessage?.id === msg.id;

              return (
                <button
                  key={msg.id}
                  type="button"
                  onClick={() => handleSelectMessage(msg)}
                  className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? "border-violet-500/45 bg-violet-500/10"
                      : "border-[#1e2230] bg-[#13161e] hover:border-[#2c3348] hover:bg-[#171b26]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      {!msg.read && (
                        <span
                          title="Não lida"
                          className="h-2 w-2 shrink-0 rounded-full bg-violet-400"
                        />
                      )}
                      <p
                        className={`truncate text-sm ${
                          msg.read
                            ? "font-medium text-slate-200"
                            : "font-semibold text-white"
                        }`}
                      >
                        {msg.name}
                      </p>
                    </div>
                    <span className="shrink-0 text-[11px] text-slate-500">
                      {new Intl.DateTimeFormat("pt-PT", {
                        day: "2-digit",
                        month: "short",
                      }).format(new Date(msg.createdAt))}
                    </span>
                  </div>

                  <p className="mt-1 truncate text-xs font-medium text-violet-300">
                    {msg.subject}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                    {msg.message}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Message Detail */}
          {selectedMessage && (
            <div className="flex min-w-0 flex-col rounded-2xl border border-[#1e2230] bg-[#13161e]">
              {/* Detail Header */}
              <div className="flex flex-col gap-4 border-b border-[#1e2230] p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
                <div className="min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold text-white">
                      {selectedMessage.subject}
                    </h2>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                        selectedMessage.read
                          ? "border border-slate-700 bg-slate-800/70 text-slate-400"
                          : "border border-violet-500/30 bg-violet-500/15 text-violet-300"
                      }`}
                    >
                      {selectedMessage.read ? "Lida" : "Não lida"}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <UserRound className="h-3.5 w-3.5 text-slate-500" />
                      {selectedMessage.name}
                    </span>
                    <a
                      href={`mailto:${selectedMessage.email}`}
                      className="inline-flex items-center gap-1.5 text-violet-400 hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      {selectedMessage.email}
                    </a>
                    <span className="inline-flex items-center gap-1.5 text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      {formatDateTime(selectedMessage.createdAt)}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={toggleRead.isPending}
                    onClick={() => handleToggleRead(selectedMessage)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#262b3d] bg-[#181c28] px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-violet-500/40 hover:text-white"
                  >
                    {selectedMessage.read ? (
                      <>
                        <Mail className="h-3.5 w-3.5" />
                        Marcar não lida
                      </>
                    ) : (
                      <>
                        <MailOpen className="h-3.5 w-3.5" />
                        Marcar lida
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    disabled={remove.isPending}
                    onClick={() => handleDelete(selectedMessage)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-red-500/25 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-400 transition hover:bg-red-500/20"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Eliminar
                  </button>
                </div>
              </div>

              {/* Detail Body */}
              <div className="flex-1 p-5 sm:p-6">
                <div className="rounded-xl border border-[#1e2230] bg-[#0e1118] p-5 text-sm leading-7 whitespace-pre-wrap text-slate-200">
                  {selectedMessage.message}
                </div>
              </div>

              {/* Detail Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1e2230] px-5 py-4 sm:px-6">
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Recebida via formulário do portfólio
                </span>

                <a
                  href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(`Re: ${selectedMessage.subject}`)}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-4 py-2 text-xs font-medium text-white shadow-lg shadow-violet-500/15 transition hover:from-violet-600 hover:to-indigo-600"
                >
                  <Reply className="h-3.5 w-3.5" />
                  Responder por e-mail
                </a>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
