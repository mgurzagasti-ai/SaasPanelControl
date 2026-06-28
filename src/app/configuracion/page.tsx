import { AppShell } from "@/components/layout/app-shell";
import { SectionCard } from "@/components/shared/section-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { getClients } from "@/lib/data";
import { getMotoclubIntegrationSnapshot } from "@/lib/motoclub-api";

export default async function SettingsPage() {
  const clients = await getClients();
  const motoclubIntegration = getMotoclubIntegrationSnapshot();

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

        <div className="space-y-6">
          <SectionCard
            title="API Moto Club Jujuy"
            eyebrow="Integracion"
            description="Estado base de la conexion con la API externa documentada en API_INTEGRATION_GUIDE.md."
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[24px] border border-white/10 bg-white/5 p-5">
                <div>
                  <p className="text-sm text-slate-400">Estado de configuracion</p>
                  <p className="mt-2 text-white">
                    {motoclubIntegration.configured
                      ? "Lista para consumir endpoints protegidos"
                      : "Faltan variables de entorno para activar la integracion"}
                  </p>
                </div>
                <StatusBadge
                  tone={motoclubIntegration.configured ? "emerald" : "amber"}
                >
                  {motoclubIntegration.configured ? "Configurada" : "Pendiente"}
                </StatusBadge>
              </div>

              <div className="grid gap-4">
                <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                  <p className="text-sm text-slate-400">Base URL</p>
                  <p className="mt-2 break-all text-white">{motoclubIntegration.baseUrl}</p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm text-slate-400">Bearer token</p>
                    <StatusBadge
                      tone={motoclubIntegration.hasToken ? "sky" : "amber"}
                    >
                      {motoclubIntegration.hasToken ? "Detectado" : "Faltante"}
                    </StatusBadge>
                  </div>
                  <p className="mt-3 text-sm text-slate-300">
                    Usa la variable `SAAS_PANEL_API_TOKEN` para autenticar contra
                    `/api/site-content`, `/api/events`, `/api/gallery`, `/api/news`
                    y `/api/uploads`.
                  </p>
                </div>
              </div>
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
                  defaultValue="Asistente Comercial Moto Club"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Tono de respuesta</span>
                <textarea
                  rows={3}
                  defaultValue="Cercano, comunitario y claro, con foco en eventos, rodadas y consultas del club."
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Horario de atencion</span>
                <input
                  defaultValue="Todos los dias de 09:00 a 21:00"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Cuando derivar a humano</span>
                <textarea
                  rows={4}
                  defaultValue="Derivar cuando consulten por organizacion de eventos, alianzas, reclamos o coordinacion especial."
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
                />
              </label>
            </form>
          </SectionCard>
        </div>
      </section>
    </AppShell>
  );
}
