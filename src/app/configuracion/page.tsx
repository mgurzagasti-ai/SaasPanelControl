import { AppShell } from "@/components/layout/app-shell";
import { SectionCard } from "@/components/shared/section-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { getClients } from "@/lib/data";

export default async function SettingsPage() {
  const clients = await getClients();

  return (
    <AppShell
      title="Configuracion e integraciones"
      description="Espacio para preparar conexiones sociales, agentes por cliente y futuras reglas de automatizacion."
    >
      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <SectionCard
          title="Conexiones sociales"
          eyebrow="Integraciones"
          description="Botones visuales preparados para sumar OAuth oficial sin almacenar contrasenas."
        >
          <div className="space-y-4">
            {clients.map((client) => (
              <div
                key={client.id}
                className="rounded-[24px] border border-white/10 bg-white/5 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-white">{client.businessName}</h3>
                    <p className="text-sm text-slate-300">{client.owner}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {client.socialAccounts.map((account) => (
                      <StatusBadge
                        key={`${client.id}-${account.platform}`}
                        tone={account.status === "Conectada" ? "sky" : "amber"}
                      >
                        {account.platform}: {account.status}
                      </StatusBadge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Agente IA por cliente"
          eyebrow="Automation"
          description="Interfaz inicial para configurar tono, horarios y reglas de derivacion."
        >
          <form className="space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">Nombre del agente</span>
              <input
                defaultValue="Asistente Comercial FitHouse"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">Tono de respuesta</span>
              <textarea
                rows={3}
                defaultValue="Cercano, resolutivo y motivador, con foco en convertir consultas en visitas."
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">Horario de atencion</span>
              <input
                defaultValue="Lunes a viernes de 08:00 a 21:00"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">Cuando derivar a humano</span>
              <textarea
                rows={4}
                defaultValue="Derivar cuando consulten por precios especiales, reclamos o presupuestos complejos."
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
              />
            </label>
          </form>
        </SectionCard>
      </section>
    </AppShell>
  );
}
