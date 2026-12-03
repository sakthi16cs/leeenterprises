"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { revalidatePublicContent } from "@/lib/revalidate";
import { saveUploadedImage } from "@/lib/uploads";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
}

function revalidateGallery() {
  revalidatePublicContent(["gallery"], ["/gallery", "/admin/gallery"]);
}

export async function uploadGalleryImages(formData: FormData) {
  await requireAdmin();
  const files = formData.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length === 0) throw new Error("No files selected");

  const max = await prisma.galleryImage.aggregate({ _max: { sortOrder: true } });
  let order = (max._max.sortOrder ?? -1) + 1;

  for (const file of files) {
    const { src } = await saveUploadedImage(file, "gallery");
    await prisma.galleryImage.create({
      data: {
        src,
        alt: file.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " ") || "Gallery image",
        width: 1200,
        height: 900,
        sortOrder: order++,
      },
    });
  }

  revalidateGallery();
}

export async function updateGalleryImage(id: string, formData: FormData) {
  await requireAdmin();
  await prisma.galleryImage.update({
    where: { id },
    data: {
      alt: String(formData.get("alt") ?? "").trim(),
      width: Number(formData.get("width") || 1200),
      height: Number(formData.get("height") || 900),
    },
  });
  revalidateGallery();
}

export async function deleteGalleryImage(id: string) {
  await requireAdmin();
  await prisma.galleryImage.delete({ where: { id } });
  revalidateGallery();
}

export async function updateGalleryMeta(formData: FormData) {
  await requireAdmin();
  const existing = await prisma.pageContent.findUniqueOrThrow({ where: { key: "gallery-meta" } });
  const data = JSON.parse(existing.data) as Record<string, unknown>;
  const next = {
    ...data,
    hero: {
      title: String(formData.get("heroTitle") ?? ""),
      subtitle: String(formData.get("heroSubtitle") ?? ""),
      image: String(formData.get("heroImage") ?? ""),
    },
    eyebrow: String(formData.get("eyebrow") ?? ""),
    title: String(formData.get("title") ?? ""),
    subtitle: String(formData.get("subtitle") ?? ""),
    pageSize: Number(formData.get("pageSize") || 24),
  };
  await prisma.pageContent.update({ where: { key: "gallery-meta" }, data: { data: JSON.stringify(next) } });
  revalidateGallery();
}
