import "dotenv/config";

const prismaModule = await import("@prisma/client");
const adapterModule = await import("@prisma/adapter-pg");

const { PrismaClient } = prismaModule;
const { PrismaPg } = adapterModule;

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL no esta configurada para ejecutar el seed.");
}

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const organizationSlug = "martin-social-ai";

const clients = [
  {
    businessName: "Moto Club Jujuy",
    slug: "motoclubjujuy",
    owner: "Pendiente de definir",
    email: "pendiente@definir.local",
    phone: "Pendiente",
    industry: "Moto club y eventos",
    address: "Jujuy, Argentina",
    websiteUrl: "https://motoclubjujuy.vercel.app",
    status: "ACTIVO",
    summary:
      "Cliente orientado a comunidad motera, eventos, encuentros y comunicacion institucional del club.",
    logo: "MC",
    website: {
      domain: "motoclubjujuy.vercel.app",
      productionUrl: "https://motoclubjujuy.vercel.app",
      repositoryUrl: "Pendiente de vincular",
      hosting: "Vercel",
      renewalDate: new Date("2027-06-27"),
      technology: "Sitio desplegado en Vercel",
      status: "ONLINE",
      notes:
        "Sitio ya publicado. Falta completar datos comerciales y conectar redes sociales reales del cliente.",
    },
    socialAccounts: [
      { platform: "FACEBOOK", handle: "Pendiente", status: "PENDIENTE" },
      { platform: "INSTAGRAM", handle: "Pendiente", status: "PENDIENTE" },
      { platform: "YOUTUBE", handle: "Pendiente", status: "PENDIENTE" },
    ],
    posts: [
      {
        network: "INSTAGRAM",
        title: "Proximo encuentro del club",
        content:
          "Muy pronto compartiremos fecha, punto de encuentro y recomendaciones para la proxima salida del Moto Club Jujuy.",
        scheduledAt: new Date("2026-07-02T20:00:00.000Z"),
        status: "BORRADOR",
      },
    ],
    messages: [
      {
        network: "INSTAGRAM",
        author: "Consulta demo",
        body: "Hola, cuando publican la proxima rodada del club?",
        status: "PENDIENTE",
        suggestedReply:
          "Hola, en breve vamos a publicar la fecha y todos los detalles de la proxima rodada. Si queres, te avisamos apenas este confirmada.",
      },
    ],
    aiAgent: {
      name: "Asistente Moto Club Jujuy",
      tone: "Cercano, institucional y entusiasta",
      schedule: "Pendiente de definir",
      frequentAnswers: "Eventos, encuentros, fechas y contacto",
      services: "Comunidad, salidas, actividades y novedades",
      businessContext:
        "Moto club con foco en comunidad, difusion de eventos y presencia digital.",
      handoffCue: "Derivar consultas organizativas o alianzas a un humano",
    },
  },
];

async function main() {
  await prisma.message.deleteMany();
  await prisma.post.deleteMany();
  await prisma.socialAccount.deleteMany();
  await prisma.aiAgent.deleteMany();
  await prisma.website.deleteMany();
  await prisma.client.deleteMany();
  await prisma.user.deleteMany();
  await prisma.organization.deleteMany();

  const organization = await prisma.organization.create({
    data: {
      name: "Martin Social AI",
      slug: organizationSlug,
      users: {
        create: {
          email: "martin@socialai.com",
          name: "Martin",
          role: "SUPER_ADMIN",
        },
      },
    },
  });

  for (const client of clients) {
    await prisma.client.create({
      data: {
        organizationId: organization.id,
        businessName: client.businessName,
        slug: client.slug,
        owner: client.owner,
        email: client.email,
        phone: client.phone,
        industry: client.industry,
        address: client.address,
        websiteUrl: client.websiteUrl,
        status: client.status,
        summary: client.summary,
        logo: client.logo,
        website: {
          create: client.website,
        },
        socialAccounts: {
          create: client.socialAccounts,
        },
        posts: {
          create: client.posts,
        },
        messages: {
          create: client.messages,
        },
        aiAgent: {
          create: client.aiAgent,
        },
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
