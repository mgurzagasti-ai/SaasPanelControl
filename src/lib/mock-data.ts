import { ActivityItem, Client, Message, Post, TaskItem } from "@/types";

export const clients: Client[] = [
  {
    id: "motoclubjujuy",
    businessName: "Moto Club Jujuy",
    owner: "Pendiente de definir",
    email: "pendiente@definir.local",
    phone: "Pendiente",
    industry: "Moto club y eventos",
    address: "Jujuy, Argentina",
    websiteUrl: "https://motoclubjujuy.vercel.app",
    status: "Activo",
    summary:
      "Cliente orientado a comunidad motera, eventos, encuentros y comunicacion institucional del club.",
    logo: "MC",
    website: {
      domain: "motoclubjujuy.vercel.app",
      productionUrl: "https://motoclubjujuy.vercel.app",
      repositoryUrl: "Pendiente de vincular",
      hosting: "Vercel",
      renewalDate: "2027-06-27",
      technology: "Sitio desplegado en Vercel",
      status: "Online",
      notes:
        "Sitio ya publicado. Falta completar datos comerciales y conectar redes sociales reales del cliente.",
    },
    socialAccounts: [
      { platform: "Facebook", handle: "Pendiente", status: "Pendiente" },
      { platform: "Instagram", handle: "Pendiente", status: "Pendiente" },
      { platform: "YouTube", handle: "Pendiente", status: "Pendiente" },
    ],
  },
];

export const posts: Post[] = [
  {
    id: "post-moto-1",
    clientId: "motoclubjujuy",
    clientName: "Moto Club Jujuy",
    socialNetwork: "Instagram",
    title: "Proximo encuentro del club",
    copy:
      "Muy pronto compartiremos fecha, punto de encuentro y recomendaciones para la proxima salida del Moto Club Jujuy.",
    scheduledFor: "2026-07-02T20:00:00.000Z",
    status: "Borrador",
  },
];

export const messages: Message[] = [
  {
    id: "msg-moto-1",
    clientId: "motoclubjujuy",
    clientName: "Moto Club Jujuy",
    socialNetwork: "Instagram",
    author: "Consulta demo",
    body: "Hola, cuando publican la proxima rodada del club?",
    status: "Pendiente",
    suggestedReply:
      "Hola, en breve vamos a publicar la fecha y todos los detalles de la proxima rodada. Si queres, te avisamos apenas este confirmada.",
  },
];

export const activities: ActivityItem[] = [
  {
    id: "activity-moto-1",
    title: "Moto Club Jujuy fue cargado como cliente principal",
    detail: "El sitio publicado en Vercel ya figura dentro del panel operativo.",
    time: "Hace un momento",
  },
  {
    id: "activity-moto-2",
    title: "Quedo creado el primer borrador de publicacion",
    detail: "Se preparo una pieza inicial para comunicar proximos encuentros del club.",
    time: "Hace 12 min",
  },
];

export const tasks: TaskItem[] = [
  {
    id: "task-moto-1",
    title: "Completar datos de contacto del cliente",
    clientName: "Moto Club Jujuy",
    dueLabel: "Hoy",
    priority: "Alta",
  },
  {
    id: "task-moto-2",
    title: "Vincular redes sociales reales",
    clientName: "Moto Club Jujuy",
    dueLabel: "Esta semana",
    priority: "Media",
  },
];

export const aiPromptPreview = {
  product: "Encuentro motero mensual",
  price: "Sin cargo",
  promotion: "Invitacion abierta para la comunidad",
  tone: "Cercano, entusiasta y comunitario",
  network: "Instagram + Facebook",
  objective: "Generar participacion y consultas sobre la proxima salida",
  result:
    "Se viene un nuevo encuentro de Moto Club Jujuy y queremos que seas parte. Muy pronto vamos a compartir fecha, recorrido y recomendaciones para vivir una jornada increible entre motos, comunidad y ruta. Quedate atento a nuestras redes y escribinos si queres sumarte.",
};
