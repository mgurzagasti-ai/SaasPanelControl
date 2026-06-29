import Link from "next/link";
import { StatCard } from "@/components/dashboard/stat-card";
import { AppShell } from "@/components/layout/app-shell";
import { SectionCard } from "@/components/shared/section-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { getDashboardData } from "@/lib/data";
import { formatCompactDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const { activities, clients, dashboardMetrics, motoclubSummary, posts, tasks } =
    await getDashboardData();

  return (
    <AppShell
      title="Dashboard operativo"
      description="Resumen central para administrar clientes, sitios web, redes sociales, publicaciones y conversaciones pendientes desde una sola vista."
      action={
        <Link
          href="/clientes/nuevo"
          className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
        >
          Nuevo cliente
        </Link>
      }
    >
      <section className="grid gap-4 xl:grid-cols-4">
        {dashboardMetrics.map((metric) => (
          <StatCard key={metric.label} {...metric} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <SectionCard
          title="Actividad reciente"
          eyebrow="Monitoreo"
          description="Eventos destacados del dia para no perder el pulso de la operacion."
        >
          <div className="space-y-4">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="rounded-[24px] border border-white/10 bg-white/5 p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-white">{activity.title}</h3>
                  <StatusBadge tone="sky">{activity.time}</StatusBadge>
                </div>
                <p className="mt-2 text-sm text-slate-300">{activity.detail}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Tareas pendientes"
          eyebrow="Focus"
          description="Bloque corto para ordenar la proxima accion por prioridad."
        >
          <div className="space-y-4">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="rounded-[24px] border border-white/10 bg-white/5 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-white">{task.title}</h3>
                  <StatusBadge
                    tone={
                      task.priority === "Alta"
                        ? "rose"
                        : task.priority === "Media"
                          ? "amber"
                          : "slate"
                    }
                  >
                    {task.priority}
                  </StatusBadge>
                </div>
                <p className="mt-2 text-sm text-slate-300">{task.clientName}</p>
                <p className="mt-2 text-sm text-cyan-200">Vence: {task.dueLabel}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </section>

      {motoclubSummary ? (
        <SectionCard
          title="Sincronizacion Moto Club"
          eyebrow="Live API"
          description="Resumen real del contenido externo consumido desde la API documentada del sitio."
        >
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {[
              ["Eventos", String(motoclubSummary.eventsCount)],
              ["Eventos publicados", String(motoclubSummary.publishedEventsCount)],
              ["Novedades", String(motoclubSummary.newsCount)],
              ["Novedades publicadas", String(motoclubSummary.publishedNewsCount)],
              ["Galeria", String(motoclubSummary.galleryCount)],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-[24px] border border-white/10 bg-white/5 p-5"
              >
                <p className="text-sm text-slate-400">{label}</p>
                <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-[24px] border border-cyan-400/20 bg-cyan-400/5 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm text-cyan-100">Hero actual del sitio</p>
                <h3 className="mt-1 text-lg font-semibold text-white">
                  {motoclubSummary.siteContent.heroTitle}
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  {motoclubSummary.siteContent.heroSubtitle}
                </p>
              </div>
              <StatusBadge tone="sky">
                Sync: {formatCompactDate(motoclubSummary.lastSyncAt)}
              </StatusBadge>
            </div>
          </div>
        </SectionCard>
      ) : null}

      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <SectionCard
          title="Proximas publicaciones"
          eyebrow="Contenido"
          description="Vista rapida de las piezas programadas y en revision."
        >
          <div className="overflow-hidden rounded-[24px] border border-white/10">
            <table className="min-w-full divide-y divide-white/10 text-left text-sm">
              <thead className="bg-white/5 text-slate-300">
                <tr>
                  <th className="px-4 py-3">Cliente</th>
                  <th className="px-4 py-3">Red</th>
                  <th className="px-4 py-3">Fecha</th>
                  <th className="px-4 py-3">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 bg-slate-950/35">
                {posts.map((post) => (
                  <tr key={post.id}>
                    <td className="px-4 py-4 text-white">{post.clientName}</td>
                    <td className="px-4 py-4 text-slate-300">{post.socialNetwork}</td>
                    <td className="px-4 py-4 text-slate-300">
                      {formatCompactDate(post.scheduledFor)}
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge
                        tone={
                          post.status === "Programada"
                            ? "sky"
                            : post.status === "Publicada"
                              ? "emerald"
                              : post.status === "Pendiente de aprobacion"
                                ? "amber"
                                : "slate"
                        }
                      >
                        {post.status}
                      </StatusBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        <SectionCard
          title="Salud de clientes"
          eyebrow="Seguimiento"
          description="Estado rapido de sitios y redes mas sensibles."
        >
          <div className="space-y-4">
            {clients.map((client) => (
              <div
                key={client.id}
                className="rounded-[24px] border border-white/10 bg-white/5 p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-white">{client.businessName}</h3>
                    <p className="text-sm text-slate-300">{client.industry}</p>
                  </div>
                  <StatusBadge
                    tone={client.website.status === "Online" ? "emerald" : "amber"}
                  >
                    {client.website.status}
                  </StatusBadge>
                </div>
                <p className="mt-3 text-sm text-slate-300">{client.summary}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </section>
    </AppShell>
  );
}
