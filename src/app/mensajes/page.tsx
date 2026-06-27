import { AppShell } from "@/components/layout/app-shell";
import { SectionCard } from "@/components/shared/section-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { getMessages } from "@/lib/data";

export default async function MessagesPage() {
  const messages = await getMessages();

  return (
    <AppShell
      title="Bandeja de mensajes"
      description="Vista demo para centralizar consultas de Facebook, Instagram y futuras integraciones con WhatsApp Business."
    >
      <SectionCard
        title="Inbox unificada"
        eyebrow="Conversaciones"
        description="Cada mensaje muestra su estado y una respuesta sugerida por IA para acelerar la gestion."
      >
        <div className="space-y-4">
          {messages.map((message) => (
            <article
              key={message.id}
              className="rounded-[28px] border border-white/10 bg-white/5 p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-cyan-200">{`${message.clientName} · ${message.socialNetwork}`}</p>
                  <h3 className="mt-2 text-lg font-semibold text-white">{message.author}</h3>
                </div>
                <StatusBadge
                  tone={
                    message.status === "Pendiente"
                      ? "amber"
                      : message.status === "Respondido"
                        ? "emerald"
                        : "sky"
                  }
                >
                  {message.status}
                </StatusBadge>
              </div>
              <p className="mt-4 text-slate-200">{message.body}</p>
              <div className="mt-5 rounded-[22px] border border-cyan-400/15 bg-cyan-400/8 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-200/85">
                  Respuesta sugerida por IA
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-100">
                  {message.suggestedReply}
                </p>
              </div>
            </article>
          ))}
        </div>
      </SectionCard>
    </AppShell>
  );
}
