"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import { generateAiDraftAction } from "@/app/ia/actions";
import { initialAiDraftState } from "@/app/ia/state";
import { SectionCard } from "@/components/shared/section-card";

type AiGeneratorProps = {
  clientId: string;
};

export function AiGenerator({ clientId }: AiGeneratorProps) {
  const [state, formAction, pending] = useActionState(
    generateAiDraftAction,
    initialAiDraftState,
  );
  const [copied, setCopied] = useState(false);
  const values = state?.values ?? initialAiDraftState.values;

  const prompt = state.generated?.prompt ?? "";
  const workflow = state.generated?.workflow ?? "";
  const contextSummary = state.generated?.contextSummary ?? "";

  useEffect(() => {
    if (!copied) {
      return;
    }

    const timeoutId = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timeoutId);
  }, [copied]);

  async function handleCopy() {
    const content = [prompt].filter(Boolean).join("\n\n");

    if (!content) {
      return;
    }

    await navigator.clipboard.writeText(content);
    setCopied(true);
  }

  return (
    <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <SectionCard
        title="Brief de publicacion"
        eyebrow="Input"
        description="Completa el brief y el panel te prepara un prompt listo para usar con ChatGPT Plus."
      >
        <form id="ai-generator-form" action={formAction} className="space-y-4">
          <input type="hidden" name="clientId" value={clientId} />

          {[
            ["product", "Producto o servicio"],
            ["price", "Precio"],
            ["promotion", "Promocion"],
            ["tone", "Tono"],
            ["network", "Red social destino"],
            ["objective", "Objetivo"],
          ].map(([key, label]) => (
            <label key={key} className="block">
              <span className="mb-2 block text-sm text-slate-300">{label}</span>
              <input
                name={key}
                defaultValue={values[key as keyof typeof values]}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
              />
            </label>
          ))}

          <label className="block">
            <span className="mb-2 block text-sm text-slate-300">Contexto extra</span>
            <textarea
              name="extraContext"
              defaultValue={values.extraContext}
              rows={4}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
              placeholder="Ej: destacar fecha tentativa, invitar a familias, pedir que consulten por privado."
            />
          </label>

          <button
            type="submit"
            disabled={pending}
            className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? "Preparando..." : "Preparar prompt"}
          </button>

          {state.error ? <p className="text-sm text-rose-300">{state.error}</p> : null}
        </form>
      </SectionCard>

      <SectionCard
        title="Prompt listo para ChatGPT"
        eyebrow="Output"
        description="Modo manual: copia este prompt, pégalo en ChatGPT Plus y usa la respuesta donde te convenga."
      >
        <div className="space-y-4">
          <div className="rounded-[28px] border border-cyan-400/15 bg-cyan-400/10 p-6">
            <pre className="whitespace-pre-wrap text-sm leading-7 text-slate-100">
              {prompt || "Prepara el brief para ver aca el prompt listo para copiar en ChatGPT."}
            </pre>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Flujo recomendado</p>
            <p className="mt-3 text-sm leading-7 text-slate-200">
              {workflow || "Todavia no hay flujo preparado."}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Contexto usado</p>
            <pre className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-200">
              {contextSummary || "Todavia no hay contexto consolidado."}
            </pre>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!prompt}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-left text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {copied ? "Prompt copiado" : "Copiar prompt"}
          </button>
          <button
            type="submit"
            form="ai-generator-form"
            disabled={pending}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-left text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Preparar una nueva version
          </button>
          <div className="rounded-2xl border border-dashed border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-300">
            Paso siguiente: pegar el prompt en ChatGPT Plus y traer la respuesta al panel.
          </div>
          <div className="rounded-2xl border border-dashed border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-300">
            Escalable luego: cambiar este flujo manual por generacion via API cuando te convenga.
          </div>
        </div>
      </SectionCard>
    </section>
  );
}
