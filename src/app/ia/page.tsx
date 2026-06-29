import { AppShell } from "@/components/layout/app-shell";
import { getClientBySlug } from "@/lib/data";
import { AiGenerator } from "@/app/ia/ai-generator";

export default async function AiPage() {
  const client = await getClientBySlug("motoclubjujuy");

  return (
    <AppShell
      title="Agente IA manual"
      description="Asistente semi automatico para preparar prompts y usar ChatGPT Plus sin costo de API."
    >
      <div className="mb-6 rounded-[28px] border border-white/10 bg-white/5 p-6 text-sm text-slate-300">
        <p className="text-xs uppercase tracking-[0.35em] text-cyan-200">Contexto activo</p>
        <p className="mt-3 text-lg font-semibold text-white">
          {client?.businessName ?? "Cliente principal no disponible"}
        </p>
        <p className="mt-2 leading-7">
          {client?.summary ??
            "El panel consolida el contexto del cliente para que puedas preparar mejores prompts antes de pasar por ChatGPT."}
        </p>
      </div>

      <AiGenerator clientId={client?.id ?? "motoclubjujuy"} />
    </AppShell>
  );
}
