import { AppShell } from "@/components/layout/app-shell";
import { SectionCard } from "@/components/shared/section-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { getMessages, getMotoclubContentSummary } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  const [messages, motoclubSummary] = await Promise.all([
    getMessages(),
    getMotoclubContentSummary(),
  ]);

  const messageMetrics = [
    { label: "Conversaciones", value: String(messages.length) },
    {
      label: "Pendientes",
      value: String(messages.filter((message) => message.status === "Pendiente").length),
    },
    {
      label: "Respondidas",
      value: String(messages.filter((message) => message.status === "Respondido").length),
    },
    {
      label: "Derivadas",
      value: String(messages.filter((message) => message.status === "Derivado").length),
    },
  ];

  return (
    <AppShell
      title="Bandeja de mensajes"
      description="Central para consultas, respuestas sugeridas y futuro enrutamiento de canales sociales."
    >
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {messageMetrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-[24px] border border-white/10 bg-white/5 p-5"
          >
            <p className="text-sm text-slate-400">{metric.label}</p>
            <p className="mt-2 text-2xl font-semibold text-white">{metric.value}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <SectionCard
          title="Estado de integracion"
          eyebrow="Inbox"
          description="La API de Moto Club hoy expone contenido del sitio, eventos, galeria y novedades, pero no conversaciones entrantes."
        >
          <div className="space-y-4">
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-slate-400">Origen actual de mensajes</p>
                  <p className="mt-2 text-white">
                    {messages.length > 0
                      ? "Mock operativo para disenar la bandeja"
                      : "Sin conversaciones disponibles"}
                  </p>
                </div>
                <StatusBadge tone="amber">Demo</StatusBadge>
              </div>
              <p className="mt-3 text-sm text-slate-300">
                La integracion real de inbox quedara lista cuando conectemos Meta,
                Instagram o WhatsApp Business. Mientras tanto, esta vista sirve para
                validar flujos de respuesta, estados y sugerencias IA.
              </p>
            </div>

            {motoclubSummary ? (
              <div className="rounded-[24px] border border-cyan-400/20 bg-cyan-400/5 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm text-cyan-100">Contexto vivo del cliente</p>
                    <h3 className="mt-1 text-lg font-semibold text-white">
                      {motoclubSummary.siteContent.heroTitle}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300">
                      {motoclubSummary.siteContent.contactText}
                    </p>
                  </div>
                  <StatusBadge tone="sky">
                    {motoclubSummary.publishedEventsCount} eventos publicados
                  </StatusBadge>
                </div>
                <p className="mt-4 text-sm text-slate-200">
                  Este contexto ya puede alimentar sugerencias de respuesta mas reales
                  aunque la bandeja todavia no este conectada a un proveedor de mensajes.
                </p>
              </div>
            ) : null}

            <div className="rounded-[24px] border border-dashed border-white/10 bg-white/5 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-300">
                Proximo paso recomendado
              </p>
              <p className="mt-3 text-white">
                Conectar mensajes entrantes desde Meta o WhatsApp y guardar el historial
                en Prisma para unificarlo con las sugerencias IA.
              </p>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="Inbox unificada"
          eyebrow="Conversaciones"
          description="Cada mensaje muestra su estado y una respuesta sugerida por IA para acelerar la gestion."
        >
          {messages.length === 0 ? (
            <div className="rounded-[24px] border border-dashed border-white/10 bg-white/5 p-8 text-center">
              <p className="text-lg font-semibold text-white">No hay mensajes cargados</p>
              <p className="mt-2 text-sm text-slate-300">
                Cuando conectemos inbox real o carguemos mas demo data, van a aparecer aca.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => (
                <article
                  key={message.id}
                  className="rounded-[28px] border border-white/10 bg-white/5 p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-cyan-200">
                        {`${message.clientName} · ${message.socialNetwork}`}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold text-white">
                        {message.author}
                      </h3>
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
          )}
        </SectionCard>
      </section>
    </AppShell>
  );
}
