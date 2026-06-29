import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { SectionCard } from "@/components/shared/section-card";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  getClientBySlug,
  getMessages,
  getMotoclubContentSummary,
  getPosts,
} from "@/lib/data";
import { formatCompactDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

function DetailItem({
  label,
  value,
  valueClassName = "text-white",
}: {
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <div className="h-full min-h-28 rounded-[24px] border border-white/10 bg-white/5 p-5">
      <p className="text-sm text-slate-400">{label}</p>
      <p className={`mt-2 overflow-hidden break-words text-base leading-7 ${valueClassName}`}>
        {value}
      </p>
    </div>
  );
}

export default async function ClientDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const status = typeof resolvedSearchParams?.status === "string" ? resolvedSearchParams.status : undefined;
  const [client, motoclubSummary, posts, messages] = await Promise.all([
    getClientBySlug(id),
    id === "motoclubjujuy" ? getMotoclubContentSummary() : Promise.resolve(null),
    getPosts(),
    getMessages(),
  ]);

  if (!client) {
    notFound();
  }

  const clientPosts = posts.filter((item) => item.clientId === client.id);
  const clientMessages = messages.filter((item) => item.clientId === client.id);

  return (
    <AppShell
      title={client.businessName}
      description="Vista consolidada del negocio con datos comerciales, sitio web, redes y operacion de contenido."
      action={
        <button className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
          Editar cliente
        </button>
      }
    >
      {status === "created" ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[32px] border border-emerald-300/20 bg-slate-950/95 p-7 shadow-[0_30px_120px_rgba(0,0,0,0.45)]">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300/85">
              Alta completa
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-white">
              Cliente guardado con exito
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              {client.businessName} ya fue creado en la base y esta listo para que completes el resto de la ficha cuando quieras.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/clientes/${id}`}
                className="rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
              >
                Seguir viendo cliente
              </Link>
              <Link
                href="/clientes/nuevo"
                className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Crear otro
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <SectionCard
          title="Ficha comercial"
          eyebrow="Cliente"
          description={client.summary}
        >
          <div className="grid auto-rows-fr gap-4 md:grid-cols-2">
            <DetailItem label="Responsable" value={client.owner} />
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Estado</p>
              <div className="mt-3">
                <StatusBadge tone={client.status === "Activo" ? "emerald" : "amber"}>
                  {client.status}
                </StatusBadge>
              </div>
            </div>
            <DetailItem label="Email" value={client.email} />
            <DetailItem label="Telefono" value={client.phone} />
            <DetailItem label="Direccion" value={client.address} />
          </div>
        </SectionCard>

        <SectionCard
          title="Sitio web y tecnologia"
          eyebrow="Website"
          description="Control visual de dominio, hosting y notas tecnicas."
        >
          <div className="grid auto-rows-fr gap-4 md:grid-cols-2">
            {[
              ["Dominio", client.website.domain],
              ["URL produccion", client.website.productionUrl],
              ["Repositorio", client.website.repositoryUrl],
              ["Hosting", client.website.hosting],
              ["Vence", client.website.renewalDate],
              ["Stack", client.website.technology],
            ].map(([label, value]) => (
              <DetailItem key={label} label={label} value={value} />
            ))}
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-5 md:col-span-2">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-slate-400">Estado del sitio</p>
                <StatusBadge
                  tone={client.website.status === "Online" ? "emerald" : "amber"}
                >
                  {client.website.status}
                </StatusBadge>
              </div>
              <p className="mt-3 text-slate-300">{client.website.notes}</p>
            </div>
          </div>
        </SectionCard>
      </section>

      {motoclubSummary ? (
        <SectionCard
          title="Contenido actual del sitio"
          eyebrow="Live API"
          description="Resumen tomado en tiempo real desde la API de Moto Club Jujuy."
        >
          <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Hero principal</p>
              <h3 className="mt-2 text-xl font-semibold text-white">
                {motoclubSummary.siteContent.heroTitle}
              </h3>
              <p className="mt-2 text-slate-300">
                {motoclubSummary.siteContent.heroSubtitle}
              </p>
              <p className="mt-4 text-sm text-cyan-100">
                Contacto: {motoclubSummary.siteContent.contactText}
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Eventos", String(motoclubSummary.eventsCount)],
                ["Noticias", String(motoclubSummary.newsCount)],
                ["Galeria", String(motoclubSummary.galleryCount)],
                ["Ultima sync", formatCompactDate(motoclubSummary.lastSyncAt)],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-[24px] border border-white/10 bg-white/5 p-5"
                >
                  <p className="text-sm text-slate-400">{label}</p>
                  <p className="mt-2 text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </SectionCard>
      ) : null}

      <section className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <SectionCard
          title="Redes sociales"
          eyebrow="Canales"
          description="Botones listos para futuras integraciones OAuth con Meta y YouTube."
        >
          <div className="space-y-4">
            {client.socialAccounts.map((account) => (
              <div
                key={account.platform}
                className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-white/10 bg-white/5 p-5"
              >
                <div>
                  <p className="font-semibold text-white">{account.platform}</p>
                  <p className="text-sm text-slate-300">{account.handle}</p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge tone={account.status === "Conectada" ? "sky" : "amber"}>
                    {account.status}
                  </StatusBadge>
                  <button className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white">
                    {account.status === "Conectada" ? "Revisar conexion" : "Conectar"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Publicaciones y mensajes"
          eyebrow="Operacion"
          description="Resumen del contenido y la conversacion del cliente."
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              {clientPosts.map((post) => (
                <div
                  key={post.id}
                  className="rounded-[24px] border border-white/10 bg-white/5 p-5"
                >
                  <p className="text-sm text-cyan-200">{post.socialNetwork}</p>
                  <h3 className="mt-2 font-semibold text-white">{post.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{post.copy}</p>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <p className="text-sm text-slate-400">
                      {formatCompactDate(post.scheduledFor)}
                    </p>
                    <StatusBadge tone="slate">{post.status}</StatusBadge>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              {clientMessages.map((message) => (
                <div
                  key={message.id}
                  className="rounded-[24px] border border-white/10 bg-white/5 p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-white">{message.author}</p>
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
                  <p className="mt-3 text-sm text-slate-300">{message.body}</p>
                  <p className="mt-4 text-sm text-cyan-100">
                    Sugerencia IA: {message.suggestedReply}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </SectionCard>
      </section>
    </AppShell>
  );
}
