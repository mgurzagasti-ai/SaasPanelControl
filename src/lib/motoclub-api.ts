type MotoclubApiEnvelope<T> = {
  success: boolean;
  data?: T;
  error?: string;
  detail?: string;
};

export interface MotoclubSiteContent {
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  aboutText: string;
  contactText: string;
  featuredEventId: string | null;
  updatedAt: string;
}

export interface MotoclubEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  coverImage: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MotoclubGalleryItem {
  id: string;
  title: string;
  imageUrl: string;
  caption: string;
  category: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MotoclubNewsItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  coverImage: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MotoclubEventInput {
  title: string;
  description: string;
  date: string;
  location: string;
  coverImage: string;
  published: boolean;
}

export interface MotoclubNewsInput {
  title: string;
  slug: string;
  summary: string;
  content: string;
  coverImage: string;
  published: boolean;
}

export interface MotoclubGalleryInput {
  title: string;
  imageUrl: string;
  caption: string;
  category: string;
  published: boolean;
}

export interface MotoclubUploadResult {
  url: string;
  filename: string;
}

function getMotoclubApiBaseUrl() {
  return process.env.MOTOCLUB_API_BASE_URL?.replace(/\/$/, "") ?? "";
}

function getMotoclubApiToken() {
  return process.env.SAAS_PANEL_API_TOKEN?.trim() ?? "";
}

export function isMotoclubApiConfigured() {
  return Boolean(getMotoclubApiBaseUrl() && getMotoclubApiToken());
}

export function getMotoclubIntegrationSnapshot() {
  const baseUrl = getMotoclubApiBaseUrl();
  const token = getMotoclubApiToken();

  return {
    configured: Boolean(baseUrl && token),
    baseUrl: baseUrl || "Pendiente",
    hasToken: Boolean(token),
  };
}

async function motoclubRequest<T>(path: string, init?: RequestInit) {
  const baseUrl = getMotoclubApiBaseUrl();
  const token = getMotoclubApiToken();

  if (!baseUrl) {
    throw new Error("Falta configurar MOTOCLUB_API_BASE_URL.");
  }

  if (!token) {
    throw new Error("Falta configurar SAAS_PANEL_API_TOKEN.");
  }

  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
      ...(init?.headers ?? {}),
    },
  });

  const payload = (await response.json()) as MotoclubApiEnvelope<T>;

  if (!response.ok || !payload.success) {
    throw new Error(payload.detail || payload.error || `Error HTTP ${response.status}`);
  }

  if (typeof payload.data === "undefined") {
    throw new Error("La API respondio sin datos.");
  }

  return payload.data;
}

export async function getMotoclubSiteContent() {
  return motoclubRequest<MotoclubSiteContent>("/site-content");
}

export async function getMotoclubEvents() {
  return motoclubRequest<MotoclubEvent[]>("/events");
}

export async function getMotoclubGallery() {
  return motoclubRequest<MotoclubGalleryItem[]>("/gallery");
}

export async function getMotoclubNews() {
  return motoclubRequest<MotoclubNewsItem[]>("/news");
}

export async function createMotoclubEvent(input: MotoclubEventInput) {
  return motoclubRequest<MotoclubEvent>("/events", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });
}

export async function updateMotoclubEvent(id: string, input: Partial<MotoclubEventInput>) {
  return motoclubRequest<MotoclubEvent>(`/events/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });
}

export async function deleteMotoclubEvent(id: string) {
  return motoclubRequest<{ id: string }>(`/events/${id}`, {
    method: "DELETE",
  });
}

export async function createMotoclubNews(input: MotoclubNewsInput) {
  return motoclubRequest<MotoclubNewsItem>("/news", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });
}

export async function updateMotoclubNews(id: string, input: Partial<MotoclubNewsInput>) {
  return motoclubRequest<MotoclubNewsItem>(`/news/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });
}

export async function deleteMotoclubNews(id: string) {
  return motoclubRequest<{ id: string }>(`/news/${id}`, {
    method: "DELETE",
  });
}

export async function createMotoclubGalleryItem(input: MotoclubGalleryInput) {
  return motoclubRequest<MotoclubGalleryItem>("/gallery", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });
}

export async function deleteMotoclubGalleryItem(id: string) {
  return motoclubRequest<{ id: string }>(`/gallery/${id}`, {
    method: "DELETE",
  });
}

export async function uploadMotoclubAsset(input: {
  file?: File | null;
  sourceUrl?: string;
  title?: string;
  description?: string;
}) {
  const baseUrl = getMotoclubApiBaseUrl();
  const token = getMotoclubApiToken();

  if (!baseUrl) {
    throw new Error("Falta configurar MOTOCLUB_API_BASE_URL.");
  }

  if (!token) {
    throw new Error("Falta configurar SAAS_PANEL_API_TOKEN.");
  }

  const formData = new FormData();

  if (input.file && input.file.size > 0) {
    formData.append("file", input.file);
  } else if (input.sourceUrl) {
    formData.append("sourceUrl", input.sourceUrl);
  } else {
    throw new Error("No se recibio ningun archivo ni sourceUrl para subir.");
  }

  if (input.title) {
    formData.append("title", input.title);
  }

  if (input.description) {
    formData.append("description", input.description);
  }

  const response = await fetch(`${baseUrl}/uploads`, {
    method: "POST",
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  const payload = (await response.json()) as
    | (MotoclubApiEnvelope<never> & MotoclubUploadResult)
    | (MotoclubApiEnvelope<never> & { url?: string; filename?: string });

  if (!response.ok || !payload.success || !payload.url) {
    throw new Error(payload.detail || payload.error || `Error HTTP ${response.status}`);
  }

  return {
    url: payload.url,
    filename: payload.filename ?? "",
  };
}
