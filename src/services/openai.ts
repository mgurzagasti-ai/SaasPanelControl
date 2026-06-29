import { Client, Post } from "@/types";

type MotoclubContentSummary = {
  siteContent: {
    heroTitle: string;
    heroSubtitle: string;
    aboutText: string;
    contactText: string;
  };
  eventsCount: number;
  publishedEventsCount: number;
  newsCount: number;
  publishedNewsCount: number;
  galleryCount: number;
  lastSyncAt: string;
};

export type AiBriefInput = {
  clientId: string;
  product: string;
  price: string;
  promotion: string;
  tone: string;
  network: string;
  objective: string;
  extraContext: string;
};

export type GeneratedPostDraft = {
  primaryCopy: string;
  caption: string;
  hashtags: string[];
};

type GeneratePostDraftParams = {
  brief: AiBriefInput;
  client: Client | null;
  recentPosts: Post[];
  motoclubSummary: MotoclubContentSummary | null;
};

type OpenAiResponse = {
  output?: Array<{
    type?: string;
    content?: Array<{
      type?: string;
      text?: string;
    }>;
  }>;
  error?: {
    message?: string;
  };
};

function getOpenAiApiKey() {
  return process.env.OPENAI_API_KEY?.trim() ?? "";
}

function getOpenAiModel() {
  return process.env.OPENAI_MODEL?.trim() || "gpt-5.5";
}

function buildClientContext(
  client: Client | null,
  recentPosts: Post[],
  motoclubSummary: MotoclubContentSummary | null,
) {
  const postHistory = recentPosts
    .slice(0, 3)
    .map((post) => `- ${post.title}: ${post.copy}`)
    .join("\n");

  const motoclubContext = motoclubSummary
    ? [
        `Hero actual: ${motoclubSummary.siteContent.heroTitle}`,
        `Subtitulo: ${motoclubSummary.siteContent.heroSubtitle}`,
        `Eventos publicados: ${motoclubSummary.publishedEventsCount}/${motoclubSummary.eventsCount}`,
        `Noticias publicadas: ${motoclubSummary.publishedNewsCount}/${motoclubSummary.newsCount}`,
        `Imagenes en galeria: ${motoclubSummary.galleryCount}`,
      ].join("\n")
    : "Sin resumen sincronizado de la API del cliente.";

  return [
    client ? `Cliente: ${client.businessName}` : "Cliente: no disponible",
    client ? `Rubro: ${client.industry}` : "Rubro: no disponible",
    client ? `Resumen de marca: ${client.summary}` : "Resumen de marca: no disponible",
    `Contexto operativo:\n${motoclubContext}`,
    postHistory ? `Ultimas piezas del panel:\n${postHistory}` : "Sin piezas previas registradas.",
  ].join("\n\n");
}

function buildPrompt(brief: AiBriefInput, context: string) {
  return [
    "Genera un copy de redes sociales en espanol rioplatense para el cliente activo.",
    "Devolver exactamente 3 bloques con estos encabezados:",
    "COPY PRINCIPAL:",
    "CAPTION CORTO:",
    "HASHTAGS:",
    "",
    "Reglas:",
    "- tono calido, claro y util para publico real",
    "- evitar frases vacias o demasiado genericas",
    "- incluir CTA breve",
    "- hashtags en una sola linea",
    "- no usar markdown",
    "",
    `Producto o servicio: ${brief.product}`,
    `Precio: ${brief.price || "No informado"}`,
    `Promocion: ${brief.promotion || "No informada"}`,
    `Tono buscado: ${brief.tone}`,
    `Red social destino: ${brief.network}`,
    `Objetivo: ${brief.objective}`,
    `Contexto extra: ${brief.extraContext || "Sin contexto extra"}`,
    "",
    "Contexto del cliente:",
    context,
  ].join("\n");
}

function extractTextOutput(payload: OpenAiResponse) {
  const texts =
    payload.output
      ?.flatMap((item) => item.content ?? [])
      .filter((content) => content.type === "output_text" && content.text)
      .map((content) => content.text?.trim() ?? "") ?? [];

  return texts.join("\n").trim();
}

function parseGeneratedDraft(text: string): GeneratedPostDraft {
  const primaryCopy =
    text.match(/COPY PRINCIPAL:\s*([\s\S]*?)CAPTION CORTO:/i)?.[1]?.trim() ?? "";
  const caption = text.match(/CAPTION CORTO:\s*([\s\S]*?)HASHTAGS:/i)?.[1]?.trim() ?? "";
  const hashtagsLine = text.match(/HASHTAGS:\s*([\s\S]*)$/i)?.[1]?.trim() ?? "";
  const hashtags = hashtagsLine
    .split(/\s+/)
    .map((item) => item.trim())
    .filter(Boolean);

  if (!primaryCopy) {
    throw new Error("OpenAI respondio sin un copy principal interpretable.");
  }

  return {
    primaryCopy,
    caption,
    hashtags,
  };
}

export async function generatePostDraft({
  brief,
  client,
  recentPosts,
  motoclubSummary,
}: GeneratePostDraftParams) {
  const apiKey = getOpenAiApiKey();

  if (!apiKey) {
    throw new Error("Falta configurar OPENAI_API_KEY en el servidor del SaaS.");
  }

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: getOpenAiModel(),
      instructions:
        "Eres un estratega de social media para pymes y comunidades. Prioriza claridad, tono humano y conversion suave.",
      input: [
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text: buildPrompt(brief, buildClientContext(client, recentPosts, motoclubSummary)),
            },
          ],
        },
      ],
      reasoning: {
        effort: "low",
      },
      text: {
        verbosity: "medium",
      },
    }),
    cache: "no-store",
  });

  const payload = (await response.json()) as OpenAiResponse;

  if (!response.ok) {
    throw new Error(payload.error?.message || `OpenAI devolvio HTTP ${response.status}.`);
  }

  const outputText = extractTextOutput(payload);

  if (!outputText) {
    throw new Error("OpenAI no devolvio texto util para esta solicitud.");
  }

  return parseGeneratedDraft(outputText);
}
