export type ClientStatus = "Activo" | "Pausado";
export type WebsiteStatus = "Online" | "Requiere atencion";
export type SocialStatus = "Conectada" | "Pendiente";
export type PostStatus =
  | "Borrador"
  | "Pendiente de aprobacion"
  | "Programada"
  | "Publicada"
  | "Cancelada";
export type MessageStatus = "Pendiente" | "Respondido" | "Derivado";

export type SocialPlatform = "Facebook" | "Instagram" | "YouTube" | "TikTok";

export interface SocialAccount {
  platform: SocialPlatform;
  handle: string;
  status: SocialStatus;
}

export interface Website {
  domain: string;
  productionUrl: string;
  repositoryUrl: string;
  hosting: string;
  renewalDate: string;
  technology: string;
  status: WebsiteStatus;
  notes: string;
}

export interface Client {
  id: string;
  businessName: string;
  owner: string;
  email: string;
  phone: string;
  industry: string;
  address: string;
  websiteUrl: string;
  status: ClientStatus;
  summary: string;
  logo: string;
  website: Website;
  socialAccounts: SocialAccount[];
}

export interface Post {
  id: string;
  clientId: string;
  clientName: string;
  socialNetwork: SocialPlatform;
  title: string;
  copy: string;
  scheduledFor: string;
  status: PostStatus;
}

export interface Message {
  id: string;
  clientId: string;
  clientName: string;
  socialNetwork: SocialPlatform;
  author: string;
  body: string;
  status: MessageStatus;
  suggestedReply: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  detail: string;
  time: string;
}

export interface TaskItem {
  id: string;
  title: string;
  clientName: string;
  dueLabel: string;
  priority: "Alta" | "Media" | "Baja";
}
