import { AppShell } from "@/components/layout/app-shell";
import { SectionCard } from "@/components/shared/section-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { getClients, getPosts } from "@/lib/data";
import { formatCompactDate } from "@/lib/utils";

export default async function PostsPage() {
  const [posts, clients] = await Promise.all([getPosts(), getClients()]);

  return (
    <AppShell
      title="Publicaciones"
      description="Gestion visual para crear, revisar y programar contenido por cliente y red social."
      action={
        <button className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
          Nueva publicacion
        </button>
      }
    >
      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <SectionCard
          title="Composer demo"
          eyebrow="Workflow"
          description="Interfaz inicial para construir el formulario real de publicaciones."
        >
          <form className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">Cliente</span>
              <select className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white">
                {clients.map((client) => (
                  <option key={client.id}>{client.businessName}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">Red social</span>
              <select className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white">
                <option>Instagram</option>
                <option>Facebook</option>
                <option>YouTube</option>
              </select>
            </label>
            <label className="block md:col-span-2">
              <span className="mb-2 block text-sm text-slate-300">Titulo</span>
              <input
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
                placeholder="Proximo encuentro del club"
              />
            </label>
            <label className="block md:col-span-2">
              <span className="mb-2 block text-sm text-slate-300">Texto</span>
              <textarea
                rows={6}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
                placeholder="Escribi el copy principal..."
              />
            </label>
            <div className="flex flex-wrap gap-3 md:col-span-2">
              <button
                type="button"
                className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950"
              >
                Guardar borrador
              </button>
              <button
                type="button"
                className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white"
              >
                Marcar como programada
              </button>
            </div>
          </form>
        </SectionCard>

        <SectionCard
          title="Pipeline de contenido"
          eyebrow="Estados"
          description="Tabla de piezas demo con el flujo editorial del cliente activo."
        >
          <div className="space-y-4">
            {posts.map((post) => (
              <article
                key={post.id}
                className="rounded-[24px] border border-white/10 bg-white/5 p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-cyan-200">{`${post.clientName} · ${post.socialNetwork}`}</p>
                    <h3 className="mt-2 text-lg font-semibold text-white">{post.title}</h3>
                  </div>
                  <StatusBadge
                    tone={
                      post.status === "Publicada"
                        ? "emerald"
                        : post.status === "Programada"
                          ? "sky"
                          : post.status === "Pendiente de aprobacion"
                            ? "amber"
                            : "slate"
                    }
                  >
                    {post.status}
                  </StatusBadge>
                </div>
                <p className="mt-3 text-sm text-slate-300">{post.copy}</p>
                <p className="mt-4 text-sm text-slate-400">
                  Fecha: {formatCompactDate(post.scheduledFor)}
                </p>
              </article>
            ))}
          </div>
        </SectionCard>
      </section>
    </AppShell>
  );
}
