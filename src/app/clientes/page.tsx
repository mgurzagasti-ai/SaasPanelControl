import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { SectionCard } from "@/components/shared/section-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { getClients } from "@/lib/data";

export default async function ClientsPage() {
  const clients = await getClients();

  return (
    <AppShell
      title="Gestion de clientes"
      description="Listado principal para revisar negocios, contactos, redes asociadas y estado operativo de cada cliente."
      action={
        <Link
          href="/clientes/nuevo"
          className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          Crear cliente
        </Link>
      }
    >
      <SectionCard
        title="Clientes del workspace"
        eyebrow="CRM interno"
        description="Base mock pensada para crecer hacia un panel multi-tenant con accesos propios por cliente."
      >
        <div className="grid gap-4 xl:grid-cols-3">
          {clients.map((client) => (
            <article
              key={client.id}
              className="rounded-[28px] border border-white/10 bg-white/5 p-6"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/15 text-lg font-semibold text-cyan-200">
                  {client.logo}
                </div>
                <StatusBadge tone={client.status === "Activo" ? "emerald" : "amber"}>
                  {client.status}
                </StatusBadge>
              </div>
              <h3 className="mt-5 text-xl font-semibold text-white">
                {client.businessName}
              </h3>
              <p className="mt-2 text-sm text-slate-300">{client.summary}</p>
              <div className="mt-5 space-y-2 text-sm text-slate-300">
                <p>Responsable: {client.owner}</p>
                <p>Rubro: {client.industry}</p>
                <p>Email: {client.email}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {client.socialAccounts.map((account) => (
                  <StatusBadge
                    key={`${client.id}-${account.platform}`}
                    tone={account.status === "Conectada" ? "sky" : "slate"}
                  >
                    {account.platform}
                  </StatusBadge>
                ))}
              </div>
              <Link
                href={`/clientes/${client.id}`}
                className="mt-6 inline-flex rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Ver detalle
              </Link>
            </article>
          ))}
        </div>
      </SectionCard>
    </AppShell>
  );
}
