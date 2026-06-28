"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createMotoclubEvent,
  createMotoclubGalleryItem,
  createMotoclubNews,
  deleteMotoclubNews,
  deleteMotoclubEvent,
  deleteMotoclubGalleryItem,
  uploadMotoclubAsset,
  updateMotoclubEvent,
  updateMotoclubNews,
} from "@/lib/motoclub-api";
import { toSlugLabel } from "@/lib/utils";

function readBoolean(formData: FormData, key: string) {
  return formData.get(key) === "on";
}

function readString(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function readFile(formData: FormData, key: string) {
  const value = formData.get(key);
  return value instanceof File && value.size > 0 ? value : null;
}

async function resolveCoverImage(params: {
  formData: FormData;
  fileKey: string;
  manualKey: string;
  title: string;
  description: string;
}) {
  const file = readFile(params.formData, params.fileKey);
  const manualValue = readString(params.formData, params.manualKey);

  if (file) {
    const upload = await uploadMotoclubAsset({
      file,
      title: params.title,
      description: params.description,
    });

    return upload.url;
  }

  return manualValue;
}

function revalidateMotoclubViews() {
  revalidatePath("/publicaciones");
  revalidatePath("/dashboard");
  revalidatePath("/calendario");
  revalidatePath("/clientes/motoclubjujuy");
}

export async function saveMotoclubNewsAction(formData: FormData) {
  const id = readString(formData, "id");
  const title = readString(formData, "title");
  const summary = readString(formData, "summary");
  const content = readString(formData, "content");
  const published = readBoolean(formData, "published");
  const slug = readString(formData, "slug") || toSlugLabel(title);
  const coverImage = await resolveCoverImage({
    formData,
    fileKey: "coverImageFile",
    manualKey: "coverImage",
    title,
    description: summary || content,
  });

  if (!title || !content) {
    redirect("/publicaciones?status=error-news");
  }

  if (id) {
    await updateMotoclubNews(id, {
      title,
      slug,
      summary,
      content,
      coverImage,
      published,
    });
    revalidateMotoclubViews();
    redirect("/publicaciones?status=updated-news");
  }

  await createMotoclubNews({
    title,
    slug,
    summary,
    content,
    coverImage,
    published,
  });
  revalidateMotoclubViews();
  redirect("/publicaciones?status=created-news");
}

export async function saveMotoclubEventAction(formData: FormData) {
  const id = readString(formData, "id");
  const title = readString(formData, "title");
  const description = readString(formData, "description");
  const date = readString(formData, "date");
  const location = readString(formData, "location");
  const published = readBoolean(formData, "published");
  const coverImage = await resolveCoverImage({
    formData,
    fileKey: "coverImageFile",
    manualKey: "coverImage",
    title,
    description,
  });

  if (!title || !description || !date || !location) {
    redirect("/publicaciones?status=error-event");
  }

  if (id) {
    await updateMotoclubEvent(id, {
      title,
      description,
      date,
      location,
      coverImage,
      published,
    });
    revalidateMotoclubViews();
    redirect("/publicaciones?status=updated-event");
  }

  await createMotoclubEvent({
    title,
    description,
    date,
    location,
    coverImage,
    published,
  });
  revalidateMotoclubViews();
  redirect("/publicaciones?status=created-event");
}

export async function deleteMotoclubEventAction(formData: FormData) {
  const id = readString(formData, "id");

  if (!id) {
    redirect("/publicaciones?status=error-delete-event");
  }

  await deleteMotoclubEvent(id);
  revalidateMotoclubViews();
  redirect("/publicaciones?status=deleted-event");
}

export async function deleteMotoclubNewsAction(formData: FormData) {
  const id = readString(formData, "id");

  if (!id) {
    redirect("/publicaciones?status=error-delete-news");
  }

  await deleteMotoclubNews(id);
  revalidateMotoclubViews();
  redirect("/publicaciones?status=deleted-news");
}

export async function saveMotoclubGalleryAction(formData: FormData) {
  const title = readString(formData, "title");
  const caption = readString(formData, "caption");
  const category = readString(formData, "category") || "general";
  const published = readBoolean(formData, "published");
  const imageUrl = await resolveCoverImage({
    formData,
    fileKey: "imageFile",
    manualKey: "imageUrl",
    title,
    description: caption || title,
  });

  if (!title || !imageUrl) {
    redirect("/publicaciones?status=error-gallery");
  }

  await createMotoclubGalleryItem({
    title,
    imageUrl,
    caption,
    category,
    published,
  });
  revalidateMotoclubViews();
  redirect("/publicaciones?status=created-gallery");
}

export async function deleteMotoclubGalleryAction(formData: FormData) {
  const id = readString(formData, "id");

  if (!id) {
    redirect("/publicaciones?status=error-delete-gallery");
  }

  await deleteMotoclubGalleryItem(id);
  revalidateMotoclubViews();
  redirect("/publicaciones?status=deleted-gallery");
}
