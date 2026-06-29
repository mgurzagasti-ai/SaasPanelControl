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

export type ManualPromptPackage = {
  prompt: string;
  workflow: string;
  contextSummary: string;
};

export type AiDraftActionState = {
  generated: ManualPromptPackage | null;
  error: string | null;
  values: AiBriefInput;
};

export const defaultBriefValues: AiBriefInput = {
  clientId: "motoclubjujuy",
  product: "Encuentro motero mensual",
  price: "Sin cargo",
  promotion: "Invitacion abierta para la comunidad",
  tone: "Cercano, entusiasta y comunitario",
  network: "Instagram + Facebook",
  objective: "Generar participacion y consultas sobre la proxima salida",
  extraContext: "",
};

export const initialAiDraftState: AiDraftActionState = {
  generated: null,
  error: null,
  values: defaultBriefValues,
};
