import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { SectionCard } from "@/components/shared/section-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { getClients, getMotoclubContentSummary, getPosts } from "@/lib/data";
import {
  getMotoclubEvents,
  getMotoclubGallery,
  getMotoclubNews,
  getMotoclubIntegrationSnapshot,
} from "@/lib/motoclub-api";
import { formatCompactDate } from "@/lib/utils";
import {
  deleteMotoclubNewsAction,
  deleteMotoclubEventAction,
  deleteMotoclubGalleryAction,
  saveMotoclubEventAction,
  saveMotoclubGalleryAction,
  saveMotoclubNewsAction,
} from "./actions";

export const dynamic = "force-dynamic";

function getStatusMessage(status?: string) {
  const messages: Record<string, { label: string; tone: "emerald" | "amber" | "rose" }> = {
    "created-news": { label: "Novedad creada correctamente", tone: "emerald" },
    "updated-news": { label: "Novedad actualizada correctamente", tone: "emerald" },
    "created-event": { label: "Evento creado correctamente", tone: "emerald" },
    "updated-event": { label: "Evento actualizado correctamente", tone: "emerald" },
    "deleted-event": { label: "Evento eliminado correctamente", tone: "emerald" },
    "deleted-news": { label: "Novedad eliminada correctamente", tone: "emerald" },
    "created-gallery": { label: "Foto de galeria creada correctamente", tone: "emerald" },
    "deleted-gallery": { label: "Foto de galeria eliminada correctamente", tone: "emerald" },
    "error-news": { label: "Faltan datos obligatorios para guardar la novedad", tone: "rose" },
    "error-event": { label: "Faltan datos obligatorios para guardar el evento", tone: "rose" },
    "error-gallery": { label: "Faltan datos obligatorios para guardar la foto", tone: "rose" },
    "error-delete-news": { label: "No se pudo eliminar la novedad", tone: "rose" },
    "error-delete-event": { label: "No se pudo eliminar el evento", tone: "rose" },
    "error-delete-gallery": { label: "No se pudo eliminar la foto", tone: "rose" },
  };

  return status ? messages[status] ?? null : null;
}

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ kind?: string; id?: string; status?: string }>;
}) {
  const params = await searchParams;
  const integration = getMotoclubIntegrationSnapshot();
  const [posts, clients, motoclubSummary, newsItems, eventItems, galleryItems] = await Promise.all([
    getPosts(),
    getClients(),
    getMotoclubContentSummary(),
    integration.configured ? getMotoclubNews() : Promise.resolve([]),
    integration.configured ? getMotoclubEvents() : Promise.resolve([]),
    integration.configured ? getMotoclubGallery() : Promise.resolve([]),
  ]);

  const metrics = [
    { label: "Total de piezas", value: String(posts.length) },
    {
      label: "Programadas",
      value: String(posts.filter((post) => post.status === "Programada").length),
    },
    {
      label: "Publicadas",
      value: String(posts.filter((post) => post.status === "Publicada").length),
    },
    {
      label: "Borradores",
      value: String(posts.filter((post) => post.status === "Borrador").length),
    },
  ];

  const selectedNews =
    params.kind === "news" && params.id
      ? newsItems.find((item) => item.id === params.id) ?? null
      : null;
  const selectedEvent =
    params.kind === "event" && params.id
      ? eventItems.find((item) => item.id === params.id) ?? null
      : null;
  const statusMessage = getStatusMessage(params.status);

  return (
    <AppShell
      title="Publicaciones"
      description="Gestion visual para crear, revisar y programar contenido por cliente y red social."
      action={
        <Link
          href="/publicaciones"
          className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
        >
          Nueva publicacion
        </Link>
      }
    >
      {statusMessage ? (
        <div className="mb-6">
          <StatusBadge tone={statusMessage.tone}>{statusMessage.label}</StatusBadge>
        </div>
      ) : null}

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-[24px] border border-white/10 bg-white/5 p-5"
          >
            <p className="text-sm text-slate-400">{metric.label}</p>
            <p className="mt-2 text-2xl font-semibold text-white">{metric.value}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <div className="space-y-6">
          <SectionCard
            title={selectedNews ? "Editar novedad" : "Crear novedad"}
            eyebrow="News"
            description={
              integration.configured
                ? "Formulario conectado a POST y PUT reales sobre /api/news."
                : "Configura la integracion para habilitar acciones reales sobre novedades."
            }
          >
            <form action={saveMotoclubNewsAction} className="grid gap-4">
              <input type="hidden" name="id" value={selectedNews?.id ?? ""} />
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Titulo</span>
                <input
                  name="title"
                  defaultValue={selectedNews?.title ?? ""}
                  disabled={!integration.configured}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white disabled:opacity-50"
                  placeholder="Nuevo encuentro confirmado"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Slug</span>
                <input
                  name="slug"
                  defaultValue={selectedNews?.slug ?? ""}
                  disabled={!integration.configured}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white disabled:opacity-50"
                  placeholder="nuevo-encuentro-confirmado"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Resumen</span>
                <textarea
                  name="summary"
                  rows={3}
                  defaultValue={selectedNews?.summary ?? ""}
                  disabled={!integration.configured}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white disabled:opacity-50"
                  placeholder="Ya tenemos fecha para la proxima salida."
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Contenido</span>
                <textarea
                  name="content"
                  rows={6}
                  defaultValue={selectedNews?.content ?? ""}
                  disabled={!integration.configured}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white disabled:opacity-50"
                  placeholder="Texto completo de la novedad."
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Imagen de portada</span>
                <input
                  name="coverImage"
                  defaultValue={selectedNews?.coverImage ?? ""}
                  disabled={!integration.configured}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white disabled:opacity-50"
                  placeholder="https://... o /uploads/imagen.jpg"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">
                  O subir imagen desde archivo
                </span>
                <input
                  type="file"
                  name="coverImageFile"
                  accept="image/*"
                  disabled={!integration.configured}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 file:mr-4 file:rounded-full file:border-0 file:bg-cyan-400 file:px-4 file:py-2 file:font-semibold file:text-slate-950 disabled:opacity-50"
                />
              </label>
              <label className="flex items-center gap-3 text-sm text-slate-200">
                <input
                  type="checkbox"
                  name="published"
                  defaultChecked={selectedNews?.published ?? true}
                  disabled={!integration.configured}
                />
                Publicada
              </label>
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={!integration.configured}
                  className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 disabled:opacity-50"
                >
                  {selectedNews ? "Guardar cambios" : "Crear novedad"}
                </button>
                {selectedNews ? (
                  <Link
                    href="/publicaciones"
                    className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white"
                  >
                    Cancelar edicion
                  </Link>
                ) : null}
              </div>
            </form>
          </SectionCard>

          <SectionCard
            title={selectedEvent ? "Editar evento" : "Crear evento"}
            eyebrow="Events"
            description={
              integration.configured
                ? "Formulario conectado a POST y PUT reales sobre /api/events."
                : "Configura la integracion para habilitar acciones reales sobre eventos."
            }
          >
            <form action={saveMotoclubEventAction} className="grid gap-4">
              <input type="hidden" name="id" value={selectedEvent?.id ?? ""} />
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Titulo</span>
                <input
                  name="title"
                  defaultValue={selectedEvent?.title ?? ""}
                  disabled={!integration.configured}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white disabled:opacity-50"
                  placeholder="Rodada del fin de semana"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Descripcion</span>
                <textarea
                  name="description"
                  rows={4}
                  defaultValue={selectedEvent?.description ?? ""}
                  disabled={!integration.configured}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white disabled:opacity-50"
                  placeholder="Salida grupal con punto de encuentro en plaza central."
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Fecha y hora ISO</span>
                <input
                  name="date"
                  defaultValue={selectedEvent?.date ?? ""}
                  disabled={!integration.configured}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white disabled:opacity-50"
                  placeholder="2026-07-10T15:00:00.000Z"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Ubicacion</span>
                <input
                  name="location"
                  defaultValue={selectedEvent?.location ?? ""}
                  disabled={!integration.configured}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white disabled:opacity-50"
                  placeholder="San Salvador de Jujuy"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Imagen de portada</span>
                <input
                  name="coverImage"
                  defaultValue={selectedEvent?.coverImage ?? ""}
                  disabled={!integration.configured}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white disabled:opacity-50"
                  placeholder="https://... o /uploads/imagen.jpg"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">
                  O subir imagen desde archivo
                </span>
                <input
                  type="file"
                  name="coverImageFile"
                  accept="image/*"
                  disabled={!integration.configured}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 file:mr-4 file:rounded-full file:border-0 file:bg-cyan-400 file:px-4 file:py-2 file:font-semibold file:text-slate-950 disabled:opacity-50"
                />
              </label>
              <label className="flex items-center gap-3 text-sm text-slate-200">
                <input
                  type="checkbox"
                  name="published"
                  defaultChecked={selectedEvent?.published ?? true}
                  disabled={!integration.configured}
                />
                Publicado
              </label>
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={!integration.configured}
                  className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 disabled:opacity-50"
                >
                  {selectedEvent ? "Guardar cambios" : "Crear evento"}
                </button>
                {selectedEvent ? (
                  <Link
                    href="/publicaciones"
                    className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white"
                  >
                    Cancelar edicion
                  </Link>
                ) : null}
              </div>
            </form>
          </SectionCard>

          <SectionCard
            title="Subir foto a galeria"
            eyebrow="Gallery"
            description={
              integration.configured
                ? "Sube una imagen al proveedor configurado y la registra en /api/gallery."
                : "Configura la integracion para habilitar altas reales de galeria."
            }
          >
            <form action={saveMotoclubGalleryAction} className="grid gap-4">
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Titulo</span>
                <input
                  name="title"
                  disabled={!integration.configured}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white disabled:opacity-50"
                  placeholder="Encuentro en ruta"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Descripcion corta</span>
                <textarea
                  name="caption"
                  rows={3}
                  disabled={!integration.configured}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white disabled:opacity-50"
                  placeholder="Salida grupal de junio"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Categoria</span>
                <input
                  name="category"
                  defaultValue="rodadas"
                  disabled={!integration.configured}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white disabled:opacity-50"
                  placeholder="rodadas"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">URL manual de imagen</span>
                <input
                  name="imageUrl"
                  disabled={!integration.configured}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white disabled:opacity-50"
                  placeholder="https://... o /uploads/imagen.jpg"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">O subir imagen desde archivo</span>
                <input
                  type="file"
                  name="imageFile"
                  accept="image/*"
                  disabled={!integration.configured}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 file:mr-4 file:rounded-full file:border-0 file:bg-cyan-400 file:px-4 file:py-2 file:font-semibold file:text-slate-950 disabled:opacity-50"
                />
              </label>
              <label className="flex items-center gap-3 text-sm text-slate-200">
                <input type="checkbox" name="published" defaultChecked disabled={!integration.configured} />
                Publicada
              </label>
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={!integration.configured}
                  className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 disabled:opacity-50"
                >
                  Subir a galeria
                </button>
              </div>
            </form>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard
            title="Pipeline de contenido"
            eyebrow="Estados"
            description="Vista consolidada de eventos y novedades transformados al flujo editorial del panel."
          >
            {posts.length === 0 ? (
              <div className="rounded-[24px] border border-dashed border-white/10 bg-white/5 p-8 text-center">
                <p className="text-lg font-semibold text-white">No hay piezas cargadas</p>
                <p className="mt-2 text-sm text-slate-300">
                  Cuando la API externa tenga eventos o novedades, van a aparecer aca.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {posts.map((post) => {
                  const isEvent = post.id.startsWith("event-");
                  const rawId = post.id.replace(/^event-|^news-/, "");
                  const source = isEvent ? "Evento API" : post.id.startsWith("news-") ? "Novedad API" : "Contenido interno";
                  const editHref = isEvent
                    ? `/publicaciones?kind=event&id=${rawId}`
                    : post.id.startsWith("news-")
                      ? `/publicaciones?kind=news&id=${rawId}`
                      : null;

                  return (
                    <article
                      key={post.id}
                      className="rounded-[24px] border border-white/10 bg-white/5 p-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm text-cyan-200">
                              {`${post.clientName} · ${post.socialNetwork}`}
                            </p>
                            <StatusBadge tone="slate">{source}</StatusBadge>
                          </div>
                          <h3 className="mt-2 text-lg font-semibold text-white">{post.title}</h3>
                        </div>
                        <div className="flex items-center gap-2">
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
                          {editHref ? (
                            <Link
                              href={editHref}
                              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white"
                            >
                              Editar
                            </Link>
                          ) : null}
                          {isEvent ? (
                            <form action={deleteMotoclubEventAction}>
                              <input type="hidden" name="id" value={rawId} />
                              <button
                                type="submit"
                                className="rounded-full border border-rose-400/20 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-100"
                              >
                                Borrar
                              </button>
                            </form>
                          ) : post.id.startsWith("news-") ? (
                            <form action={deleteMotoclubNewsAction}>
                              <input type="hidden" name="id" value={rawId} />
                              <button
                                type="submit"
                                className="rounded-full border border-rose-400/20 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-100"
                              >
                                Borrar
                              </button>
                            </form>
                          ) : null}
                        </div>
                      </div>
                      <p className="mt-3 text-sm text-slate-300">{post.copy}</p>
                      <p className="mt-4 text-sm text-slate-400">
                        Fecha: {formatCompactDate(post.scheduledFor)}
                      </p>
                    </article>
                  );
                })}
              </div>
            )}
          </SectionCard>

          <SectionCard
            title="Sincronizacion activa"
            eyebrow="Live API"
            description="Resumen del contenido externo ya disponible para crear, editar y revisar desde el panel."
          >
            {motoclubSummary ? (
              <div className="space-y-4">
                <div className="rounded-[24px] border border-cyan-400/20 bg-cyan-400/5 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-sm text-cyan-100">Hero actual</p>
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
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                    <p className="text-sm text-slate-400">Novedades</p>
                    <p className="mt-2 text-2xl font-semibold text-white">
                      {motoclubSummary.newsCount}
                    </p>
                  </div>
                  <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                    <p className="text-sm text-slate-400">Eventos</p>
                    <p className="mt-2 text-2xl font-semibold text-white">
                      {motoclubSummary.eventsCount}
                    </p>
                  </div>
                  <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                    <p className="text-sm text-slate-400">Galeria</p>
                    <p className="mt-2 text-2xl font-semibold text-white">
                      {motoclubSummary.galleryCount}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-[24px] border border-dashed border-white/10 bg-white/5 p-8 text-center">
                <p className="text-lg font-semibold text-white">Integracion no configurada</p>
                <p className="mt-2 text-sm text-slate-300">
                  Completa `MOTOCLUB_API_BASE_URL` y `SAAS_PANEL_API_TOKEN` para habilitar creacion y edicion reales.
                </p>
              </div>
            )}
          </SectionCard>

          <SectionCard
            title="Galeria actual"
            eyebrow="Media"
            description="Fotos cargadas en la API remota con opcion de borrado directo desde el panel."
          >
            {galleryItems.length === 0 ? (
              <div className="rounded-[24px] border border-dashed border-white/10 bg-white/5 p-8 text-center">
                <p className="text-lg font-semibold text-white">No hay fotos cargadas</p>
                <p className="mt-2 text-sm text-slate-300">
                  Subi una imagen desde el formulario para empezar a poblar la galeria.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {galleryItems.map((item) => (
                  <article
                    key={item.id}
                    className="overflow-hidden rounded-[24px] border border-white/10 bg-white/5"
                  >
                    <div className="aspect-[4/3] bg-slate-900/50">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                          <p className="mt-1 text-sm text-slate-300">{item.caption}</p>
                        </div>
                        <StatusBadge tone={item.published ? "emerald" : "slate"}>
                          {item.category}
                        </StatusBadge>
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-3">
                        <p className="text-sm text-slate-400">
                          {formatCompactDate(item.updatedAt || item.createdAt)}
                        </p>
                        <form action={deleteMotoclubGalleryAction}>
                          <input type="hidden" name="id" value={item.id} />
                          <button
                            type="submit"
                            className="rounded-full border border-rose-400/20 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-100"
                          >
                            Borrar foto
                          </button>
                        </form>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </SectionCard>
        </div>
      </section>
    </AppShell>
  );
}
