import { AppShell } from "@/components/layout/app-shell";
import { SectionCard } from "@/components/shared/section-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { getPosts } from "@/lib/data";
import { formatCompactDate } from "@/lib/utils";
import { Post } from "@/types";

export const dynamic = "force-dynamic";

export default async function CalendarPage() {
  const posts = await getPosts();

  const groupedByDay = posts.reduce<Record<string, Post[]>>(
    (accumulator: Record<string, Post[]>, post) => {
      const key = post.scheduledFor.slice(0, 10);
      accumulator[key] = [...(accumulator[key] ?? []), post];
      return accumulator;
    },
    {},
  );

  return (
    <AppShell
      title="Calendario de contenido"
      description="Agenda visual de publicaciones programadas para facilitar seguimiento, filtros y cambios de estado."
    >
      <SectionCard
        title="Semana actual"
        eyebrow="Agenda"
        description="Diseno inicial para evolucionar a una grilla completa por semana o mes."
      >
        {Object.keys(groupedByDay).length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-white/10 bg-white/5 p-8 text-center">
            <p className="text-lg font-semibold text-white">Todavia no hay piezas sincronizadas</p>
            <p className="mt-2 text-sm text-slate-300">
              Cuando Moto Club tenga eventos o novedades en la API, van a aparecer aca.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 xl:grid-cols-3">
            {Object.entries(groupedByDay).map(([day, dayPosts]) => (
              <div
                key={day}
                className="rounded-[24px] border border-white/10 bg-white/5 p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-white">
                    {formatCompactDate(`${day}T00:00:00.000Z`)}
                  </h3>
                  <StatusBadge tone="sky">{dayPosts.length} piezas</StatusBadge>
                </div>
                <div className="mt-4 space-y-4">
                  {dayPosts.map((post) => (
                    <div key={post.id} className="rounded-2xl border border-white/10 p-4">
                      <p className="text-sm text-cyan-200">{post.clientName}</p>
                      <p className="mt-1 font-medium text-white">{post.title}</p>
                      <p className="mt-2 text-sm text-slate-300">{post.socialNetwork}</p>
                      <p className="mt-2 text-xs uppercase tracking-[0.25em] text-slate-400">
                        {post.status}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </SectionCard>
    </AppShell>
  );
}
