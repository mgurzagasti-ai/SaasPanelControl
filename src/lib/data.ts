import { Prisma } from "@prisma/client";
import { getPrismaClient } from "@/lib/prisma";
import {
  activities,
  clients as mockClients,
  messages as mockMessages,
  posts as mockPosts,
  tasks,
} from "@/lib/mock-data";
import { Client, Message, Post } from "@/types";

const clientInclude = {
  website: true,
  socialAccounts: true,
} satisfies Prisma.ClientInclude;

type DatabaseClient = Prisma.ClientGetPayload<{
  include: typeof clientInclude;
}>;

const shouldUseMockData =
  process.env.USE_MOCK_DATA !== "false" || !process.env.DATABASE_URL;

function mapPlatform(value: string): Post["socialNetwork"] {
  const dictionary: Record<string, Post["socialNetwork"]> = {
    FACEBOOK: "Facebook",
    INSTAGRAM: "Instagram",
    YOUTUBE: "YouTube",
    TIKTOK: "TikTok",
  };

  return dictionary[value] ?? "Instagram";
}

function mapClientStatus(value: string): Client["status"] {
  return value === "PAUSADO" ? "Pausado" : "Activo";
}

function mapWebsiteStatus(value: string): Client["website"]["status"] {
  return value === "REQUIERE_ATENCION" ? "Requiere atencion" : "Online";
}

function mapSocialStatus(value: string): Client["socialAccounts"][number]["status"] {
  return value === "PENDIENTE" ? "Pendiente" : "Conectada";
}

function mapPostStatus(value: string): Post["status"] {
  const dictionary: Record<string, Post["status"]> = {
    BORRADOR: "Borrador",
    PENDIENTE_APROBACION: "Pendiente de aprobacion",
    PROGRAMADA: "Programada",
    PUBLICADA: "Publicada",
    CANCELADA: "Cancelada",
  };

  return dictionary[value] ?? "Borrador";
}

function mapMessageStatus(value: string): Message["status"] {
  const dictionary: Record<string, Message["status"]> = {
    PENDIENTE: "Pendiente",
    RESPONDIDO: "Respondido",
    DERIVADO: "Derivado",
  };

  return dictionary[value] ?? "Pendiente";
}

function mapClient(client: DatabaseClient): Client {
  return {
    id: client.slug,
    businessName: client.businessName,
    owner: client.owner,
    email: client.email,
    phone: client.phone,
    industry: client.industry,
    address: client.address,
    websiteUrl: client.websiteUrl ?? "",
    status: mapClientStatus(client.status),
    summary: client.summary,
    logo: client.logo,
    website: {
      domain: client.website?.domain ?? "",
      productionUrl: client.website?.productionUrl ?? "",
      repositoryUrl: client.website?.repositoryUrl ?? "",
      hosting: client.website?.hosting ?? "",
      renewalDate: client.website?.renewalDate.toISOString() ?? new Date().toISOString(),
      technology: client.website?.technology ?? "",
      status: mapWebsiteStatus(client.website?.status ?? "ONLINE"),
      notes: client.website?.notes ?? "",
    },
    socialAccounts: client.socialAccounts.map((account) => ({
      platform: mapPlatform(account.platform),
      handle: account.handle,
      status: mapSocialStatus(account.status),
    })),
  };
}

async function getDbClients() {
  const prisma = getPrismaClient();
  const records = await prisma.client.findMany({
    include: clientInclude,
    orderBy: {
      businessName: "asc",
    },
  });

  return records.map(mapClient);
}

async function getDbPosts() {
  const prisma = getPrismaClient();
  const records = await prisma.post.findMany({
    include: {
      client: true,
    },
    orderBy: {
      scheduledAt: "asc",
    },
  });

  return records.map<Post>((post) => ({
    id: post.id,
    clientId: post.client.slug,
    clientName: post.client.businessName,
    socialNetwork: mapPlatform(post.network),
    title: post.title,
    copy: post.content,
    scheduledFor: post.scheduledAt?.toISOString() ?? new Date().toISOString(),
    status: mapPostStatus(post.status),
  }));
}

async function getDbMessages() {
  const prisma = getPrismaClient();
  const records = await prisma.message.findMany({
    include: {
      client: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return records.map<Message>((message) => ({
    id: message.id,
    clientId: message.client.slug,
    clientName: message.client.businessName,
    socialNetwork: mapPlatform(message.network),
    author: message.author,
    body: message.body,
    status: mapMessageStatus(message.status),
    suggestedReply: message.suggestedReply ?? "",
  }));
}

export async function getClients() {
  if (shouldUseMockData) {
    return mockClients;
  }

  return getDbClients();
}

export async function getClientBySlug(slug: string) {
  const clients = await getClients();
  return clients.find((client) => client.id === slug) ?? null;
}

export async function getPosts() {
  if (shouldUseMockData) {
    return mockPosts;
  }

  return getDbPosts();
}

export async function getMessages() {
  if (shouldUseMockData) {
    return mockMessages;
  }

  return getDbMessages();
}

export async function getDashboardData() {
  const [clients, posts, messages] = await Promise.all([
    getClients(),
    getPosts(),
    getMessages(),
  ]);

  const dashboardMetrics = [
    {
      label: "Clientes activos",
      value: String(clients.filter((client) => client.status === "Activo").length),
      helper: clients.length === 1 ? "cliente principal cargado" : "clientes en operacion",
    },
    {
      label: "Publicaciones programadas",
      value: String(posts.filter((post) => post.status === "Programada").length),
      helper:
        posts.length === 0
          ? "sin contenido todavia"
          : `${posts.length} pieza${posts.length === 1 ? "" : "s"} en el flujo`,
    },
    {
      label: "Mensajes pendientes",
      value: String(messages.filter((message) => message.status === "Pendiente").length),
      helper:
        messages.length === 0
          ? "sin consultas registradas"
          : `${messages.length} conversacion${messages.length === 1 ? "" : "es"} demo`,
    },
    {
      label: "Redes conectadas",
      value: String(
        clients
          .flatMap((client) => client.socialAccounts)
          .filter((account) => account.status === "Conectada").length,
      ),
      helper: "listas para configurar",
    },
  ];

  return {
    clients,
    posts,
    messages,
    activities,
    tasks,
    dashboardMetrics,
  };
}
