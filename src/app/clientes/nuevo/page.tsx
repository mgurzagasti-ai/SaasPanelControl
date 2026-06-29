import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { SectionCard } from "@/components/shared/section-card";
import { createClientAction } from "@/app/clientes/nuevo/actions";

type NewClientPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function readStatusMessage(status?: string) {
  if (status === "mock-mode") {
    return "El alta real de clientes necesita DATABASE_URL y USE_MOCK_DATA=false.";
  }

  if (status === "missing-fields") {
    return "Completa al menos el nombre comercial antes de guardar.";
  }

  if (status === "slug-exists") {
    return "Ya existe un cliente con ese nombre o slug. Proba con otro nombre comercial.";
  }

  return "";
}

export default async function NewClientPage({ searchParams }: NewClientPageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const status = typeof resolvedSearchParams?.status === "string" ? resolvedSearchParams.status : undefined;
  const statusMessage = readStatusMessage(status);
  const isMockMode = process.env.USE_MOCK_DATA !== "false" || !process.env.DATABASE_URL;

  return (
    <AppShell
      title="Nuevo cliente"
      description="Alta inicial del negocio para empezar a operar contenido, mensajes y automatizaciones desde el panel."
      action={
        <Link
          href="/clientes"
          className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          Volver a clientes
        </Link>
      }
    >
      {statusMessage ? (
        <div className="rounded-[24px] border border-amber-300/20 bg-amber-300/10 p-4 text-sm text-amber-100">
          {statusMessage}
        </div>
      ) : null}

      {isMockMode ? (
        <div className="rounded-[24px] border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm text-cyan-100">
          El proyecto sigue leyendo datos mock. Para que este formulario cree clientes reales, define `DATABASE_URL` y pon `USE_MOCK_DATA="false"` en `.env.local`.
        </div>
      ) : null}

      <SectionCard
        title="Ficha inicial"
        eyebrow="Alta"
        description="Completa los datos basicos del negocio. El panel crea tambien la estructura inicial de sitio, redes y asistente."
      >
        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm text-cyan-100">
          Podes crear el cliente solo con el nombre comercial. Si faltan datos, el panel los guarda como pendientes para completarlos despues.
        </div>
        <form action={createClientAction} className="grid gap-5 xl:grid-cols-2">
          {[
            ["businessName", "Nombre comercial", "Ej: Panaderia San Jorge"],
            ["owner", "Responsable (opcional)", "Ej: Maria Gomez"],
            ["email", "Email (opcional)", "contacto@cliente.com"],
            ["phone", "Telefono (opcional)", "+54 388 ..."],
            ["industry", "Rubro (opcional)", "Ej: Gastronomia, indumentaria, eventos"],
            ["address", "Ubicacion (opcional)", "Ciudad, provincia o direccion"],
            ["websiteUrl", "Sitio web", "https://... (opcional)"],
            ["repositoryUrl", "Repositorio", "https://github.com/... (opcional)"],
            ["instagramHandle", "Instagram", "@cuenta (opcional)"],
            ["facebookHandle", "Facebook", "Pagina o perfil (opcional)"],
            ["youtubeHandle", "YouTube", "Canal (opcional)"],
          ].map(([name, label, placeholder]) => (
            <label key={name} className="block">
              <span className="mb-2 block text-sm text-slate-300">{label}</span>
              <input
                name={name}
                placeholder={placeholder}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500"
              />
            </label>
          ))}

          <label className="block xl:col-span-2">
            <span className="mb-2 block text-sm text-slate-300">Resumen del cliente (opcional)</span>
            <textarea
              name="summary"
              rows={5}
              placeholder="Describe que vende, a quien le habla y que necesita comunicar."
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500"
            />
          </label>

          <div className="xl:col-span-2 flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Crear cliente
            </button>
            <Link
              href="/clientes"
              className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Cancelar
            </Link>
          </div>
        </form>
      </SectionCard>
    </AppShell>
  );
}
