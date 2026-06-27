import { AppShell } from "@/components/layout/app-shell";
import { SectionCard } from "@/components/shared/section-card";
import { aiPromptPreview } from "@/lib/mock-data";

export default function AiPage() {
  return (
    <AppShell
      title="Generador IA simulado"
      description="Interfaz lista para conectar OpenAI en una etapa posterior sin cambiar la experiencia base del producto."
    >
      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <SectionCard
          title="Brief de publicacion"
          eyebrow="Input"
          description="Campos sugeridos por el plan para generar texto con el tono correcto."
        >
          <form className="space-y-4">
            {[
              ["Producto o servicio", aiPromptPreview.product],
              ["Precio", aiPromptPreview.price],
              ["Promocion", aiPromptPreview.promotion],
              ["Tono", aiPromptPreview.tone],
              ["Red social destino", aiPromptPreview.network],
              ["Objetivo", aiPromptPreview.objective],
            ].map(([label, value]) => (
              <label key={label} className="block">
                <span className="mb-2 block text-sm text-slate-300">{label}</span>
                <input
                  defaultValue={value}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
                />
              </label>
            ))}
            <button
              type="button"
              className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950"
            >
              Generar texto sugerido
            </button>
          </form>
        </SectionCard>

        <SectionCard
          title="Resultado esperado"
          eyebrow="Output"
          description="Mock del contenido que luego devolvera OpenAI API."
        >
          <div className="rounded-[28px] border border-cyan-400/15 bg-cyan-400/10 p-6">
            <p className="text-sm leading-7 text-slate-100">{aiPromptPreview.result}</p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              "Guardar como borrador",
              "Programar publicacion",
              "Enviar a aprobacion",
              "Generar una nueva version",
            ].map((action) => (
              <button
                key={action}
                type="button"
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-left text-sm font-medium text-white"
              >
                {action}
              </button>
            ))}
          </div>
        </SectionCard>
      </section>
    </AppShell>
  );
}
