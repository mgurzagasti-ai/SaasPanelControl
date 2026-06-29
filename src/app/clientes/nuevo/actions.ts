"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getPrismaClient } from "@/lib/prisma";
import { toSlugLabel } from "@/lib/utils";

const defaultOrganization = {
  name: "Martin Social AI",
  slug: "martin-social-ai",
};

function readString(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function buildLogo(value: string) {
  const compact = value.replace(/\s+/g, "");
  return compact.slice(0, 2).toUpperCase() || "CL";
}

export async function createClientAction(formData: FormData) {
  if (process.env.USE_MOCK_DATA !== "false" || !process.env.DATABASE_URL) {
    redirect("/clientes/nuevo?status=mock-mode");
  }

  const businessName = readString(formData, "businessName");
  const ownerRaw = readString(formData, "owner");
  const emailRaw = readString(formData, "email");
  const phoneRaw = readString(formData, "phone");
  const industryRaw = readString(formData, "industry");
  const addressRaw = readString(formData, "address");
  const websiteUrl = readString(formData, "websiteUrl");
  const summaryRaw = readString(formData, "summary");
  const repositoryUrl = readString(formData, "repositoryUrl");
  const instagramHandle = readString(formData, "instagramHandle");
  const facebookHandle = readString(formData, "facebookHandle");
  const youtubeHandle = readString(formData, "youtubeHandle");

  if (!businessName) {
    redirect("/clientes/nuevo?status=missing-fields");
  }

  const prisma = getPrismaClient();
  const slug = toSlugLabel(businessName);
  const owner = ownerRaw || "Pendiente de completar";
  const email = emailRaw || `${slug}@pendiente.local`;
  const phone = phoneRaw || "Pendiente de completar";
  const industry = industryRaw || "Pendiente de completar";
  const address = addressRaw || "Pendiente de completar";
  const summary = summaryRaw || "Pendiente de completar";
  const existingClient = await prisma.client.findUnique({
    where: { slug },
    select: { id: true },
  });

  if (existingClient) {
    redirect("/clientes/nuevo?status=slug-exists");
  }

  let organization = await prisma.organization.findUnique({
    where: { slug: defaultOrganization.slug },
    select: { id: true },
  });

  if (!organization) {
    organization = await prisma.organization.create({
      data: defaultOrganization,
      select: { id: true },
    });
  }

  await prisma.client.create({
    data: {
      organizationId: organization.id,
      businessName,
      slug,
      owner,
      email,
      phone,
      industry,
      address,
      websiteUrl: websiteUrl || null,
      status: "ACTIVO",
      summary,
      logo: buildLogo(businessName),
      website: {
        create: {
          domain: websiteUrl ? websiteUrl.replace(/^https?:\/\//, "") : "pendiente.local",
          productionUrl: websiteUrl || "Pendiente de publicar",
          repositoryUrl: repositoryUrl || "Pendiente de vincular",
          hosting: websiteUrl ? "Pendiente de confirmar" : "Sin definir",
          renewalDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
          technology: "Pendiente de definir",
          status: "REQUIERE_ATENCION",
          notes: "Cliente creado desde el panel SaaS. Completar hosting, dominio y notas operativas.",
        },
      },
      socialAccounts: {
        create: [
          { platform: "INSTAGRAM", handle: instagramHandle || "Pendiente", status: "PENDIENTE" },
          { platform: "FACEBOOK", handle: facebookHandle || "Pendiente", status: "PENDIENTE" },
          { platform: "YOUTUBE", handle: youtubeHandle || "Pendiente", status: "PENDIENTE" },
        ],
      },
      aiAgent: {
        create: {
          name: `Asistente ${businessName}`,
          tone: "Cercano y claro",
          schedule: "Pendiente de definir",
          frequentAnswers: "Pendiente de definir",
          services: industry,
          businessContext: summary,
          handoffCue: "Derivar consultas sensibles a un humano",
        },
      },
    },
  });

  revalidatePath("/clientes");
  revalidatePath("/dashboard");
  redirect(`/clientes/${slug}?status=created`);
}
