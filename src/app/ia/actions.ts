"use server";

import { getClientBySlug, getMotoclubContentSummary, getPosts } from "@/lib/data";
import { defaultBriefValues, type AiDraftActionState } from "@/app/ia/state";
import { type Client, type Post } from "@/types";

function readString(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function buildClientContext(client: Client | null, recentPosts: Post[], motoclubSummary: Awaited<ReturnType<typeof getMotoclubContentSummary>>) {
  const postHistory = recentPosts
    .slice(0, 3)
    .map((post) => `- ${post.title}: ${post.copy}`)
    .join("\n");

  const contentSummary = motoclubSummary
    ? [
        `Hero actual: ${motoclubSummary.siteContent.heroTitle}`,
        `Subtitulo actual: ${motoclubSummary.siteContent.heroSubtitle}`,
        `Eventos publicados: ${motoclubSummary.publishedEventsCount}/${motoclubSummary.eventsCount}`,
        `Noticias publicadas: ${motoclubSummary.publishedNewsCount}/${motoclubSummary.newsCount}`,
        `Imagenes en galeria: ${motoclubSummary.galleryCount}`,
      ].join("\n")
    : "No hay resumen sincronizado de contenido.";

  return [
    client ? `Cliente: ${client.businessName}` : "Cliente no disponible",
    client ? `Rubro: ${client.industry}` : "Rubro no disponible",
    client ? `Resumen de marca: ${client.summary}` : "Resumen de marca no disponible",
    `Contexto operativo:\n${contentSummary}`,
    postHistory ? `Ultimas publicaciones del panel:\n${postHistory}` : "Sin publicaciones previas registradas.",
  ].join("\n\n");
}

function buildChatGptPrompt(state: AiDraftActionState["values"], context: string) {
  return [
    "Actua como estratega de redes sociales para una pyme o comunidad.",
    "Escribe en espanol rioplatense, con tono humano, natural y listo para publicar.",
    "",
    "Necesito que generes:",
    "1. un copy principal",
    "2. una version corta",
    "3. una llamada a la accion",
    "4. una lista de hashtags",
    "",
    "Condiciones:",
    "- no uses markdown",
    "- evita frases vacias o demasiado genericas",
    "- que suene real y cercano",
    "- adapta el texto a Instagram y Facebook",
    "",
    `Producto o servicio: ${state.product}`,
    `Precio: ${state.price || "No informado"}`,
    `Promocion: ${state.promotion || "No informada"}`,
    `Tono buscado: ${state.tone}`,
    `Red social destino: ${state.network}`,
    `Objetivo: ${state.objective}`,
    `Contexto extra: ${state.extraContext || "Sin contexto extra"}`,
    "",
    "Contexto del cliente:",
    context,
    "",
    "Devuelve la respuesta con este formato exacto:",
    "COPY PRINCIPAL:",
    "VERSION CORTA:",
    "CTA:",
    "HASHTAGS:",
  ].join("\n");
}

export async function generateAiDraftAction(
  _previousState: AiDraftActionState,
  formData: FormData,
): Promise<AiDraftActionState> {
  const values = {
    clientId: readString(formData, "clientId") || defaultBriefValues.clientId,
    product: readString(formData, "product"),
    price: readString(formData, "price"),
    promotion: readString(formData, "promotion"),
    tone: readString(formData, "tone"),
    network: readString(formData, "network"),
    objective: readString(formData, "objective"),
    extraContext: readString(formData, "extraContext"),
  };

  if (!values.product || !values.tone || !values.network || !values.objective) {
    return {
      generated: null,
      error: "Completa producto, tono, red social y objetivo para preparar el prompt.",
      values,
    };
  }

  const [client, posts, motoclubSummary] = await Promise.all([
    getClientBySlug(values.clientId),
    getPosts(),
    getMotoclubContentSummary(),
  ]);

  const context = buildClientContext(
    client,
    posts.filter((post) => post.clientId === values.clientId),
    motoclubSummary,
  );

  return {
    generated: {
      prompt: buildChatGptPrompt(values, context),
      workflow:
        "1. Copia este prompt. 2. Pegalo en ChatGPT Plus. 3. Copia la respuesta en el panel o en tu red social.",
      contextSummary: context,
    },
    error: null,
    values,
  };
}
